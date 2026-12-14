import{readFileSync as R,readdirSync as D,writeFileSync as W,mkdirSync as M}from'fs'
let s;try{s=D('/input').filter(f=>f.endsWith('.in')).map(f=>[f,R('/input/'+f,'utf8')])}catch{s=[['',R(0,'utf8')]]}
for(let[f,t]of s){let o=t.trim().split(/\s+/).slice(1).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')
if(f){M('/output',{recursive:1});W('/output/'+f.slice(0,-3)+'.out',o+'\n')}else console.log(o)}
