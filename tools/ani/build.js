const path=require('path'),{build}=require('./core');let S={};try{S={...require('./land')}}catch(e){console.error(e);process.exit(1)}try{Object.assign(S,require('./sea'))}catch(e){if(e.code!=='MODULE_NOT_FOUND')throw e}
Object.assign(S,require('./small'),require('./drake'));
const a=process.argv.slice(2);const N=a.length?a:Object.keys(S);for(const n of N){try{build(S[n](),process.env.OUT||path.join(__dirname,'../../public/ani'))}catch(e){console.error(n,e.stack.split('\n').slice(0,4).join('\n'));process.exitCode=1}}
