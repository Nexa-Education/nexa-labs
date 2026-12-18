const assert = require('node:assert/strict');
const fs = require('node:fs');
const {models, render} = require('./nexa-maths.js');
assert.equal(new Set(models.map(m => m.id)).size,35);
const page = fs.readFileSync(__dirname+'/index.html','utf8');
assert(page.includes(fs.readFileSync(__dirname+'/nexa-maths.js','utf8')));
for(const model of models){
  const image=render(model.id);
  assert.equal(fs.readFileSync(__dirname+'/svg/'+model.id+'.svg','utf8'),image);
  assert(image.includes('CC BY-SA 4.0'));
  for(const values of [model.defaults, model.fields.map(f=>f[2]), model.fields.map(f=>f[3])]){
    assert(!/NaN|undefined|Infinity/.test(render(model.id, values)), model.id);
  }
}
assert.equal((render('hundred-square',[25]).match(/data-cell=/g)||[]).length,100);
assert.equal((render('bar-model',[4,1]).match(/data-cell=/g)||[]).length,4);
console.log('All 35 tools and SVG files checked.');
