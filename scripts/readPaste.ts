/**
 * Lets the user paste text into the terminal, then press Enter to confirm. Returns the text.
 *
 * The line breaks inside a paste must not count as "Enter". Two ways to tell them apart:
 * - most terminals mark the start and end of a paste (bracketed paste), so text between
 *   the markers is pasted text;
 * - otherwise: a paste arrives as one quick burst, while a real Enter press comes in on its own
 *   after a pause.
 *
 * Esc clears what was pasted so far. Typing `s` + Enter returns 'skip'.
 */
export function readPaste(): Promise<string | 'skip'> {
    const stdin = process.stdin;
    const START = '\x1b[200~';
    const END = '\x1b[201~';
    const PAUSE_MS = 150;

    return new Promise((resolve) => {
        let text = '';
        let inPaste = false;
        let lastData = 0;

        const lines = () => clean(text).split('\n').filter((l) => l.trim()).length;
        const status = (message: string) => process.stdout.write(`\r\x1b[K  ${message}`);

        const finish = (result: string | 'skip') => {
            stdin.off('data', onData);
            process.stdout.write('\x1b[?2004l'); // bracketed paste off
            stdin.setRawMode?.(false);
            stdin.pause();
            process.stdout.write('\r\x1b[K');
            resolve(result);
        };

        const onData = (chunk: string) => {
            const now = Date.now();
            const afterPause = now - lastData > PAUSE_MS;
            lastData = now;

            if (chunk.includes('\x03')) { // Ctrl+C
                process.stdout.write('\x1b[?2004l\n');
                stdin.setRawMode?.(false);
                process.exit(130);
            }

            // a real Enter press: on its own, outside a paste, after a pause
            if (/^[\r\n]+$/.test(chunk) && !inPaste && afterPause) {
                const result = clean(text).trim();
                if (result.toLowerCase() === 's') return finish('skip');
                if (result) return finish(result);
                return; // nothing pasted yet: keep waiting
            }
            if (chunk === '\x1b' && !inPaste) { // Esc: start over
                text = '';
                return status('Cleared. Paste again.');
            }
            if (/^[\x7f\b]$/.test(chunk) && !inPaste) { // Backspace
                text = text.slice(0, -1);
            } else {
                // everything else is pasted or typed text; keep track of paste markers
                let rest = chunk;
                while (rest) {
                    const marker = inPaste ? END : START;
                    const at = rest.indexOf(marker);
                    if (at === -1) { text += rest; break; }
                    text += rest.slice(0, at);
                    rest = rest.slice(at + marker.length);
                    inPaste = !inPaste;
                }
            }

            const n = lines();
            if (clean(text).trim().toLowerCase() === 's') status('s  (press Enter to skip)');
            else status(`${n} line${n === 1 ? '' : 's'} pasted. Press Enter to save (Esc = clear and paste again)`);
        };

        process.stdout.write('\x1b[?2004h'); // ask the terminal to mark pastes
        stdin.setRawMode?.(true);
        stdin.setEncoding('utf-8');
        stdin.resume();
        stdin.on('data', onData);
    });
}

/** Turns every kind of line ending into \n and removes stray control characters. */
function clean(text: string): string {
    return text
        .replace(/\r\n?/g, '\n')
        .replace(/\x1b\[[0-9;?]*[A-Za-z~]/g, '') // leftover escape sequences (arrow keys etc.)
        .replace(/[\x00-\x08\x0b-\x1f\x7f]/g, '');
}
