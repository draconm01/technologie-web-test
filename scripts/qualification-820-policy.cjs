'use strict';
const fs=require('node:fs'),path=require('node:path');
function freshReportDirectory(parent){
 fs.mkdirSync(parent,{recursive:true});
 return fs.mkdtempSync(path.join(parent,'qualification-820-'));
}
function campaignType(args){
 const list=args.includes('--list');
 const partial=args.some(x=>x==='--grep'||x==='-g'||x==='--grep-invert'||x==='-gv'||x.startsWith('--grep=')||x.startsWith('--grep-invert=')||x.startsWith('-g=')||x.startsWith('-gv='));
 return {list,partial,kind:list?(partial?'partial-inventory':'inventory'):(partial?'partial-execution':'execution')};
}
function campaignFailed({register,modes,missing,unrecognized,modeErrors,type}){
 const selected=register.filter(r=>modes.includes(r.suite));
 if(Object.keys(modeErrors).length||selected.some(r=>r.status==='FAIL'||r.status.startsWith('BLOCKED')))return true;
 if(type.partial)return false;
 if(missing.length||unrecognized.length)return true;
 return !type.list&&selected.some(r=>r.status!=='PASS');
}
module.exports={freshReportDirectory,campaignType,campaignFailed};
