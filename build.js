import { build } from 'esbuild';
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('docs', { recursive: true });
const result = await build({
  entryPoints: ['src/main.js'],
  outfile: 'docs/game.js',
  bundle: true,
  minify: true,
  platform: 'browser',
  target: ['safari15', 'chrome95', 'firefox96'],
  charset: 'utf8',
  legalComments: 'inline',
  metafile: true,
  banner: { js: '/*! ECHOVEIL | For third-party notices and license texts see licenses.txt */' },
});
const deps = ['three', 'simplex-noise', 'alea', 'lucide', '@fontsource/dotgothic16'];
for (const input of Object.keys(result.metafile.inputs)) {
  if (
    input.startsWith('node_modules/') &&
    !deps.some((dep) => input.startsWith('node_modules/' + dep + '/'))
  )
    throw new Error('Missing notice: ' + input);
}
const notices = deps.map((name) => {
  const p = 'node_modules/' + name + '/';
  const pkg = JSON.parse(readFileSync(p + 'package.json', 'utf8'));
  return (
    name +
    ' ' +
    pkg.version +
    '\n' +
    (pkg.homepage || 'https://www.npmjs.com/package/' + name) +
    '\n\n' +
    readFileSync(p + 'LICENSE', 'utf8')
  );
});
writeFileSync(
  'docs/licenses.txt',
  'ECHOVEIL • Third-party notices\n\n' +
    notices.join('\n\n-------------------------------------\n\n') +
    '\n\nFeather • MIT notice for the original Feather icons included in Lucide\n\n' +
    readFileSync('feather-license.txt', 'utf8'),
);
copyFileSync(
  'node_modules/@fontsource/dotgothic16/files/dotgothic16-japanese-400-normal.woff2',
  'docs/dot.woff2',
);
console.log(
  'ECHOVEIL built. ' + Math.round(result.metafile.outputs['docs/game.js'].bytes / 1024) + ' KiB JS',
);
