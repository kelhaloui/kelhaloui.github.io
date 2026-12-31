const fs=require('fs');global.window={};
require('../../wonder-island/questions.js');
const q=window.Questions,data=require('./text.json'),offsets=require('../edge-output/edge/questions.json');
Object.assign(q.labels,data);
for(let lg in offsets)Object.assign(q.offsets[lg],offsets[lg]);
fs.writeFileSync('wonder-island/questions.js', '// Edge TTS prompts, indexed by pack, byte offset and length.\nwindow.Questions={labels:'+JSON.stringify(q.labels,null,2)+',offsets:'+JSON.stringify(q.offsets)+'};\n');
