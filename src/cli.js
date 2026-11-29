#!/usr/bin/env node
// microbook build [source] [--out dir]
// microbook serve [source] [--out dir] [--port number]

import { parseArgs } from 'node:util';
import { build } from './build.js';
import { serve } from './serve.js';
import { reportError } from './errors.js';

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      out: { type: 'string', short: 'o', default: process.env.MICROBOOK_OUT ?? '_site' },
      port: { type: 'string', short: 'p', default: process.env.MICROBOOK_PORT ?? '3000' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  const [command, src = '.'] = positionals;

  if (!values.help && command === 'build') build(src, values.out);
  else if (!values.help && command === 'serve') serve(src, values.out, Number(values.port));
  else {
    console.log(`Usage:
  microbook build [source] [--out dir]                 build the site (default: . → _site)
  microbook serve [source] [--out dir] [--port 3000]   build, serve and rebuild on changes`);
    process.exitCode = values.help ? 0 : 1;
  }
} catch (error) {
  if (!reportError(error)) throw error;
  process.exitCode = 1;
}
