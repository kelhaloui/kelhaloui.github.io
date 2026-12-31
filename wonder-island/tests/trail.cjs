/* Run with node wonder-island/tests/trail.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
global.window=global;
require('../trail.js');
require('../questions.js');
const places=['bay','forest','peak','garden','cave','reef'];
let steps=0, recordings=0;
for (const young of [true,false])for(let pet=0;pet<5;pet++){
 const p={n:0,young,pet,found:[],place:young?'nest':'rescue',turn:0};
 for(let n=0;n<6;n++){
   assert.equal(Trail.known(p),n>=3);
   const trip=Trail.route(p);
   assert.equal(trip.step,n%3);
   assert.equal(trip.key,n>=3?'steps':young?'nest':'rescue');
   if(n===2){assert.equal(Trail.known({...p,n:3}),false);p.found.push(pet)}
   Trail.progress(p,trip);p.n++;steps++;
 }
 for(let repeat=0;repeat<6;repeat++){
   const used=new Set();
   for(let i=0;i<places.length;i++){
     const unlocked=Math.min(places.length,3+Math.floor((p.n-6)/3));
     const idx=Trail.propose(p,places,unlocked);
     assert(idx>=0 && idx<unlocked);
     assert(!used.has(idx));used.add(idx);
     p.place=places[idx];
     for(let leg=0;leg<3;leg++){
       const trip=Trail.route(p),previous=(p.trips||{})[p.place]||0;
       assert.equal(trip.step,leg);
       assert.equal(trip.key,p.place);
       assert.equal(new Set(trip.path).size,4);
       for (const place of trip.path){
         assert.equal(Trail.spots[place].length,3);
         assert(fs.statSync(path.join(__dirname,'../art',place+'.jpg')).size>1000)
       }
       assert.deepEqual(Trail.route(JSON.parse(JSON.stringify(p))),trip);
       assert.equal(Trail.stage(p.n),Trail.stops.filter(x=>p.n>=x).length);
       Trail.progress(p,trip);
       assert.equal((p.trips||{})[p.place]||0,previous+(leg===2?1:0));
       p.n++;p.turn++;steps++
     }
   }
 }
 assert.equal(Trail.known(p),true);assert.equal(Trail.stage(p.n),6);
}
for(const lg of ['en','ar','fr']){
 const pack=fs.readFileSync(path.join(__dirname,'../sound/edge/'+lg+'walk0.mp3'));
 let end=0;
 for (const [name,[file,start,len]] of Object.entries(Questions.offsets[lg])){
   if(file!=='walk0')continue;
   assert.equal(start,end);assert(len>1000 && len%144===0);
   assert.equal(pack[start],255);end+=len;recordings++;
   assert.equal(Questions.labels[name].length,3)
 }
 assert.equal(end,pack.length);
 for (const n of Trail.stops.slice(1))assert(Questions.offsets[lg]['grow'+n])
}
assert.equal(recordings,54);
console.log(steps,'saved route steps, all five companions, both openings,',recordings,'new audio slices');
