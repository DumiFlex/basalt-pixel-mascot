/* Prints frames as JSON for the Python tools: node tools/frames.js cobble hello:0:20 [step] [outfit] */
const path = require('path'), [name, what, step = 1, outfit = 'plain'] = process.argv.slice(2);
const m = require(path.join(__dirname, '../mascots', name, 'art.js'));
const [id, from = 0, to] = what.split(':'), F = [];
if (what === 'list') { console.log(JSON.stringify(m.ANIMS)); process.exit(); }
for (let f = +from; f < Math.min(to ?? Infinity, m.total(id)); f += +step) F.push(m.draw(id, f, { outfit, alone: 1, steady: !m.A[id].once, item: m.A[id].speed ? 'gift' : undefined }));
process.stdout.write(JSON.stringify({ W: m.W, H: m.H, fps: m.fpsOf(id), step: +step, from: +from, frames: F }));
