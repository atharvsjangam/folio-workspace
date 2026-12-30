import test from 'node:test';
import assert from 'node:assert/strict';
import {toMarkdown,exportFilename} from './src/export.js';

test('Markdown export preserves document structure and inline formatting',()=>{
 const output=toMarkdown('<h1>Launch</h1><h2>Plan</h2><p><strong>Ship</strong> <em>carefully</em> and <u>review</u>.</p><ul><li><p>First</p><ul><li><p>Nested</p></li></ul></li></ul><ol start="3"><li><p>Third</p></li></ol><blockquote><p>Stay curious.</p></blockquote>');
 assert.match(output,/^# Launch\n\n## Plan/);
 assert.match(output,/\*\*Ship\*\* \*carefully\* and <u>review<\/u>/);
 assert.match(output,/-\s+First\n\s+-\s+Nested/);
 assert.match(output,/3\.\s+Third/);
 assert.match(output,/> Stay curious\./);
});

test('Markdown export escapes literal syntax, preserves code and handles empty content',()=>{
 const output=toMarkdown('<p>*literal* &amp; &lt;tag&gt;</p><pre><code>const x = 1;\n</code></pre><p><code>a*b</code> <s>old</s></p>');
 assert.match(output,/\\\*literal\\\* &amp;|\\\*literal\\\* &/);
 assert.match(output,/```\nconst x = 1;\n```/);
 assert.match(output,/`a\*b` ~~old~~/);
 assert.equal(toMarkdown('<p></p>'),'\n');
 assert.equal(exportFilename('Team / notes: draft','md'),'Team - notes- draft.md');
 assert.equal(exportFilename('...','md'),'Untitled document.md');
});
