#!/usr/bin/env node
// Validate docs/team/ and the director agent files. Exit 1 on any error.
import { validateTeam } from './lib/team-files.mjs';

const errors = validateTeam(process.cwd());
if (errors.length) {
  console.error(`✖ team files: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('OK — team files valid');
