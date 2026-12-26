const assert=require('node:assert/strict'),fs=require('node:fs')
let ctor,queue=new Map(),id=0
global.setTimeout=fn=>{queue.set(++id,fn);return id}
global.clearTimeout=n=>queue.delete(n)
function flush(){for(const [i,fn] of queue){queue.delete(i);fn()}}
global.window={}
global.customElements={get:()=>null,define:(name,c)=>ctor=c}
global.matchMedia=()=>({matches:false})
global.Image=class{set src(url){assert(fs.existsSync(new URL(url)));this.url=url}}
const buttons=Array.from({length:4},()=>({firstChild:new Image()}))
const nodes={b:{},span:{},'.stage':{append(){}}}
global.HTMLElement=class{attachShadow(){this.shadowRoot={querySelectorAll:()=>buttons,querySelector:s=>nodes[s]}}}
global.document={currentScript:{src:require('node:url').pathToFileURL(__dirname+'/frances.js').href},createElement:()=>({setAttribute(){}})}
require('./frances.js')
const d=new ctor()
for(let i=0;i<2;i++){
 for(const key of ['hello','dance','kiss','favorite','photo','beach','run','tap','rapid']){
 assert(d.play(key));flush();assert.equal(nodes.b.textContent,'Frances')
 }
 buttons[2].onclick();flush()
}
for(let i=0;i<4;i++)buttons[1].onclick()
assert.equal(d.last,'rapid')
d.play('dance');d.play('photo',{frances:'Perfect'});flush()
assert.equal(nodes.span.textContent,'Perfect')
assert(!d.play('invalid'))
console.log('Passed both outfits, 9 events, rapid taps and interruption.')
