import { execFileSync } from 'child_process';
import { writeFileSync } from 'fs';

/** Reads the Windows clipboard as text, with Windows line endings turned into \n. */
export function readClipboard(): string {
    const text = execFileSync('powershell', [
        '-NoProfile', '-Command',
        '[Console]::OutputEncoding = [Text.Encoding]::UTF8; Get-Clipboard -Raw',
    ], { encoding: 'utf-8' });
    return text.replace(/\r\n/g, '\n').trim();
}

/** Writes text to a file and returns a short summary like "6 lines". */
export function save(path: string, text: string): string {
    writeFileSync(path, text + '\n');
    const lines = text.split('\n').length;
    return `${lines} line${lines === 1 ? '' : 's'}`;
}
