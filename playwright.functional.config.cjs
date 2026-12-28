// Firefox only (mobile dimensions use viewport mode; touch separately qualified).
process.env.QA_VIEWPORT_ONLY='1';
module.exports={
 testDir:'./tests',
 testMatch:['deck-format.spec.cjs','functional-qualification.spec.cjs','full-game-qualification.spec.cjs','web-regressions.spec.cjs','responsive-qualification.spec.cjs','faction-theme-qualification.spec.cjs'],
 timeout:120000,
 expect:{timeout:15000},
 workers:require('./scripts/qualification-820-policy.cjs').resolveWorkers(),
 fullyParallel:true,
 retries:0,
 use:{acceptDownloads:true},
 projects:[{name:'firefox-functional',use:{browserName:'firefox'}}],
 reporter:[['list'],['html',{open:'never'}]]
};
