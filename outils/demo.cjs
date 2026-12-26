// Produce a self-contained demo without the hosting manifest or project notes.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const folder = path.join(__dirname, '..', 'site');
const read = name => fs.readFileSync(path.join(folder, name), 'utf8');
const art = fs.readFileSync(path.join(folder, 'visite.png'));
const embeddedFonts = new Set();
const licences = ['fraunces','dmsans'].map(family => read('fonts/'+family+'-OFL.txt')).join('\n');
const css = read('style.css').replace(/url\("(fonts\/[a-zA-Z]+\.woff2)"\)/g, (_,file) => {
  const buffer = fs.readFileSync(path.join(folder,file));
  assert.equal(buffer.subarray(0,4).toString(),'wOF2');
  embeddedFonts.add(file);
  return 'url(data:font/woff2;base64,'+buffer.toString('base64')+')';
})+'\n/* French and English font subsets. Original licences follow.\n'+licences+'*/';
assert.equal(embeddedFonts.size,3);
assert(!css.includes('url("fonts/'));
const schedule = read('schedule.js');
const app = read('site.js');
const inlineApp = app.replace('src="visite.png"', () => 'src="data:image/png;base64,'+art.toString('base64')+'"');
const output = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>'+css+'</style>')
  .replace('<script src="schedule.js"></script>', () => '<script>'+schedule+'</script>')
  .replace('<script src="site.js"></script>', () => '<script>'+inlineApp+'</script>');
const scripts = [...output.matchAll(/<script>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length, 2);
scripts.forEach(([, code]) => new vm.Script(code));
assert.equal(scripts[0][1], schedule);
assert.equal(scripts[1][1], inlineApp);
assert(output.includes(css));
assert(Buffer.from(output.match(/src="data:image\/png;base64,([^"]+)"/)[1], 'base64').equals(art));
assert(!/(?:href|src)="(?!data:|#)/i.test(output));
assert(!/\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon)\b/.test(output));
const gift = path.join(__dirname, '..', 'Pour-Rodrigo.html');
fs.writeFileSync(gift, output);
assert.equal(fs.readFileSync(gift, 'utf8'), output);
console.log('Offline demo verified, both scripts, styles, fonts and artwork included.');
