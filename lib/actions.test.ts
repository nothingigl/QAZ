import { beforeEach,describe,expect,it,vi } from "vitest";
vi.mock("@/lib/supabase/auth",()=>({requireAdmin:vi.fn(()=>Promise.reject(new Error("Access denied")))}));
vi.mock("next/cache",()=>({revalidatePath:vi.fn()}));
import { requireAdmin } from "@/lib/supabase/auth";
import { deleteGalleryAction,deleteMenuItemAction,deleteReviewAction,reorderAction,saveGalleryAction,saveMenuItemAction,saveReviewAction,saveSettingsAction } from "@/lib/actions";

describe("all CMS mutations require server authorization",()=>{
  beforeEach(()=>vi.clearAllMocks());
  it("rejects every save before reading or writing content",async()=>{
    for(const action of [saveSettingsAction,saveMenuItemAction,saveGalleryAction,saveReviewAction]){
      expect(await action({ok:false,message:""},new FormData())).toEqual({ok:false,message:"Access denied"});
    }
    expect(requireAdmin).toHaveBeenCalledTimes(4);
  });
  it("rejects deletes and ordering without administrator privileges",async()=>{
    for(const action of [deleteMenuItemAction,deleteGalleryAction,deleteReviewAction,reorderAction])
      await expect(action(new FormData())).rejects.toThrow("Access denied");
    expect(requireAdmin).toHaveBeenCalledTimes(4);
  });
});
