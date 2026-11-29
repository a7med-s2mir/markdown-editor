const test = require('node:test'); const assert = require('node:assert'); const { render } = require('./md.js');
test('headings', () => assert.equal(render('# Hi'), '<h1>Hi</h1>'));
test('bold and code', () => assert.equal(render('a **b** `c`'), '<p>a <strong>b</strong> <code>c</code></p>'));
test('lists', () => assert.equal(render('- a\n- b'), '<ul>\n<li>a</li>\n<li>b</li>\n</ul>'));
test('escapes html', () => assert.ok(!render('<script>alert(1)</script>').includes('<script>')));
test('code block keeps content', () => assert.ok(render('```\n<b>x</b>\n```').includes('&lt;b&gt;x&lt;/b&gt;')));
test('only http links', () => assert.ok(!render('[x](javascript:alert(1))').includes('<a ')));
