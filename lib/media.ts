import sharp from "sharp";

/** Decode completely, reject oversized input and strip metadata before Storage. */
export async function optimizeUpload(file: File): Promise<Buffer> {
  const bytes=Buffer.from(await file.arrayBuffer());
  const result=await sharp(bytes,{limitInputPixels:32_000_000,failOn:"warning"})
    .rotate()
    .resize({width:2400,height:2400,fit:"inside",withoutEnlargement:true})
    .webp({quality:84,effort:4})
    .toBuffer();
  if(result.length>4_000_000)throw new Error("Изображение слишком велико после обработки.");
  return result;
}
