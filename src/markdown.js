// Markdown → HTML: GitHub Flavored Markdown plus alerts, math and explicit list numbering.

import MarkdownIt from 'markdown-it';
import footnote from 'markdown-it-footnote';
import hljs from 'highlight.js';
import katex from 'katex';

const md = new MarkdownIt({
  html: true,
  linkify: true,
  highlight: (code, lang) => hljs.getLanguage(lang)
    ? hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
    : '',
});

md.use(footnote).use(math).use(alerts).use(lists).use(figures).use(autolinks).use(drafts);

export const render = src => md.render(src);

export const escape = s => md.utils.escapeHtml(s);

// Math: $…$, $`…`$, $$…$$ and ```math (GitHub), \\(…\\) and \\[…\\] (mdBook)
function math(md) {
  const tex = (src, displayMode) => katex.renderToString(src, { displayMode, throwOnError: false });
  const delimiters = [['\\\\(', '\\\\)', false], ['\\\\[', '\\\\]', true], ['$$', '$$', true], ['$`', '`$', false], ['$', '$', false]];

  md.inline.ruler.before('escape', 'math', (state, silent) => {
    const { src, pos } = state;
    const [open, close, display] = delimiters.find(([open]) => src.startsWith(open, pos)) ?? [];
    if (!open) return false;
    const start = pos + open.length;
    let end = src.indexOf(close, start);
    if (open === '$') { // like GitHub: no spaces inside the dollars, no digit right after the closing one
      if (/\s/.test(src[start] ?? ' ')) return false;
      while (end > 0 && (/[\s\\]/.test(src[end - 1]) || /\d/.test(src[end + 1] ?? ''))) end = src.indexOf('$', end + 1);
      if (src.slice(start, end).includes('`')) return false; // "$5 and `$x$`" is not math
    }
    if (end <= start) return false;
    if (!silent) {
      const token = state.push('math', 'math', 0);
      // mdBook passes math to MathJax after Markdown escapes are processed: \\ becomes \
      token.content = open[0] === '\\' ? md.utils.unescapeAll(src.slice(start, end)) : src.slice(start, end);
      token.meta = { display };
    }
    state.pos = end + close.length;
    return true;
  });

  md.block.ruler.before('fence', 'math_block', (state, startLine, endLine, silent) => {
    const line = n => state.src.slice(state.bMarks[n] + state.tShift[n], state.eMarks[n]);
    const first = line(startLine);
    if (!first.startsWith('$$') || state.sCount[startLine] - state.blkIndent >= 4) return false;
    let last = startLine;
    if (!(first.length > 4 && first.trimEnd().endsWith('$$'))) {
      do if (++last >= endLine) return false; while (!line(last).trimEnd().endsWith('$$'));
    }
    if (silent) return true;
    const token = state.push('math', 'math', 0);
    token.content = state.getLines(startLine, last + 1, state.tShift[startLine], false).trim().slice(2, -2);
    token.meta = { display: true };
    token.block = true;
    state.line = last + 1;
    return true;
  }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });

  md.renderer.rules.math = (tokens, i) => tex(tokens[i].content, tokens[i].meta.display) + (tokens[i].block ? '\n' : '');

  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, i, ...rest) =>
    tokens[i].info.trim() === 'math' ? tex(tokens[i].content, true) + '\n' : fence(tokens, i, ...rest);
}

// GitHub alerts: > [!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION] → <blockquote class="note">
function alerts(md) {
  const types = ['note', 'tip', 'important', 'warning', 'caution'];
  md.core.ruler.after('block', 'alerts', ({ tokens }) => {
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type !== 'blockquote_open' || tokens[i + 1].type !== 'paragraph_open') continue;
      const inline = tokens[i + 2];
      const match = inline.content.match(/^\[!(\w+)\][ \t]*(\n|$)/);
      const type = match?.[1].toLowerCase();
      if (!types.includes(type)) continue;
      tokens[i].attrJoin('class', type);
      inline.content = inline.content.slice(match[0].length);
      if (!inline.content.trim()) tokens.splice(i + 1, 3); // the marker was alone in its paragraph
    }
  });
}

// Explicit list numbers are kept as is (<li value>), task list items get checkboxes
function lists(md) {
  md.core.ruler.push('lists', state => {
    const next = []; // expected number for each open list, null for bullet lists
    state.tokens.forEach((token, i) => {
      if (token.type === 'ordered_list_open') next.push(Number(token.attrGet('start') ?? 1));
      else if (token.type === 'bullet_list_open') next.push(null);
      else if (token.type.endsWith('_list_close')) next.pop();
      else if (token.type === 'list_item_open' && next.at(-1) !== null) {
        const n = Number(token.info);
        if (n !== next.at(-1)) token.attrSet('value', n);
        next[next.length - 1] = n + 1;
      } else if (token.type === 'inline' && state.tokens[i - 2]?.type === 'list_item_open') {
        const text = token.children[0];
        const task = text?.type === 'text' && text.content.match(/^\[([ xX])\](?=\s|$)/);
        if (!task) return;
        text.content = text.content.slice(3).trimStart();
        const box = new state.Token('html_inline', '', 0);
        box.content = `<input type="checkbox" disabled${task[1] === ' ' ? '' : ' checked'}> `;
        token.children.unshift(box);
      }
    });
  });
}

// A paragraph or an HTML block made only of images becomes a <figure>; a Markdown image title becomes its caption
function figures(md) {
  const isImg = t => t.type === 'image' || t.type === 'html_inline' && /^<img\b/i.test(t.content);
  const isSpace = t => t.type === 'softbreak' || t.type === 'text' && !t.content.trim();
  md.core.ruler.push('figures', state => {
    state.tokens.forEach((token, i, tokens) => {
      if (token.type === 'html_block' && /^\s*((<img\b[^>]*>|<picture\b[\s\S]*?<\/picture>)\s*)+$/i.test(token.content)) {
        token.content = `<figure>${token.content.trim()}</figure>\n`;
      }
      if (token.type !== 'inline' || tokens[i - 1].type !== 'paragraph_open' || tokens[i - 1].hidden) return;
      const images = token.children.filter(isImg);
      if (!images.length || !token.children.every(t => isImg(t) || isSpace(t))) return;
      tokens[i - 1].tag = tokens[i + 1].tag = 'figure';
      const title = images.length === 1 && images[0].attrGet?.('title');
      if (!title) return;
      images[0].attrs = images[0].attrs.filter(([name]) => name !== 'title');
      const caption = new state.Token('html_inline', '', 0);
      caption.content = `<figcaption>${escape(title)}</figcaption>`;
      token.children.push(caption);
    });
  });
}

// Like GitHub, autolink only URLs with a scheme, www.-addresses and emails (not README.md)
function autolinks(md) {
  md.linkify.set({ fuzzyLink: true });
  md.core.ruler.after('linkify', 'autolinks', state => {
    for (const token of state.tokens) {
      if (token.type !== 'inline') continue;
      let drop = false;
      token.children = token.children.filter((t, i, all) => {
        if (t.type === 'link_open' && t.markup === 'linkify') {
          drop = !/^(www\.|[a-z][\w+.-]*:)|@/i.test(all[i + 1].content);
          return !drop;
        }
        if (t.type === 'link_close' && drop) return drop = false;
        return true;
      });
    }
  });
}

// A link without a target, [Chapter](), is a placeholder: <a> without href, like a draft chapter in mdBook
function drafts(md) {
  md.core.ruler.push('drafts', state => {
    for (const token of state.tokens) {
      for (const t of token.children ?? []) {
        if (t.type === 'link_open' && t.attrGet('href') === '') t.attrs = t.attrs.filter(([name]) => name !== 'href');
      }
    }
  });
}
