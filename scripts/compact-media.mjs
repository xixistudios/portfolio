// Run after replacing media. These are display copies; keep the originals for the player and lightbox.
import fs from 'node:fs/promises';
import sharp from 'sharp';
import {execFileSync} from 'node:child_process';
const root='public/media';
const out=root+'/compact';
await fs.mkdir(out,{recursive:true});
async function variant(source,name,width,quality=48) {
  await sharp(root+'/'+source).resize({width,withoutEnlargement:true}).avif({quality,effort:5}).toFile(out+'/'+name+'.avif');
}
for(const name of ['name','rapid','pastel']){
  for(const width of [240,360,540])await variant('posters/rashi-'+name+'.jpg','rashi-'+name+'-'+width,width);
}
for(let i=1;i<=6;i++)await variant('original/story-'+i+'.jpg','story-'+i,405,52);
for(let i=1;i<=9;i++)await variant('original/cover-'+i+'.jpg','cover-'+i,270,44);
await sharp(root+'/posters/fck3.webp').resize(420).webp({quality:74}).toFile(out+'/studio.webp');
await sharp('public/logo.png').resize(176).webp({lossless:true}).toFile(out+'/logo.webp');
for(const file of await fs.readdir(root+'/images')){
  if(!file.endsWith('.jpg'))continue;
  const id=file.slice(0,-4);
  const m=await sharp(root+'/images/'+file).metadata();
  if(m.width>=480)await variant('images/'+file,id+'-400',400,47);
}
for(let i=1;i<=9;i++){
  const film=i===1?'videos/rashi.mp4':i===4?'videos/paddle-play.mp4':'original/reel-'+i+'.mp4';
  execFileSync('ffmpeg',['-loglevel','error','-y','-i',root+'/'+film,'-t','5','-an','-vf','scale=324:576,fps=24','-c:v','libx264','-preset','slow','-threads','3','-crf','26','-maxrate','300k','-bufsize','420k','-pix_fmt','yuv420p','-movflags','+faststart',out+'/preview-'+i+'.mp4']);
}

// Player controls never need to download the full poster for every reel.
for(const folder of ['original','posters']) {
  for(const file of await fs.readdir(root+'/'+folder)){
    if(folder==='original' ? !/^cover-\d+.jpg$/.test(file) : !/^(rashi-.*\.jpg|.*\.webp)$/.test(file)) continue;
    const name=file.split('.')[0];
    const source=sharp(root+'/'+folder+'/'+file);
    await source.clone().resize(96,144).webp({quality:65}).toFile(out+'/'+name+'-mini.webp');
    if(folder==='posters'){
      await source.resize({width:480,withoutEnlargement:true}).webp({quality:76}).toFile(out+'/'+name+'-player.webp');
    }
  }
}
for(const file of await fs.readdir(root+'/images')){
  if(!file.endsWith('.jpg'))continue;
  const m=await sharp(root+'/images/'+file).metadata();
  if(m.width>=640)await variant('images/'+file,file.slice(0,-4)+'-640',640,48);
}
