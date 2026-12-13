const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const script = html.match(/<script id="app-script">([\s\S]*?)<\/script>/)[1];
const context = { URL, console };
vm.runInNewContext(script, context);
assert.equal(typeof context.WebStudio?.buildBrief, 'function', 'Missing local brief generator');
const result = context.WebStudio.buildBrief({projectType:'Website correction', website:'https://example.com/', notes:'Fix the estimate button route.'});
assert.ok(result.includes('Fix the estimate button route.'));
assert.ok(result.includes('https://example.com/'));
assert.ok(result.includes('Nothing has been sent.'));
assert.ok(result.includes('Capri CodeWorks'), 'Generated brief must use the confirmed brand');
for (const website of ['javascript:alert(1)', 'data:text/html,test', 'https://user@example.com']) {
  assert.throws(() => context.WebStudio.buildBrief({website,notes:'An ordinary website correction.'}), /public HTTP or HTTPS/);
}
for (const notes of ['too short', 'x'.repeat(1001)]) {
  assert.throws(() => context.WebStudio.buildBrief({notes}), /12 to 1000/);
}
const link = context.WebStudio.mailtoLink(result, 'Website correction');
assert.ok(link.startsWith('mailto:capricodeworks@gmail.com?subject=Project%20brief%3A%20Website%20correction&body='));
assert.ok(link.includes(encodeURIComponent('Fix the estimate button route.')));
console.log('PASS: actual brief generation; no submission implied');
