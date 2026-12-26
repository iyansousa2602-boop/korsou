import assert from 'node:assert/strict'
import {lines} from './dialogue.mjs'
import {localDay,pick,album,calendar,preview} from './trip.mjs'
assert.equal(localDay(new Date('2027-01-04T03:59Z')),'2027-01-03')
assert.equal(new Set(lines.map(l=>l.id)).size,51)
const days=calendar('2027-01-03',18,{},[{date:'2027-01-04'}])
assert.equal(days[1].slots.length,0)
assert.equal(days[1].extras.length,1)
for(const {date} of days){
 const ctx={date,trigger:'open'},l=pick(lines,ctx)
 assert.equal(l.date,date)
 assert.notEqual(pick(lines,ctx,[l.id]).id,l.id)
}
for(const category of ['food','beach','explore','night','photo','gem','familia','spicy'])
 for(const trigger of ['reveal','complete'])assert.equal(pick(lines,{category,trigger}).category,category)
assert(!pick(lines,{trigger:'reveal',category:'spicy'},[],()=>.99).tease)
const tap={trigger:'tap'},first=pick(lines,tap)
assert.notEqual(pick(lines,tap,[first.id]).id,first.id)
assert.equal(album([{id:1},{id:2,favorite:true}])[0].cover.id,2)
const r={id:'x',kind:'line',text:'old'},o={id:'x',type:'rewrite',text:'new'}
assert.equal(preview([o],[r])[0].after,'new')
assert.equal(r.text,'old')
assert.throws(()=>preview([o],[{...r,locked:true}]))
assert.throws(()=>preview([{...o,type:'delete'}],[r]))
console.log('Passed')
