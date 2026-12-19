export function loadDenylist(root?: string): string[];
export function scan(outDir: string, denylist?: string[]): { files: string[]; hits: string[]; denylistSize: number };
