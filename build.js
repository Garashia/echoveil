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
const deps = ['three', 'simplex-noise', 'alea', 'lucide', '@fontsource/cinzel'];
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
    // Name ID 0 from the distributed WOFF2 supplements the package notice.
    (name === '@fontsource/cinzel'
      ? 'Copyright 2020 The Cinzel Project Authors (https://github.com/NDISCOVER/Cinzel)\n\n'
      : '') +
    readFileSync(p + 'LICENSE', 'utf8')
  );
});
writeFileSync(
  'docs/licenses.txt',
  'ECHOVEIL • Third-party notices\n\n' +
    'Rock Face 03 • Poly Haven • CC0 1.0\nhttps://polyhaven.com/a/rock_face_03\nPhotography: Dario Barresi. Processing: Rico Cilliers.\n1K diffuse converted to grayscale and OpenGL normal map repacked as JPEG.\nhttps://creativecommons.org/publicdomain/zero/1.0/\n\n' +
    notices.join('\n\n-------------------------------------\n\n') +
    '\n\nFeather • MIT notice for the original Feather icons included in Lucide\n\n' +
    readFileSync('feather-license.txt', 'utf8'),
);
copyFileSync('node_modules/@fontsource/cinzel/files/cinzel-latin-500-normal.woff2', 'docs/cinzel.woff2');
console.log(
  'ECHOVEIL built. ' + Math.round(result.metafile.outputs['docs/game.js'].bytes / 1024) + ' KiB JS',
);
