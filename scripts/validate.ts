// Content linter: `npm run validate`. Exits 1 on any error.
import { validateContent } from '../src/game/validate';

const r = validateContent();
for (const w of r.warnings) console.log(`warn  ${w}`);
for (const e of r.errors) console.log(`ERROR ${e}`);
console.log(
  `\n${r.errors.length} error(s), ${r.warnings.length} warning(s) · ` +
    Object.entries(r.stats)
      .map(([k, v]) => `${k} ${v}`)
      .join(' · '),
);
if (r.errors.length) process.exit(1);
