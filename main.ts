f=require('fs');i=f.readdirSync('/input')[0];s=f.readFileSync('/input/'+i,'utf8');f.writeFileSync('/output/'+i.replace('.in','.out'),s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
