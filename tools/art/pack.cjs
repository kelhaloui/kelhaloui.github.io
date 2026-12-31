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
for(let name of ['walk','adult']){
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
