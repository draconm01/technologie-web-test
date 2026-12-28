process.env.QA_VIEWPORT_ONLY='1';
module.exports={testDir:'./tests',testMatch:['v17-interaction-regressions.spec.cjs'],timeout:120000,expect:{timeout:15000},workers:1,retries:0,use:{acceptDownloads:true},projects:[{name:'firefox',use:{browserName:'firefox'}}]};
