f=require('fs'),[i]=f.readdirSync('/input')
f.writeFileSync('/output/'+i.replace(/..$/,'out'),(f.readFileSync('/input/'+i)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))