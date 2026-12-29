const { existsSync } = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const required = ['README.md', '.gitignore', '.env.example'];
const missing = required.filter(file => !existsSync(path.join(__dirname, file)));
if (missing.length) {
  console.error('Missing project files:', missing.join(', '));
  process.exitCode = 1;
} else {
  console.log('Project documentation and templates are present.');
  try {
    const status = execFileSync('git', ['status', '--short', '--', '.'], {
      cwd: __dirname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    });
    console.log(status || 'No changes in this folder.');
  } catch {
    console.log('Git status unavailable. Run inside a Git repository with Git installed.');
    process.exitCode = 1;
  }
}
