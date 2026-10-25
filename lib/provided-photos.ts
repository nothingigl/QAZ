import type { GalleryItem, LocalizedText } from "@/types/database";

const text=(ru:string):LocalizedText=>({ru,kk:"",en:"",tr:""});

/** Original photographs supplied by the owner on 2026-10-25. */
export const providedPhotos={
  hero:{path:"/images/coffee-and-books.webp",alt:text("Чашка кофе с латте-артом рядом с книгами в QAZBEK’S COFFEE"),source:"IMG_9217.HEIC"},
  founder:{path:"/images/at-the-counter.webp",alt:text("Қазыбек за кофейной стойкой QAZBEK’S COFFEE"),source:"IMG_6840.JPG"},
  training:{path:"/images/espresso-machine.webp",alt:text("Эспрессо-машина и чашки на рабочем месте бариста"),source:"IMG_6848.JPG"},
  culture:{path:"/images/latte-art.webp",alt:text("Латте-арт в чашке кофе на деревянном столе"),source:"IMG_9214.HEIC"},
} as const;

const gallery=[
  ["entrance-day","Вход в QAZBEK’S COFFEE днём","IMG_8765.HEIC"],
  ["coffee-served","Чашка кофе с латте-артом в руке у стойки","IMG_9226.HEIC"],
  ["collection-shelf","Коллекция фигурок на деревянной полке кофейни","IMG_8930.HEIC"],
  ["bar-atmosphere","Кофейная стойка и тёплый свет в интерьере","IMG_6841.JPG"],
  ["counter-details","Посуда и детали на полках за кофейной стойкой","IMG_8926.HEIC"],
  ["entrance-evening","Фирменная надпись на стеклянной двери кофейни","IMG_6842.JPG"],
] as const;

export const providedGallery:GalleryItem[]=gallery.map(([slug,alt],index)=>({
  id:`87650000-2026-4025-8000-${String(index+1).padStart(12,"0")}`,
  image_path:`/images/${slug}.webp`,alt:text(alt),caption:text(""),
  is_published:true,sort_order:index,created_at:"2026-10-25T00:00:00.000Z",
}));
