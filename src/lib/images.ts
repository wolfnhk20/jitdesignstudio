// Curated photography from Unsplash - interior design / contemporary Indian luxury feel.
// Using direct CDN URLs (not AI-generated). Dimensions tuned for cinematic crops.
const u = (id: string, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export function unsplashSrcSet(src: string): string | undefined {
  if (!src.startsWith("https://images.unsplash.com/")) return undefined;
  return [480, 800, 1200, 1800, 2200]
    .map((width) => `${src.replace(/([?&])w=\d+/, `$1w=${width}`)} ${width}w`)
    .join(", ");
}

// Real project images from assets folder (all 32 images)
import image01 from "@/assets/projects/image_01.webp";
import full01 from "@/assets/projects/image_01-full.webp";
import thumb01 from "@/assets/projects/image_01-thumb.webp";
import image02 from "@/assets/projects/image_02.webp";
import full02 from "@/assets/projects/image_02-full.webp";
import thumb02 from "@/assets/projects/image_02-thumb.webp";
import image03 from "@/assets/projects/image_03.webp";
import full03 from "@/assets/projects/image_03-full.webp";
import thumb03 from "@/assets/projects/image_03-thumb.webp";
import image04 from "@/assets/projects/image_04.webp";
import full04 from "@/assets/projects/image_04-full.webp";
import thumb04 from "@/assets/projects/image_04-thumb.webp";
import image05 from "@/assets/projects/image_05.webp";
import full05 from "@/assets/projects/image_05-full.webp";
import thumb05 from "@/assets/projects/image_05-thumb.webp";
import image06 from "@/assets/projects/image_06.webp";
import full06 from "@/assets/projects/image_06-full.webp";
import thumb06 from "@/assets/projects/image_06-thumb.webp";
import image07 from "@/assets/projects/image_07.webp";
import full07 from "@/assets/projects/image_07-full.webp";
import thumb07 from "@/assets/projects/image_07-thumb.webp";
import image08 from "@/assets/projects/image_08.webp";
import full08 from "@/assets/projects/image_08-full.webp";
import thumb08 from "@/assets/projects/image_08-thumb.webp";
import image09 from "@/assets/projects/image_09.webp";
import full09 from "@/assets/projects/image_09-full.webp";
import thumb09 from "@/assets/projects/image_09-thumb.webp";
import image10 from "@/assets/projects/image_10.webp";
import full10 from "@/assets/projects/image_10-full.webp";
import thumb10 from "@/assets/projects/image_10-thumb.webp";
import image11 from "@/assets/projects/image_11.webp";
import full11 from "@/assets/projects/image_11-full.webp";
import thumb11 from "@/assets/projects/image_11-thumb.webp";
import image12 from "@/assets/projects/image_12.webp";
import full12 from "@/assets/projects/image_12-full.webp";
import thumb12 from "@/assets/projects/image_12-thumb.webp";
import image13 from "@/assets/projects/image_13.webp";
import full13 from "@/assets/projects/image_13-full.webp";
import thumb13 from "@/assets/projects/image_13-thumb.webp";
import image14 from "@/assets/projects/image_14.webp";
import full14 from "@/assets/projects/image_14-full.webp";
import thumb14 from "@/assets/projects/image_14-thumb.webp";
import image15 from "@/assets/projects/image_15.webp";
import full15 from "@/assets/projects/image_15-full.webp";
import thumb15 from "@/assets/projects/image_15-thumb.webp";
import image16 from "@/assets/projects/image_16.webp";
import full16 from "@/assets/projects/image_16-full.webp";
import thumb16 from "@/assets/projects/image_16-thumb.webp";
import image17 from "@/assets/projects/image_17.webp";
import full17 from "@/assets/projects/image_17-full.webp";
import thumb17 from "@/assets/projects/image_17-thumb.webp";
import image18 from "@/assets/projects/image_18.webp";
import full18 from "@/assets/projects/image_18-full.webp";
import thumb18 from "@/assets/projects/image_18-thumb.webp";
import image19 from "@/assets/projects/image_19.webp";
import full19 from "@/assets/projects/image_19-full.webp";
import thumb19 from "@/assets/projects/image_19-thumb.webp";
import image20 from "@/assets/projects/image_20.webp";
import full20 from "@/assets/projects/image_20-full.webp";
import thumb20 from "@/assets/projects/image_20-thumb.webp";
import image21 from "@/assets/projects/image_21.webp";
import full21 from "@/assets/projects/image_21-full.webp";
import thumb21 from "@/assets/projects/image_21-thumb.webp";
import image22 from "@/assets/projects/image_22.webp";
import full22 from "@/assets/projects/image_22-full.webp";
import thumb22 from "@/assets/projects/image_22-thumb.webp";
import image23 from "@/assets/projects/image_23.webp";
import full23 from "@/assets/projects/image_23-full.webp";
import thumb23 from "@/assets/projects/image_23-thumb.webp";
import image24 from "@/assets/projects/image_24.webp";
import full24 from "@/assets/projects/image_24-full.webp";
import thumb24 from "@/assets/projects/image_24-thumb.webp";
import image25 from "@/assets/projects/image_25.webp";
import full25 from "@/assets/projects/image_25-full.webp";
import thumb25 from "@/assets/projects/image_25-thumb.webp";
import image26 from "@/assets/projects/image_26.webp";
import full26 from "@/assets/projects/image_26-full.webp";
import thumb26 from "@/assets/projects/image_26-thumb.webp";
import image27 from "@/assets/projects/image_27.webp";
import full27 from "@/assets/projects/image_27-full.webp";
import thumb27 from "@/assets/projects/image_27-thumb.webp";
import image28 from "@/assets/projects/image_28.webp";
import full28 from "@/assets/projects/image_28-full.webp";
import thumb28 from "@/assets/projects/image_28-thumb.webp";
import image29 from "@/assets/projects/image_29.webp";
import full29 from "@/assets/projects/image_29-full.webp";
import thumb29 from "@/assets/projects/image_29-thumb.webp";
import image30 from "@/assets/projects/image_30.webp";
import full30 from "@/assets/projects/image_30-full.webp";
import thumb30 from "@/assets/projects/image_30-thumb.webp";
import image31 from "@/assets/projects/image_31.webp";
import full31 from "@/assets/projects/image_31-full.webp";
import thumb31 from "@/assets/projects/image_31-thumb.webp";
import image32 from "@/assets/projects/image_32.webp";
import full32 from "@/assets/projects/image_32-full.webp";
import thumb32 from "@/assets/projects/image_32-thumb.webp";

export const FULL = {
  image01: full01,
  image02: full02,
  image03: full03,
  image04: full04,
  image05: full05,
  image06: full06,
  image07: full07,
  image08: full08,
  image09: full09,
  image10: full10,
  image11: full11,
  image12: full12,
  image13: full13,
  image14: full14,
  image15: full15,
  image16: full16,
  image17: full17,
  image18: full18,
  image19: full19,
  image20: full20,
  image21: full21,
  image22: full22,
  image23: full23,
  image24: full24,
  image25: full25,
  image26: full26,
  image27: full27,
  image28: full28,
  image29: full29,
  image30: full30,
  image31: full31,
  image32: full32,
};

const THUMBNAILS: Record<string, string> = {
  [full01]: thumb01,
  [full02]: thumb02,
  [full03]: thumb03,
  [full04]: thumb04,
  [full05]: thumb05,
  [full06]: thumb06,
  [full07]: thumb07,
  [full08]: thumb08,
  [full09]: thumb09,
  [full10]: thumb10,
  [full11]: thumb11,
  [full12]: thumb12,
  [full13]: thumb13,
  [full14]: thumb14,
  [full15]: thumb15,
  [full16]: thumb16,
  [full17]: thumb17,
  [full18]: thumb18,
  [full19]: thumb19,
  [full20]: thumb20,
  [full21]: thumb21,
  [full22]: thumb22,
  [full23]: thumb23,
  [full24]: thumb24,
  [full25]: thumb25,
  [full26]: thumb26,
  [full27]: thumb27,
  [full28]: thumb28,
  [full29]: thumb29,
  [full30]: thumb30,
  [full31]: thumb31,
  [full32]: thumb32,
};

export function thumbnailForImage(src: string): string {
  return THUMBNAILS[src] ?? src;
}

export const IMG = {
  hero:        u("photo-1618219944342-824e40a13285", 2200), // Keep Unsplash for atmospheric hero
  living:      u("photo-1616486338812-3dadae4b4ace"),
  bedroom:     image14, // REAL PROJECT IMAGE - Hall (homepage)
  dining:      u("photo-1567016432779-094069958ea5"), // Unsplash (studio page + services)
  kitchen:     image26, // REAL PROJECT IMAGE - Salon (homepage)
  nook:        u("photo-1493663284031-b7e3aefcae8e"),
  foyer:       image01, // REAL PROJECT IMAGE - Hall (homepage - convert HEIC â†’ JPG first)
  bath:        image20, // REAL PROJECT IMAGE - Salon (homepage)
  workspace:   u("photo-1497366216548-37526070297c"),
  detail1:     u("photo-1513694203232-719a280e022f"),
  detail2:     u("photo-1600210492486-724fe5c67fb0"),
  detail3:     u("photo-1615874959474-d609969a20ed"),
  // Services page - keep Unsplash
  servDining:  u("photo-1567016432779-094069958ea5"),
  servKitchen: u("photo-1556910103-1c02745aae4d"),
  servBedroom: u("photo-1616594039964-ae9021a400a0"),
  servBath:    u("photo-1552321554-5fefe8c9ef14"),
  // All 32 real project images
  image01,
  image02,
  image03,
  image04,
  image05,
  image06,
  image07,
  image08,
  image09,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
  image16,
  image17,
  image18,
  image19,
  image20,
  image21,
  image22,
  image23,
  image24,
  image25,
  image26,
  image27,
  image28,
  image29,
  image30,
  image31,
  image32,
};
