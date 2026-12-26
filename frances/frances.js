(()=>{
const base=new URL('web/',document.currentScript.src||location.href)
const src=id=>window.FrancesImages?.[id]||new URL(id+'.webp',base).href
// frames, bird pose, hoodie reaction. Lines come from the private trip_content (duo) via el.lines or play(key,{twitty,frances})
const scenes={
 hello:['','',[0,1,2,1,2,1,2,1,0],'wave','peace'],
 dance:['','',[3,4,5,4,3,4,5,4,3,4,5],'salsa','peace'],
 kiss:['','',[6,7,7,8,8,8,8],'love','love'],
 photo:['','',[0,1,2,2,2],'camera','photo'],
 run:['','',[0,0,3,0],'running','sleepy'],
 beach:['','',[0,1,2,3,5],'shocked','plotting'],
 favorite:['','',[6,7,8,8,6],'love','love'],
 tap:['','',[0,1,2,1,0],'wave','peace'],
 rapid:['','',[3,5,3,5,3,5],'shocked','plotting']
}
class Duo extends HTMLElement{
 constructor(){
 super();this.attachShadow({mode:'open'})
 this.shadowRoot.innerHTML=`<style>
 :host{display:block;max-width:440px;font:600 16px/1.35 system-ui;color:#13294c}
 .stage{display:flex;align-items:end;position:relative;isolation:isolate}
 button{background:none;border:0;padding:0;cursor:pointer;color:inherit;font:inherit;border-radius:18px}
 .stage button{width:50%}img{display:block;width:100%;aspect-ratio:1;object-fit:contain}
 p{background:white;padding:13px 16px;border-radius:18px;box-shadow:0 4px 0 #16497b22;margin:0 auto 8px;min-height:3em;width:84%}
 b{display:block;font-size:12px;color:#14665e;letter-spacing:1px;text-transform:uppercase}
 nav{text-align:center}nav button{padding:8px 12px;margin:3px;background:#fff6da;font-size:14px}
 i{position:absolute;color:#fc4775;font:32px system-ui;left:54%;top:28%;pointer-events:none;animation:fly 1s forwards}
 @keyframes fly{to{transform:translate(-70px,-70px) rotate(-18deg);opacity:0}}
 @media(prefers-reduced-motion:reduce){i{display:none}}
 </style><p aria-live="polite"><b></b><span>Tap either of us.</span></p><div class="stage"><button aria-label="Talk to Twitty"><img alt=""></button><button aria-label="Talk to Frances"><img alt=""></button></div><nav><button>Switch outfit</button><button>Replay</button></nav>`
 const [bird,girl,switcher,replay]=this.shadowRoot.querySelectorAll('button')
 this.bird=bird.firstChild;this.girl=girl.firstChild
 this.last='hello';this.taps=[]
 bird.onclick=()=>this.play('dance')
 girl.onclick=()=>{const t=Date.now();this.taps=this.taps.filter(x=>t-x<2200);this.taps.push(t);this.play(this.taps.length>=4?'rapid':'tap')}
 switcher.onclick=()=>{this.hoodie=!this.hoodie;this.play(this.last)}
 replay.onclick=()=>this.play(this.last)
 this.bird.src=src('twitty-wave');this.girl.src=src('dress-0')
 this.cache=Array.from({length:9},(_,i)=>{const im=new Image();im.src=src('dress-'+i);return im})
 }
 disconnectedCallback(){clearTimeout(this.timer)}
 play(name,custom={}){
 const scene=scenes[name];if(!scene)return false
 clearTimeout(this.timer);this.shadowRoot.querySelector('i')?.remove();this.last=name
 const [a,b,frames,bird,hood]=scene
 const speak=(person,line)=>{this.shadowRoot.querySelector('b').textContent=person;this.shadowRoot.querySelector('span').textContent=line}
 const L=(this.lines&&this.lines[name])||{},ta=custom.twitty||L.twitty||a||'…',tb=custom.frances||L.frances||b||'…'
 speak('Twitty',ta)
 this.bird.src=src('twitty-wave');this.girl.src=src(this.hoodie?'frances-peace':'dress-0')
 this.timer=setTimeout(()=>{
 speak('Frances',tb);this.bird.src=src('twitty-'+bird)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const seq=still||this.hoodie?[Math.max(...frames)]:frames
 let n=0
 const step=()=>{
 const f=seq[n++];this.girl.src=src(this.hoodie?'frances-'+hood:'dress-'+f)
 if((f===8||this.hoodie&&hood==='love')&&!this.shadowRoot.querySelector('i')){
 const heart=document.createElement('i');heart.textContent='♥';heart.setAttribute('aria-hidden','true');this.shadowRoot.querySelector('.stage').append(heart)
 }
 if(n<seq.length)this.timer=setTimeout(step,175)
 }
 step()
 },Math.max(1350,ta.length*63))
 return true
 }
}
if(!customElements.get('korsou-duo'))customElements.define('korsou-duo',Duo)
})()
