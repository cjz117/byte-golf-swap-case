import fs from'fs';
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,f=fs.readdirSync(i).find(x=>/\.in$/.test(x)),b=fs.readFileSync(i+'/'+f);
for(let n in b){let c=b[n];if((c|32)>96&&(c|32)<123)b[n]^=32}
fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/'+f.slice(0,-3)+'.out',b);
