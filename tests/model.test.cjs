'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script = html.split('<script>')[1].split('const form =')[0];
const model = vm.createContext({});
vm.runInContext(script, model);
const good = {version:1,date:'2028-02-29',shift:'Gündüz',done:'Sahte kayıt: filtre sayımı',
  openWork:'',equipment:'<em>Örnek</em>', next:'Planı kontrol et.'};
test('Tarih geçerliliği ve artık yıl', () => {
  assert.equal(model.validDate('2028-02-29'),true);
  for (const date of ['2027-02-29','2028-13-02','0000-01-01','2028-1-01','',null])
    assert.equal(model.validDate(date),false);
});
test('JSON şeması ve sınır', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(model.validateNote({...good,extra:1}))),good);
  for (const obj of [null, [], {...good,version:2}, {...good,shift:'Yanlış'},
    {...good,done:123}, {...good,next:'x'.repeat(4001)}])
    assert.throws(() => model.validateNote(obj));
  assert.equal(model.validateNote({...good,next:'x'.repeat(4000)}).next.length,4000);
});
test('Türkçe metin, boş alan ve özel karakterler korunur', () => {
  const txt = model.formatNote(good);
  assert.match(txt,/VARDİYA DEVİR NOTU/);
  assert.match(txt,/Açık işler\n—/);
  assert.match(txt,/<em>Örnek<\/em>/);
});
test('Sayfa dış ağ ve form gönderimini kısıtlar', () => {
  assert.match(html,/default-src 'none'/);
  assert.match(html,/form-action 'none'/);
  assert.match(html,/preview\.textContent = /);
});
