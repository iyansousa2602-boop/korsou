// Pure helpers. Keep unrevealed content on the server.
export function localDay(date=new Date()){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Curacao',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date).map(x=>[x.type,x.value]))
 return [p.year,p.month,p.day].join('-')
}
export function pick(lines,ctx,history=[],random=Math.random){
 const keys=['activity','date','category','section']
 const score=l=>keys.reduce((n,k,i)=>n+(l[k]?8>>i:0),0)
 const eligible=lines.filter(l=>l.trigger===ctx.trigger && keys.every(k=>!l[k]||l[k]===ctx[k]) &&
 (!l.once||!history.includes(l.id)) && (!l.tease||ctx.tease===true))
 if(!eligible.length)return null
 const best=Math.max(...eligible.map(score))
 const pool=eligible.filter(l=>score(l)===best)
 const oldest=Math.min(...pool.map(l=>history.lastIndexOf(l.id)))
 const options=pool.filter(l=>history.lastIndexOf(l.id)===oldest)
 const line=options[Math.floor(random()*options.length)]
 return {...line,text:line.text.replace(/\{(spot|route|day|left)\}/g,(_,key)=>ctx[key]??'…')}
}
export function calendar(start,count,plan,extras=[],photos=[]){
 return Array.from({length:count},(_,i)=>{
 const date=new Date(Date.parse(start+'T12:00:00Z')+86400000*i).toISOString().slice(0,10)
 const slots=plan[date]||[]
 return {date,slots,extras:extras.filter(e=>e.date===date),photos:photos.filter(p=>p.tripDate===date).length}
 })
}
export function album(photos){
 const groups=new Map()
 for(const p of photos){
 const day=p.tripDate||'Unsorted'
 if(!groups.has(day))groups.set(day,[])
 groups.get(day).push(p)
 }
 return [...groups].sort(([a],[b])=>a.localeCompare(b)).map(([date,items])=>({date,items,cover:items.find(p=>p.favorite)||items[0]}))
}
// Only draft changes. Validate again on server with current authorized records.
export function preview(ops,records){
 if(!Array.isArray(ops)||!ops.length||ops.length>20)throw Error('Expected 1–20 edits')
 const seen=new Set()
 return ops.map(op=>{
 const r=records.find(x=>x.id===op.id)
 if(!r||seen.has(r.id)||r.locked||r.revealed)throw Error('Unavailable or duplicate target')
 seen.add(r.id)
 if(op.type==='rewrite'&&r.kind==='line'&&typeof op.text==='string'&&op.text.trim()&&op.text.length<=160)
 return {id:r.id,field:'text',before:r.text,after:op.text.trim()}
 if(op.type==='move'&&r.kind==='extra'&&/^2027-01-(0[3-9]|1[0-9]|20)$/.test(op.date)&&typeof op.date==='string')
 return {id:r.id,field:'date',before:r.date,after:op.date}
 throw Error('Unsupported edit')
 })
}
