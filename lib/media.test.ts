import { describe,expect,it } from "vitest";
import sharp from "sharp";
import { optimizeUpload } from "@/lib/media";

describe("safe media processing",()=>{
  it("rejects a truncated file despite a valid-looking PNG signature",async()=>{
    const file=new File([new Uint8Array([137,80,78,71,13,10,26,10])],"broken.png",{type:"image/png"});
    await expect(optimizeUpload(file)).rejects.toThrow();
  });
  it("decodes and resizes real raster data to WebP",async()=>{
    const input=await sharp({create:{width:2600,height:10,channels:3,background:"#a78650"}}).png().toBuffer();
    const output=await optimizeUpload(new File([new Uint8Array(input)],"test.png",{type:"image/png"}));
    const metadata=await sharp(output).metadata();expect(metadata.format).toBe("webp");expect(metadata.width).toBe(2400);
  });
});
