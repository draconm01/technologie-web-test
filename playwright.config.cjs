// Firefox only (mobile dimensions use viewport mode; touch separately qualified).
process.env.QA_VIEWPORT_ONLY='1';
module.exports={testDir:'./tests',testMatch:['site-smoke.spec.cjs'],timeout:120000,expect:{timeout:15000},workers:1,retries:0,projects:[{name:'firefox',use:{browserName:'firefox',viewport:{width:412,height:915}}}],reporter:[['list'],['html',{open:'never'}]]};
