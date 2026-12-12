b=require('fs'),[a]=b.readdirSync('/input')
b.writeFileSync('/output/'+a.replace(/..$/,'out'),(b.readFileSync('/input/'+a)+'').replace(/.*\n/,'').replace(/(.)\1*/g,(n,t)=>n.length+t))