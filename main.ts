f=require('fs'),d='/input',i=f.readdirSync(d)[0],s=f.readFileSync(d+'/'+i,'utf8').split('\n')
f.writeFileSync('/output/'+i.slice(0,-3)+'.out',s.slice(1,+s[0]+1).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
