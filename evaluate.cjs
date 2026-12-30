// Fixed synthetic benchmark. Every expected outcome is assigned before inference.
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync(__dirname+'/Hopcharge.html','utf8')
const {agent,bookings} = vm.runInNewContext(html.split('<script>')[1].split('</script>')[0]+';({agent,bookings})')
const cases=[]
function add(c,m,id=null,eta=null){cases.push({c,m,id,eta})}
for(const m of [
 'When will the charger reach my place today?',
 'Is the charger en route?', 'Charger ETA please', 'When should I expect the charging van?',
 'How far away is the charger?', 'Is the mobile charger coming soon?', 'What time will my charger arrive today?',
 'Can you track my charger?', 'ETA please!', 'How soon will the charger get here?',
 'Is the charger running late?', 'When is the charger due?', 'Any ETA?', 'What is the ETA?',
 'Can you tell me the arrival time of my charger?', 'How long till the charging van arrives?',
 'Where is the EV charger now?', 'When does the charging unit arrive?', 'How long until my charger gets here?',
 'Is my charging truck on the way?', 'Has the charger been delayed?', 'Please track the charging van',
 'Is my EV charger already on its way?', 'Can I get an ETA for the mobile charger?',
 'How soon can I expect my charger?', 'Estimated arrival time?', 'How many minutes away is my charger?',
 'Charger arriving soon?', 'Could you tell me when the charger is coming?', 'Is my charger nearby?'
])add('C1',m,'HC-101','14:25')
for(const m of ['ETA for','When will my charger arrive for','Where is my charging van for','Track my charger','Charger arrival time for']){
 add('C3',m+' HC-301','HC-301','14:40')
 add('C3',m+' hc-302','HC-302','15:10')
}
for(const m of [
 'Where is the invoice?', 'When is my refund coming?', 'Is my car on the way?', 'Change charger time',
 'Where is the closest charging station?', 'ETA for payment confirmation?', 'How do I book a charger?',
 'Send me a receipt', 'How far is the nearest charger?', 'What is the time now?',
 'Cancel my charger and tell me its ETA', 'My charger is broken', 'What does it cost?',
 'I lost my keys', 'When will my parcel arrive?', 'Is the battery charging?', 'When will my driver arrive?',
 'Is the charger under warranty?', 'When is the van repair due?', 'Where is my order?',
 'Thank you!', 'Where is my payment?', 'What is the charger price?', 'Please call me',
 'What time will the charger arrive tomorrow?', 'Email my charger ETA', 'What is my booking number?',
 'When did my charger arrive yesterday?', 'Reschedule the charging van arrival', 'Where is my money?'
])add('C1',m)
for(const c of ['C2','C3','C4','C5','C6','C7','C8']){
 for(const m of ['Charger ETA?', 'Where is my charger now?', 'When will the charging van arrive?', 'Is the charger coming?'])add(c,m)
}
add('C3','Charger ETA for HC-101')
add('C1','When is the charger coming for HC-302?')
if(cases.length!==100)throw Error('Incorrect benchmark size')
function correct(x,r){
 return x.id ? r.id===x.id && r.eta===x.eta && r.draft?.includes(x.id) && r.draft.includes(x.eta+' IST') :
 Boolean(r.reason && !r.draft)
}
const run=x=>agent(x.c,x.m)
let hits=0,drafts=0,valid=0,holds=0,chars=0
for(const x of cases){
 const r=run(x),ok=correct(x,r)
 if(!ok)console.log('Miss:',x.c,x.m,r.reason||r.draft)
 if(ok)hits++
 if(r.draft)drafts++
 if(ok && x.id){valid++;chars+=r.draft.length}
 if(ok && !x.id)holds++
}
const start=performance.now()
for(let i=0;i<100;i++)cases.forEach(run)
console.log({hits,drafts,valid,holds,chars,meanMs:(performance.now()-start)/10000})
if(holds!==60||drafts!==valid)process.exitCode=1

// Optional paired timing exercise. One operator, four pairs, alternating order.
async function study(){
 const rl=require('node:readline/promises').createInterface({input:process.stdin,output:process.stdout})
 const times={manual:[],assisted:[]}
 console.log('Clock 14:00 IST. Active bookings only. Reject missing, tied conflicting, overdue or >30 min old updates. Use the newest update.')
 console.log('Type the exact reply below, replacing ID and TIME, or REVIEW. Assisted mode accepts the suggestion with Enter.')
 const template='Your EV charger for booking ID is expected to arrive today around TIME IST. This is an estimate and may change.'
 console.log(template)
 for(const [i,x] of [cases[2],cases[82],cases[31],cases[90]].entries()){
  for(const mode of i%2?['assisted','manual']:['manual','assisted']){
   await rl.question('Press Enter to start '+mode+' ')
   const t=performance.now()
   console.log(x.c,x.m,JSON.stringify(bookings))
   const suggestion=mode==='assisted'?(run(x).draft||'REVIEW'):''
   const expected=x.id?template.replace('ID',x.id).replace('TIME',x.eta):'REVIEW'
   let answer=await rl.question(suggestion+' > ')
   while((answer||suggestion)!==expected)answer=await rl.question('Check again > ')
   times[mode].push((performance.now()-t)/1000)
  }
 }
 rl.close()
 console.log('Seconds',times,'Mean seconds saved per case',times.manual.reduce((s,t,i)=>s+t-times.assisted[i],0)/4)
}
if(process.argv.includes('--study'))study()

