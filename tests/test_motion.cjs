const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/../index.html','utf8');
const script = html.match(/<script id="app-script">([\s\S]*?)<\/script>/)[1];
const context = {URL, console};
vm.runInNewContext(script, context);
assert.equal(typeof context.CapriMotion?.position, 'function', 'Missing bounded pointer motion');
const center = context.CapriMotion.position(.5,.5);
assert.equal(center.x, 50); assert.equal(center.y, 50);
assert.equal(center.rx, 0); assert.equal(center.ry, 0);
for (const [x,y] of [[0,0],[1,1],[-100,100],[NaN,Infinity]]) {
  const p = context.CapriMotion.position(x,y);
  assert.ok(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100);
  assert.ok(Math.abs(p.rx) <= 2 && Math.abs(p.ry) <= 2);
}
console.log('PASS: bounded spotlight/tilt positions, neutral center, invalid input fallback');
