export class UserError extends Error {}

export function reportError(error) {
  if (error instanceof UserError || error instanceof Error && (
    /^E[A-Z0-9]+$/.test(error.code ?? '') || /^ERR_(PARSE_ARGS|FS_CP)_/.test(error.code ?? '') || error.code === 'ERR_INVALID_URL'
  )) {
    console.error(`Error: ${error.message}`);
    return true;
  }
  return false;
}
