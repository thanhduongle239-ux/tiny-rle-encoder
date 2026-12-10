f=require('fs'),d='/input',[i]=f.readdirSync(d),s=f.readFileSync(d+'/'+i,'utf8').split('\n')
f.writeFileSync('/output/'+i.replace(/in$/,'out'),s.splice(1,+s[0]).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
