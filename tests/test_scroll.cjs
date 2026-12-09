const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/../index.html','utf8');
const script = html.match(/<script id="app-script">([\s\S]*?)<\/script>/)[1];
const context = {URL,console};
vm.runInNewContext(script,context);
assert.equal(typeof context.CapriScroll?.progress,'function','Missing scroll reveal progress');
const motion = context.CapriScroll;
assert.equal(motion.progress(900,1000),0);
assert.equal(motion.progress(300,1000),1);
assert.equal(motion.progress(575,1000),.5);
for (const [top,height] of [[-100,900],[5000,900],[NaN,900],[0,0],[0,Infinity]]) {
 const p=motion.progress(top,height);
 assert.ok(Number.isFinite(p)&&p>=0&&p<=1);
}
assert.equal(motion.wordOpacity(0,0,4),.65);
assert.equal(motion.wordOpacity(1,3,4),1);
assert.ok(motion.wordOpacity(.5,0,4)>motion.wordOpacity(.5,3,4));
assert.equal(motion.stackProgress(500,140),0);
assert.equal(motion.stackProgress(140,140),1);
assert.equal(motion.stackProgress(270,140),.5);
assert.ok(html.includes('id="capri-styles"'));
assert.ok(html.includes('class="scroll-word"'));
console.log('PASS: bounded scroll progress, staggered word opacity and stack progress');
