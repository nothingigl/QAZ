import { describe, expect, it } from "vitest";
import { fallbackSettings } from "@/lib/content";
import { gallerySchema, imageSchema, menuItemSchema, reviewSchema, settingsSchema } from "@/lib/schemas";

describe("CMS safety",()=>{
  it("normalizes WhatsApp and rejects incomplete or malformed numbers",()=>{
    expect(settingsSchema.parse({...fallbackSettings,whatsapp:"+7 (701) 123-45-67"}).whatsapp).toBe("77011234567");
    for(const whatsapp of ["123","+00000000000","7701abc234567","https://wa.me/123"])
      expect(settingsSchema.safeParse({...fallbackSettings,whatsapp}).success).toBe(false);
  });
  it("does not invent a price or rating",()=>{
    const item=menuItemSchema.parse({name:fallbackSettings.slogan,description:fallbackSettings.slogan,price:"",category:"coffee",image_path:null,is_featured:true,is_published:false,sort_order:0});
    expect(item.price).toBeNull();
    const review=reviewSchema.parse({author:"Source author",text:fallbackSettings.slogan,source:"2GIS",source_url:"https://example.com/review",reviewed_on:"",rating:"",is_published:false,sort_order:0});
    expect(review.rating).toBeNull();expect(review.reviewed_on).toBeNull();
  });
  it("requires original review attribution and Russian gallery alt text",()=>{
    expect(reviewSchema.safeParse({author:"",text:fallbackSettings.slogan,source:"",source_url:"javascript:alert(1)",reviewed_on:"",rating:"",is_published:true,sort_order:0}).success).toBe(false);
    expect(gallerySchema.safeParse({alt:{ru:"",kk:"",en:"",tr:""},caption:fallbackSettings.slogan,image_path:null,is_published:false,sort_order:0}).success).toBe(false);
  });
  it("rejects unsafe file extensions, MIME types and oversized uploads",()=>{
    expect(imageSchema.safeParse(new File(["x"],"image.svg",{type:"image/svg+xml"})).success).toBe(false);
    expect(imageSchema.safeParse(new File(["x"],"image.exe",{type:"image/png"})).success).toBe(false);
    expect(imageSchema.safeParse(new File([new Uint8Array(4000001)],"image.png",{type:"image/png"})).success).toBe(false);
  });
  it("rejects invalid coordinates and block order",()=>{
    expect(settingsSchema.safeParse({...fallbackSettings,latitude:91}).success).toBe(false);
    expect(settingsSchema.safeParse({...fallbackSettings,blocks:{...fallbackSettings.blocks,gallery:{...fallbackSettings.blocks.gallery,order:-1}}}).success).toBe(false);
  });
});
