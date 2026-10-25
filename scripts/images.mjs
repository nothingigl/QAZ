import sharp from 'sharp';
import {readdir,stat} from 'node:fs/promises';
import {join} from 'node:path';

const directory='public/images';
const modified=async(path)=>{try{return (await stat(path)).mtimeMs;}catch{return 0;}};
for(const name of await readdir(directory)){
  if(!name.endsWith('.webp')||/-(?:\d+|strip)\.webp$/.test(name))continue;
  const source=join(directory,name),date=await modified(source);
  const strip=source.replace(/\.webp$/,'-strip.webp');
  if(await modified(strip)<date)await sharp(source).resize(640,160,{fit:'cover'}).webp({quality:75}).toFile(strip);
  for(const width of [480,960]){
    const target=source.replace(/\.webp$/,`-${width}.webp`);
    if(await modified(target)>=date)continue;
    await sharp(source).resize({width,withoutEnlargement:true}).webp({quality:80}).toFile(target);
  }
}
const logo=join(directory,'brand-96.webp');
if(await modified(logo)<await modified('public/logo.jpg'))await sharp('public/logo.jpg').resize(96,96).webp({quality:88}).toFile(logo);
