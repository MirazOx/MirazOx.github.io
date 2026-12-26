const cap=s=>s.slice(0,1).toUpperCase()+s.slice(1)
const fill=(s,c)=>s.replace(/\$([a-z])/g,(_,k,i)=>!i||s.slice(i-2,i)==='. '?cap(c[k]):c[k])
const frame=s=>s.replace(/\$([a-z])/g,(_,k)=>'['+slots[k]+']')
const cards=moves.flatMap((m,g)=>m.patterns.map((pattern,i)=>{
 const ids=Array.from({length:5},(_,k)=>(i+k)%5+5*((Math.floor(i/5)+k)%3))
 const pair=n=>{
 const ci=ids[n]??Array.from({length:15},(_,i)=>i).filter(j=>!ids.includes(j))[(i+g+n-5)%10],c=cases[ci]
 return {ci,c,before:fill(m.plain[i%5],simple(c)),after:fill(pattern,c)}
 }
 return {id:g*15+i,g,i,pattern,m,pair}
}))
