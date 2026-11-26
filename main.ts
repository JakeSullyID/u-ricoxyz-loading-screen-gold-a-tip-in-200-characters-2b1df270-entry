// Entry generator for Loading Screen Gold competition
// The humor lands harder because aggressive scope creep transforms an innocent read request into an unsolicited refactor you have to welcome.
// It bridges the gap by mocking both the beleaguered human programmer and the pretentious LLM in a single shared confession.
import fs from 'node:fs';
import path from 'node:path';

const line = "Tip: while this loads, your agent is three refactors deep in a file you only asked it to read. Say hello to the diff when it gets back.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), line, 'utf-8');
