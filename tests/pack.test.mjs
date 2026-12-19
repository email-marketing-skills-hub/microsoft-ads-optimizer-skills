import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(p,'utf8');
test('plugin metadata, marketplace, MIT, and icons agree',()=>{
 const p=JSON.parse(read('.claude-plugin/plugin.json'));
 const m=JSON.parse(read('.claude-plugin/marketplace.json'));
 assert.equal(m.plugins[0].name,p.name);
 assert.equal(m.plugins[0].description,p.description);
 assert.equal(p.license,'MIT');
 assert.match(read('LICENSE'),/^MIT License/);
 for(const [path,size] of [[p.icon,256],['assets/icon-512.png',512]]){
  const b=readFileSync(path);
  assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  assert.equal(b.readUInt32BE(16),size);
  assert.equal(b.readUInt32BE(20),size);
 }
});
test('all skills are named, discoverable, documented, and explicitly read-only',()=>{
 const list=readdirSync('skills'),readme=read('README.md');
 assert.equal(list.length,11);
 for(const n of list){
  assert.match(n,/^microsoft-ads-[a-z-]+$/);
  const root='skills/'+n, md=read(root+'/SKILL.md');
  assert.ok(md.startsWith('---\nname: '+n+'\ndescription: '));
  assert.match(md,/\nlicense: MIT\n---/);
  assert.match(md,/authorized read-only/);
  assert.match(md,/Never apply changes/);
  assert.ok(read(root+'/agents/openai.yaml').includes('$'+n));
  assert.ok(readme.includes('('+root+'/SKILL.md)'));
 }
 assert.ok(existsSync('references/microsoft-advertising-sources.md'));
 assert.ok(existsSync('examples/worked-review.md'));
 assert.ok(existsSync('assets/cover.svg'));
});
