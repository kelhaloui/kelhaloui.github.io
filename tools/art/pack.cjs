// Pack original game artwork into TV-sized JPEG views and transparent sprites.
const sharp=require('sharp'),fs=require('fs');
const out='wonder-island/art/';
const src=n=>sharp('tools/art/'+n+'.png');
const jpg={quality:89,mozjpeg:true};
(async()=>{
const p=src('routes');
for(let [i,n] of ['bridge','portal','lagoon'].entries())
  await p.clone().extract({left:0,top:i*540+2,width:971,height:535}).jpeg(jpg).toFile(out+n+'.jpg');
await src('garden').resize(1660).jpeg(jpg).toFile(out+'garden.jpg');
// Decode the alpha masks into separate tiles, align the feet and add gutters
// so percentage-based CSS frames never show part of another stride.
const buf=await src('walk').raw().toBuffer();
const atlas=[], X=[0,285,564,842,1122], Y=[0,276,547,823,1097,1402];
for(let i=0;i<buf.length;i+=4)buf[i+3]=Math.max(0,Math.min(255,(buf[i+3]-168)*3.4));
for(let r=0;r<5;r++)for(let c=0;c<4;c++){
 let left=X[c],top=Y[r],width=X[c+1]-left,height=Y[r+1]-top;
 let a=await sharp(buf,{raw:{width:1122,height:1402,channels:4}}).extract({left,top,width,height}).png().toBuffer();
 let {data,info}=await sharp(a).trim({threshold:8}).resize(273,268,{fit:'inside'}).png().toBuffer({resolveWithObject:true});
 atlas.push({input:data,top:(r+1)*288-info.height-(c===3?20:6),left:288*c+Math.floor((288-info.width)/2)});
}
await sharp({create:{width:1152,height:1440,channels:4,background:'#0000'}}).composite(atlas).png({palette:true,quality:96,effort:7}).toFile(out+'walk.png');
for(let name of ['adult']){
  let im=src(name), {width:w,height:h}=await im.metadata();
  let data=await im.extractChannel(3).raw().toBuffer(), x=Array(w).fill(0),y=Array(h).fill(0),none=0;
  for(let i=0;i<data.length;i++){if(!data[i])none++;if(data[i]>40){x[i%w]++;y[Math.floor(i/w)]++}}
  console.log(name,w,h,'transparent',none);
  const bands=(v,step)=>{let ranges=[];for(let i=0;i<v.length;i++)if(v[i]<step){let j=i;while(v[j+1]<step)j++;if(j>i)ranges.push([i,j]);i=j}return JSON.stringify(ranges)};
  console.log('Clear strips',bands(x,5),bands(y,5));
  let rows=name==='walk'?5:2;
  for(let r=0;r<rows;r++){
    let a=Array(w).fill(0);
    for(let j=Math.round(h*r/rows);j<Math.round(h*(r+1)/rows);j++)for(let i=0;i<w;i++)if(data[j*w+i]>100)a[i]++;
    console.log('Bounds',r,bands(a,3));
  }
  await src(name).png({palette:true,quality:96,effort:8}).toFile(out+name+'.png');
}
})().catch(e=>{console.error(e);process.exit(1)});
