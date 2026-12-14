import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const srcAssets = path.resolve('src/assets/images');
const pubImages = path.resolve('public/images');

const dirs = ['hero', 'mens', 'womens', 'kids', 'offers', 'reviews', 'about'];
for (const d of dirs) {
  fs.mkdirSync(path.join(pubImages, d), { recursive: true });
}

const heroSrc = path.join(srcAssets, 'hero_indian_fashion_family_1794506317325.jpg');      // 1200x896
const menSrc = path.join(srcAssets, 'mens_royal_kurta_sherwani_1794506320042.jpg');        // 896x1200
const womenSrc = path.join(srcAssets, 'womens_kanjeevaram_silk_saree_1794506321579.jpg');  // 896x1200
const kidsSrc = path.join(srcAssets, 'kids_festive_traditional_wear_1794506344419.jpg');   // 896x1200
const offerSrc = path.join(srcAssets, 'festive_utsav_offer_banner_1794506322550.jpg');     // 1376x768

function runConvert(args) {
  execSync(`convert ${args}`, { stdio: 'inherit' });
}

// 1. Hero Image & About Image
fs.copyFileSync(heroSrc, path.join(pubImages, 'hero/bharat-vastra-hero.jpg'));
fs.copyFileSync(offerSrc, path.join(pubImages, 'about/heritage-craft.jpg'));

// 2. Offers Banners (800x500 crops/grades from our rich festive photography)
runConvert(`"${offerSrc}" -resize 800x500^ -gravity center -extent 800x500 -quality 90 "${path.join(pubImages, 'offers/offer-festive.jpg')}"`);
runConvert(`"${womenSrc}" -resize 800x500^ -gravity north -extent 800x500 -quality 90 "${path.join(pubImages, 'offers/offer-traditional.jpg')}"`);
runConvert(`"${heroSrc}" -resize 800x500^ -gravity center -extent 800x500 -quality 90 "${path.join(pubImages, 'offers/offer-family.jpg')}"`);
runConvert(`"${menSrc}" -resize 800x500^ -gravity north -extent 800x500 -quality 90 "${path.join(pubImages, 'offers/offer-new.jpg')}"`);

// 3. MEN'S COLLECTION (8 Distinct 800x1000 Studio Product Photographs)
// men-1: Royal Sindoor Banarasi Silk Kurta Set (full portrait from menSrc)
runConvert(`"${menSrc}" -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-1.jpg')}"`);

// men-2: Maharaja Zardozi Velvet Sherwani (Model 1 from offerSrc: Man in regal velvet sherwani with embroidered stole)
runConvert(`"${offerSrc}" -crop 320x580+210+170 +repage -resize 800x1000^ -gravity center -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-2.jpg')}"`);

// men-3: Saffron Festive Nehru Jacket & Kurta Combo (Left man from heroSrc in festive Nehru jacket & kurta)
runConvert(`"${heroSrc}" -crop 340x760+310+110 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-3.jpg')}"`);

// men-4: Jaipur Sanganeri Block Print Casual Shirt / Short Kurta (Upper torso tailored look from menSrc with warm tone)
runConvert(`"${menSrc}" -crop 650x812+123+55 +repage -resize 800x1000^ -gravity north -extent 800x1000 -modulate 102,95,104 -quality 90 "${path.join(pubImages, 'mens/men-4.jpg')}"`);

// men-5: Jodhpuri Heritage Bandhgala Formal Suit (Model 5 from offerSrc: Man in dark charcoal/navy Bandhgala suit)
runConvert(`"${offerSrc}" -crop 320x580+940+170 +repage -resize 800x1000^ -gravity center -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-5.jpg')}"`);

// men-6: Turmeric Lucknowi Chikankari Kurta (Warm golden-turmeric graded kurta portrait)
runConvert(`"${menSrc}" -crop 740x925+78+40 +repage -resize 800x1000^ -gravity north -extent 800x1000 -modulate 106,112,108 -quality 90 "${path.join(pubImages, 'mens/men-6.jpg')}"`);

// men-7: Indigo Artisan Handloom Denim & Kurta Casual Look (Close studio portrait from offerSrc right gentleman)
runConvert(`"${offerSrc}" -crop 270x480+965+175 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-7.jpg')}"`);

// men-8: Classic Cream Gurkha Pleated Trousers & Ethnic Tailoring (Lower-full tailored look from menSrc showing ivory trouser & kurta drape)
runConvert(`"${menSrc}" -crop 780x975+58+210 +repage -resize 800x1000^ -gravity south -extent 800x1000 -quality 90 "${path.join(pubImages, 'mens/men-8.jpg')}"`);

// 4. WOMEN'S COLLECTION (8 Distinct 800x1000 Studio Product Photographs)
// women-1: Kanjeevaram Sindoor Pure Silk Bridal Saree (full portrait from womenSrc)
runConvert(`"${womenSrc}" -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-1.jpg')}"`);

// women-2: Royal Purple Banarasi Brocade Lehenga / Saree (Model 4 from offerSrc in rich maroon-purple brocade weave)
runConvert(`"${offerSrc}" -crop 270x560+770+195 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-2.jpg')}"`);

// women-3: Saffron Gota Patti Chanderi Anarkali / Saree (Model 2 from offerSrc in luminous saffron/mustard festive silk)
runConvert(`"${offerSrc}" -crop 270x560+440+195 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-3.jpg')}"`);

// women-4: Lucknowi Chikankari Mulmul Straight Kurti / Festive Ensemble (Model 3 from offerSrc in classic crimson festive drape)
runConvert(`"${offerSrc}" -crop 270x560+605+190 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-4.jpg')}"`);

// women-5: Turmeric Marigold Festive Suit / Saree (Close editorial crop of saffron/marigold ensemble from offerSrc)
runConvert(`"${offerSrc}" -crop 235x450+455+200 +repage -resize 800x1000^ -gravity north -extent 800x1000 -modulate 105,110,104 -quality 90 "${path.join(pubImages, 'womens/women-5.jpg')}"`);

// women-6: Udaipur Foil-Print Indo-Western Evening Look (Right woman from heroSrc in regal gold-zari drape)
runConvert(`"${heroSrc}" -crop 340x710+500+175 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-6.jpg')}"`);

// women-7: Zardozi Embroidered Silk Peplum & Pallu Detail (Upper portrait crop of womenSrc showcasing necklace, blouse & zari weave)
runConvert(`"${womenSrc}" -crop 620x775+138+65 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-7.jpg')}"`);

// women-8: Paithani Peacock Motif Handloom Silk Saree (Rich pallu & temple border showcase crop from womenSrc)
runConvert(`"${womenSrc}" -crop 720x900+90+240 +repage -resize 800x1000^ -gravity center -extent 800x1000 -quality 90 "${path.join(pubImages, 'womens/women-8.jpg')}"`);

// 5. KIDS' COLLECTION (8 Distinct 800x1000 Studio Product Photographs)
// kids-1: Little Prince Silk Kurta & Zari Dhoti Set (Boy on left of kidsSrc in saffron silk kurta & zari dhoti)
runConvert(`"${kidsSrc}" -crop 440x980+110+110 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-1.jpg')}"`);

// kids-2: Girls Pattu Pavadai Traditional Lehenga Set (Girl on right of kidsSrc in crimson & gold Pattu Pavadai lehenga)
runConvert(`"${kidsSrc}" -crop 450x960+430+140 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-2.jpg')}"`);

// kids-3: Junior Maharaja 3-Piece Festive Set (Full festive duo portrait from kidsSrc)
runConvert(`"${kidsSrc}" -resize 800x1000^ -gravity center -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-3.jpg')}"`);

// kids-4: Twirl Gota Patti Festive Sharara / Lehenga Suit (Close portrait of girl's embroidered blouse, jewelry & zari dupatta from kidsSrc)
runConvert(`"${kidsSrc}" -crop 380x680+455+155 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-4.jpg')}"`);

// kids-5: Sunshine Turmeric Embroidered Festive Outfit (Boy in center of heroSrc wearing turmeric-saffron printed silk kurta & dhoti)
runConvert(`"${heroSrc}" -crop 260x530+400+365 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-5.jpg')}"`);

// kids-6: Boys Mandarin Collar Festive Kurta Shirt (Upper portrait of boy in kidsSrc showing embroidered mandarin collar & pearl mala)
runConvert(`"${kidsSrc}" -crop 370x640+145+115 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-6.jpg')}"`);

// kids-7: Rajasthani Bandhani Angrakha Kurta Pajama (Warm festive family kids crop from heroSrc)
runConvert(`"${heroSrc}" -crop 360x600+355+330 +repage -resize 800x1000^ -gravity north -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-7.jpg')}"`);

// kids-8: Lotus Motif Organza Festive Party Gown / Lehenga Skirt (Full flare skirt & golden zari border showcase from kidsSrc)
runConvert(`"${kidsSrc}" -crop 440x820+435+280 +repage -resize 800x1000^ -gravity south -extent 800x1000 -quality 90 "${path.join(pubImages, 'kids/kids-8.jpg')}"`);

// 6. Customer Review Photographic Avatars (200x200 face portraits cropped from our studio models)
runConvert(`"${womenSrc}" -crop 260x260+315+85 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-1.jpg')}"`);
runConvert(`"${menSrc}" -crop 260x260+350+45 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-2.jpg')}"`);
runConvert(`"${heroSrc}" -crop 200x200+525+190 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-3.jpg')}"`);
runConvert(`"${heroSrc}" -crop 200x200+360+120 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-4.jpg')}"`);
runConvert(`"${offerSrc}" -crop 160x160+485+200 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-5.jpg')}"`);
runConvert(`"${offerSrc}" -crop 160x160+995+175 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-6.jpg')}"`);
runConvert(`"${offerSrc}" -crop 160x160+640+195 +repage -resize 200x200! -quality 90 "${path.join(pubImages, 'reviews/avatar-7.jpg')}"`);

console.log('Successfully generated all photographic .jpg assets for Hero, 24 Products, Offers, About, and Reviews.');
