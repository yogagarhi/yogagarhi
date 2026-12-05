/**
 * Build checks for the deferred chunk loader (see src/lib/defer-chunks.ts).
 *
 *   node scripts/check-defer-chunks.cjs
 *       Runs before `next build` and FAILS the build when
 *         - the loader file named by LOADER_PATH is missing from /public
 *           (every page would have to fall back to the slow path), or
 *         - a loader file was edited after its fingerprint was recorded, or
 *         - a recorded loader file was deleted.
 *
 *   node scripts/check-defer-chunks.cjs --built
 *       Runs after `next build`. Only prints a warning, never fails: tells you
 *       when the prerendered HTML no longer carries the deferred <script> tags
 *       (pages still work, they are just slower; usually a Next.js upgrade).
 *
 *   node scripts/check-defer-chunks.cjs --record
 *       Stores the fingerprint of every loader file that has none yet in
 *       scripts/defer-chunks.lock.json. Commit that file.
 *       Add --force to overwrite existing fingerprints: only for a loader file
 *       that has never been deployed.
 *
 * Why the loader may not be edited in place: it is served with
 * "Cache-Control: immutable, max-age=1 year" (next.config.ts). A browser that has
 * /chunks-v1.js keeps exactly that copy, so a change under the same name never
 * reaches returning visitors. To change the loader: copy it to chunks-v2.js, edit
 * the copy, point LOADER_PATH at it, run --record, and keep the old file.
 */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TAG = '[check-defer-chunks]';
const root = path.resolve(__dirname, '..');
const publicDir = path.join(root, 'public');
const sourceFile = path.join(root, 'src', 'lib', 'defer-chunks.ts');
const lockFile = path.join(__dirname, 'defer-chunks.lock.json');
const LOADER_FILE = /^chunks-v\d+\.js$/;

function fingerprint(file) {
  // Line endings differ between a Windows checkout and the build server.
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  return crypto.createHash('sha256').update(text, 'utf8').digest('hex');
}

function readLock() {
  if (!fs.existsSync(lockFile)) return {};
  return JSON.parse(fs.readFileSync(lockFile, 'utf8'));
}

function loaderFiles() {
  if (!fs.existsSync(publicDir)) return [];
  return fs.readdirSync(publicDir).filter((name) => LOADER_FILE.test(name)).sort();
}

function record(force) {
  const lock = readLock();
  let changed = false;
  for (const name of loaderFiles()) {
    const hash = fingerprint(path.join(publicDir, name));
    if (lock[name] === hash) continue;
    if (lock[name] && !force) {
      console.error(`${TAG} public/${name} differs from its recorded fingerprint. Not overwritten (see --force in this script's header).`);
      process.exitCode = 1;
      continue;
    }
    lock[name] = hash;
    changed = true;
    console.log(`${TAG} recorded public/${name}`);
  }
  if (changed) {
    const sorted = {};
    for (const name of Object.keys(lock).sort()) sorted[name] = lock[name];
    fs.writeFileSync(lockFile, `${JSON.stringify(sorted, null, 2)}\n`);
  } else if (!process.exitCode) {
    console.log(`${TAG} nothing to record.`);
  }
}

function checkSource() {
  if (!fs.existsSync(sourceFile)) {
    console.log(`${TAG} src/lib/defer-chunks.ts not found. Skipping check.`);
    return;
  }
  const match = fs.readFileSync(sourceFile, 'utf8').match(/const\s+LOADER_PATH\s*=\s*['"]\/([^'"]+)['"]/);
  if (!match) {
    console.log(`${TAG} LOADER_PATH not found in src/lib/defer-chunks.ts. Skipping check.`);
    return;
  }

  const errors = [];
  const current = match[1];
  if (!LOADER_FILE.test(current)) {
    errors.push(
      `LOADER_PATH is "/${current}", but the loader must be named chunks-v<number>.js:\n` +
        '    next.config.ts only sends the long cache header for that pattern.',
    );
  }
  if (!fs.existsSync(path.join(publicDir, current))) {
    errors.push(
      `public/${current} is missing, but src/lib/defer-chunks.ts points every page's scripts at it.\n` +
        '    Restore the file (and make sure it is committed).',
    );
  }

  const lock = readLock();
  const present = loaderFiles();
  for (const name of present) {
    const hash = fingerprint(path.join(publicDir, name));
    if (!lock[name]) {
      errors.push(
        `public/${name} has no recorded fingerprint.\n` +
          '    Run: node scripts/check-defer-chunks.cjs --record   (then commit scripts/defer-chunks.lock.json)',
      );
    } else if (lock[name] !== hash) {
      errors.push(
        `public/${name} was edited, but browsers keep the copy they already have for a year,\n` +
          '    so the change would not reach returning visitors.\n' +
          `    Undo the edit (git checkout -- public/${name}), copy the file to the next version\n` +
          '    (chunks-v2.js, ...), make the change there, set LOADER_PATH in src/lib/defer-chunks.ts\n' +
          '    and run: node scripts/check-defer-chunks.cjs --record',
      );
    }
  }
  for (const name of Object.keys(lock)) {
    if (!present.includes(name)) {
      errors.push(
        `public/${name} was deleted, but pages that are still cached keep asking for it.\n` +
          `    Restore it (git checkout -- public/${name}).`,
      );
    }
  }

  if (errors.length) {
    console.error(`\n${TAG} FAILED\n`);
    for (const error of errors) console.error(`  - ${error}\n`);
    process.exit(1);
  }
  console.log(`${TAG} loader files OK (${present.join(', ')}; in use: ${current}).`);
}

function checkBuilt() {
  if (process.env.DEFER_CHUNKS === '0') {
    console.log(`${TAG} deferred chunk loading is switched off (DEFER_CHUNKS=0).`);
    return;
  }
  const appDir = path.join(root, '.next', 'server', 'app');
  const samples = ['en.html', 'index.html', path.join('en', 'about-school.html')]
    .map((name) => path.join(appDir, name))
    .filter((file) => fs.existsSync(file));
  if (!samples.length) {
    console.log(`${TAG} no prerendered page found to inspect. Skipping check.`);
    return;
  }
  const html = fs.readFileSync(samples[0], 'utf8');
  const scripts = html.match(/<script\b[^>]*\bsrc="[^"]*"[^>]*>/g) || [];
  const deferred = scripts.filter((tag) => /\bsrc="\/chunks-v\d+\.js#/.test(tag));
  // The bootstrap script (id="_R_") and the noModule polyfill are never deferred.
  const stock = scripts.filter(
    (tag) =>
      /\bsrc="[^"#]*\/_next\/static\/chunks\/[^"]+\.js/.test(tag) &&
      /\sasync\b/.test(tag) &&
      !/\bid="_R_"/.test(tag),
  );
  const file = path.relative(root, samples[0]);
  if (deferred.length && !stock.length) {
    console.log(`${TAG} OK: ${deferred.length} chunk scripts are deferred in ${file}.`);
    return;
  }
  const bar = '!'.repeat(78);
  console.warn(`\n${bar}`);
  console.warn(`${TAG} WARNING: deferred chunk loading is ${deferred.length ? 'only partly active' : 'NOT active'}.`);
  console.warn(`  ${file}: ${deferred.length} deferred and ${stock.length} stock chunk <script> tags.`);
  console.warn('  The site works, but pages load their JavaScript during the first paint again,');
  console.warn('  which costs mobile speed. The usual cause is a Next.js/React upgrade that moved');
  console.warn('  the internals wrapped by src/lib/defer-chunks.ts. The build is NOT failed.');
  console.warn(`${bar}\n`);
}

try {
  if (process.argv.includes('--record')) record(process.argv.includes('--force'));
  else if (process.argv.includes('--built')) checkBuilt();
  else checkSource();
} catch (error) {
  if (process.argv.includes('--built')) {
    // Never let the report after a successful build turn it into a failure.
    console.warn(`${TAG} could not inspect the build output: ${error && error.message}`);
  } else {
    throw error;
  }
}
