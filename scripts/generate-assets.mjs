import fs from 'fs';
import path from 'path';

const publicDir = path.resolve('public/images');
const dirs = ['hero', 'mens', 'womens', 'kids', 'offers', 'reviews', 'about'];

for (const dir of dirs) {
  fs.mkdirSync(path.join(publicDir, dir), { recursive: true });
}

// Helper to create luxury Indian fashion editorial SVG cards
function createProductSvg({
  title,
  subtitle,
  category,
  primaryColor,
  secondaryColor,
  accentColor,
  bgTone,
  garmentType,
  patternType
}) {
  // Decorative Mandala / Jaali pattern definitions
  const patternDef = patternType === 'zari'
    ? `<pattern id="motif" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M30 5 L55 30 L30 55 L5 30 Z" fill="none" stroke="${accentColor}" stroke-width="0.8" stroke-opacity="0.22"/>
        <circle cx="30" cy="30" r="6" fill="none" stroke="${accentColor}" stroke-width="0.8" stroke-opacity="0.25"/>
        <circle cx="30" cy="30" r="2" fill="${accentColor}" fill-opacity="0.25"/>
      </pattern>`
    : `<pattern id="motif" width="50" height="50" patternUnits="userSpaceOnUse">
        <circle cx="25" cy="25" r="18" fill="none" stroke="${accentColor}" stroke-width="0.7" stroke-opacity="0.18"/>
        <path d="M25 7 C32 18, 32 32, 25 43 C18 32, 18 18, 25 7 Z" fill="none" stroke="${accentColor}" stroke-width="0.7" stroke-opacity="0.2"/>
        <path d="M7 25 C18 32, 32 32, 43 25 C32 18, 18 18, 7 25 Z" fill="none" stroke="${accentColor}" stroke-width="0.7" stroke-opacity="0.2"/>
      </pattern>`;

  // Garment silhouette artwork based on garmentType
  let silhouette = '';
  if (garmentType === 'kurta' || garmentType === 'sherwani') {
    silhouette = `
      <!-- Royal Arch Backdrop -->
      <path d="M180 780 L180 310 C180 170 400 110 400 110 C400 110 620 170 620 310 L620 780 Z" fill="#FFFDF9" fill-opacity="0.7" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.45"/>
      <!-- Mannequin Neck/Stand -->
      <rect x="382" y="165" width="36" height="45" rx="8" fill="#D6C2A8" />
      <!-- Kurta / Sherwani Silhouette -->
      <path d="M335 200 L465 200 L545 255 L585 470 L530 485 L505 330 L495 330 L515 730 L285 730 L305 330 L295 330 L270 485 L215 470 L255 255 Z" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Zari Collar & Placket -->
      <path d="M355 200 Q400 225 445 200 L435 225 Q400 245 365 225 Z" fill="${accentColor}"/>
      <rect x="391" y="225" width="18" height="240" rx="4" fill="${accentColor}" fill-opacity="0.9"/>
      <circle cx="400" cy="260" r="4" fill="#FFF4DF"/>
      <circle cx="400" cy="300" r="4" fill="#FFF4DF"/>
      <circle cx="400" cy="340" r="4" fill="#FFF4DF"/>
      <circle cx="400" cy="380" r="4" fill="#FFF4DF"/>
      <circle cx="400" cy="420" r="4" fill="#FFF4DF"/>
      <!-- Pocket Square / Dupatta Stole -->
      <path d="M445 210 Q485 350 470 660 L515 645 Q525 350 475 215 Z" fill="${secondaryColor}" fill-opacity="0.92" stroke="${accentColor}" stroke-width="2"/>
      <!-- Bottom Zari Border -->
      <rect x="285" y="700" width="230" height="30" fill="${accentColor}" fill-opacity="0.85"/>
      <line x1="285" y1="692" x2="515" y2="692" stroke="${accentColor}" stroke-width="2" stroke-dasharray="6,6"/>
    `;
  } else if (garmentType === 'shirt' || garmentType === 'trousers') {
    silhouette = `
      <path d="M180 780 L180 310 C180 170 400 110 400 110 C400 110 620 170 620 310 L620 780 Z" fill="#FFFDF9" fill-opacity="0.72" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.45"/>
      <rect x="382" y="175" width="36" height="40" rx="6" fill="#D6C2A8" />
      <!-- Tailored Shirt / Jacket Silhouette -->
      <path d="M330 205 L470 205 L555 260 L580 490 L522 500 L500 340 L490 340 L495 620 L305 620 L310 340 L300 340 L278 500 L220 490 L245 260 Z" fill="${primaryColor}" stroke="${secondaryColor}" stroke-width="2.5"/>
      <!-- Collar -->
      <polygon points="350,205 400,245 375,265 335,215" fill="${secondaryColor}"/>
      <polygon points="450,205 400,245 425,265 465,215" fill="${secondaryColor}"/>
      <!-- Placket -->
      <rect x="393" y="245" width="14" height="375" fill="${accentColor}" fill-opacity="0.75"/>
      <!-- Pocket with Motif -->
      <path d="M430 330 L475 330 L475 380 L452 395 L430 380 Z" fill="${secondaryColor}" fill-opacity="0.85" stroke="${accentColor}" stroke-width="1.5"/>
      <!-- Folded Trousers / Chino Pair Below -->
      <path d="M320 635 L480 635 L495 745 L412 745 L400 675 L388 745 L305 745 Z" fill="#292522" stroke="${accentColor}" stroke-width="2"/>
    `;
  } else if (garmentType === 'saree' || garmentType === 'lehenga') {
    silhouette = `
      <!-- Royal Arch Backdrop -->
      <path d="M170 790 L170 300 C170 155 400 95 400 95 C400 95 630 155 630 300 L630 790 Z" fill="#FFFDF9" fill-opacity="0.75" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.5"/>
      <!-- Blouse & Torso -->
      <path d="M345 210 L455 210 L485 265 L465 340 L335 340 L315 265 Z" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2.5"/>
      <!-- Necklace -->
      <path d="M368 212 Q400 248 432 212" fill="none" stroke="${accentColor}" stroke-width="5"/>
      <circle cx="400" cy="235" r="6" fill="${accentColor}"/>
      <!-- Flowing Saree / Lehenga Skirt -->
      <path d="M335 350 L465 350 L565 745 L235 745 Z" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Pleat Lines -->
      <line x1="365" y1="350" x2="310" y2="745" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.5"/>
      <line x1="390" y1="350" x2="365" y2="745" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.5"/>
      <line x1="415" y1="350" x2="425" y2="745" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.5"/>
      <line x1="440" y1="350" x2="485" y2="745" stroke="${accentColor}" stroke-width="1.5" stroke-opacity="0.5"/>
      <!-- Ornate Pallu Drape -->
      <path d="M335 340 L455 210 L535 285 L585 600 L495 630 L435 350 Z" fill="${secondaryColor}" fill-opacity="0.9" stroke="${accentColor}" stroke-width="2.5"/>
      <!-- Heavy Zari Hem Border -->
      <path d="M242 690 L558 690 L565 745 L235 745 Z" fill="${accentColor}" fill-opacity="0.9"/>
      <path d="M248 670 L552 670" stroke="${accentColor}" stroke-width="3" stroke-dasharray="8,6"/>
      <!-- Zari Butti Motifs -->
      <circle cx="340" cy="520" r="8" fill="${accentColor}" fill-opacity="0.8"/>
      <circle cx="400" cy="480" r="8" fill="${accentColor}" fill-opacity="0.8"/>
      <circle cx="450" cy="560" r="8" fill="${accentColor}" fill-opacity="0.8"/>
      <circle cx="360" cy="610" r="8" fill="${accentColor}" fill-opacity="0.8"/>
      <circle cx="430" cy="630" r="8" fill="${accentColor}" fill-opacity="0.8"/>
    `;
  } else if (garmentType === 'kurti' || garmentType === 'salwar') {
    silhouette = `
      <path d="M175 785 L175 305 C175 160 400 100 400 100 C400 100 625 160 625 305 L625 785 Z" fill="#FFFDF9" fill-opacity="0.75" stroke="${accentColor}" stroke-width="2" stroke-opacity="0.5"/>
      <!-- Anarkali / Kurti Silhouette -->
      <path d="M345 205 L455 205 L520 265 L545 430 L500 440 L475 310 L535 660 L265 660 L325 310 L300 440 L255 430 L280 265 Z" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Embroidered Yoke -->
      <path d="M360 205 L440 205 L450 315 L400 340 L350 315 Z" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <!-- Dupatta Drape -->
      <path d="M325 220 Q400 290 485 220 L515 540 L475 555 L455 280 Q400 320 345 280 L315 550 L280 535 Z" fill="${accentColor}" fill-opacity="0.75"/>
      <!-- Palazzo / Salwar Bottom -->
      <path d="M320 660 L480 660 L490 750 L415 750 L400 685 L385 750 L310 750 Z" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <!-- Border -->
      <rect x="267" y="630" width="266" height="30" fill="${accentColor}" fill-opacity="0.9"/>
    `;
  } else {
    // Kids Festive Outfit
    silhouette = `
      <path d="M190 770 L190 320 C190 180 400 120 400 120 C400 120 610 180 610 320 L610 770 Z" fill="#FFFDF9" fill-opacity="0.8" stroke="${accentColor}" stroke-width="2.5" stroke-opacity="0.55"/>
      <!-- Kids Festive Top / Frock / Kurta -->
      <path d="M340 240 L460 240 L520 295 L535 420 L485 430 L470 335 L525 650 L275 650 L330 335 L315 430 L265 420 L280 295 Z" fill="${primaryColor}" stroke="${accentColor}" stroke-width="3"/>
      <!-- Festive Jacket / Waistcoat Overlay -->
      <path d="M345 240 L392 240 L392 455 L320 455 L335 320 Z" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <path d="M408 240 L455 240 L465 320 L480 455 L408 455 Z" fill="${secondaryColor}" stroke="${accentColor}" stroke-width="2"/>
      <!-- Festive Tassels & Embroidery -->
      <circle cx="400" cy="510" r="12" fill="${accentColor}"/>
      <circle cx="350" cy="545" r="9" fill="${accentColor}"/>
      <circle cx="450" cy="545" r="9" fill="${accentColor}"/>
      <!-- Zari Hem -->
      <rect x="276" y="615" width="248" height="35" fill="${accentColor}" fill-opacity="0.9"/>
      <path d="M330 650 L470 650 L480 730 L410 730 L400 675 L390 730 L320 730 Z" fill="#FFF4DF" stroke="${accentColor}" stroke-width="2"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgTone}" />
        <stop offset="100%" stop-color="#F7E4C3" />
      </linearGradient>
      ${patternDef}
    </defs>
    <!-- Background Canvas -->
    <rect width="800" height="1000" fill="url(#bgGrad)" />
    <rect width="800" height="1000" fill="url(#motif)" />
    
    <!-- Outer Heritage Frame -->
    <rect x="28" y="28" width="744" height="944" rx="16" fill="none" stroke="${primaryColor}" stroke-width="2" stroke-opacity="0.3" />
    <rect x="40" y="40" width="720" height="920" rx="12" fill="none" stroke="${accentColor}" stroke-width="1.2" stroke-opacity="0.45" />

    <!-- Top Brand Seal -->
    <text x="400" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="600" letter-spacing="4" fill="${primaryColor}" opacity="0.85">BHARAT VASTRA · ${category.toUpperCase()}</text>

    <!-- Garment Illustration -->
    ${silhouette}

    <!-- Bottom Caption Card inside Lookbook Frame -->
    <rect x="90" y="810" width="620" height="115" rx="12" fill="#FFFDF9" fill-opacity="0.94" stroke="${accentColor}" stroke-width="1.5" />
    <text x="400" y="858" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="700" fill="#292522">${title}</text>
    <text x="400" y="895" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="500" fill="${primaryColor}" letter-spacing="1.5">${subtitle}</text>
  </svg>`;
}

// 1. Hero Image
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1100" width="1000" height="1100">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF4DF"/>
      <stop offset="50%" stop-color="#FDE8C4"/>
      <stop offset="100%" stop-color="#F7D59C"/>
    </linearGradient>
    <pattern id="heroJaali" width="70" height="70" patternUnits="userSpaceOnUse">
      <path d="M35 5 L65 35 L35 65 L5 35 Z" fill="none" stroke="#B32632" stroke-width="0.9" stroke-opacity="0.14"/>
      <circle cx="35" cy="35" r="10" fill="none" stroke="#E68A23" stroke-width="0.9" stroke-opacity="0.2"/>
    </pattern>
  </defs>
  <rect width="1000" height="1100" rx="28" fill="url(#heroBg)"/>
  <rect width="1000" height="1100" rx="28" fill="url(#heroJaali)"/>
  
  <!-- Grand Palace Jharokha Arch -->
  <path d="M110 1020 L110 350 C110 160 500 65 500 65 C500 65 890 160 890 350 L890 1020 Z" fill="#FFFBF2" stroke="#B32632" stroke-width="4"/>
  <path d="M140 1000 L140 365 C140 190 500 100 500 100 C500 100 860 190 860 365 L860 1000 Z" fill="#57345C" fill-opacity="0.06" stroke="#E68A23" stroke-width="2" stroke-dasharray="10,6"/>

  <!-- Decorative Hanging Temple Lamps (Diyas) -->
  <line x1="250" y1="145" x2="250" y2="280" stroke="#E68A23" stroke-width="3"/>
  <circle cx="250" cy="295" r="16" fill="#E7B83D" stroke="#B32632" stroke-width="2"/>
  <line x1="750" y1="145" x2="750" y2="280" stroke="#E68A23" stroke-width="3"/>
  <circle cx="750" cy="295" r="16" fill="#E7B83D" stroke="#B32632" stroke-width="2"/>

  <!-- Left Figure: Royal Men's Sherwani -->
  <g transform="translate(-40, 20)">
    <path d="M310 310 L420 310 L470 365 L490 560 L445 570 L430 410 L445 830 L285 830 L300 410 L285 570 L240 560 L260 365 Z" fill="#57345C" stroke="#E7B83D" stroke-width="3"/>
    <rect x="358" y="310" width="14" height="260" fill="#E7B83D"/>
    <path d="M405 315 Q445 450 430 740 L465 730 Q475 450 430 320 Z" fill="#E68A23" stroke="#E7B83D" stroke-width="2"/>
    <rect x="285" y="800" width="160" height="30" fill="#E7B83D"/>
  </g>

  <!-- Right/Center Figure: Bridal Banarasi Silk Saree -->
  <g transform="translate(80, 10)">
    <path d="M450 320 L555 320 L585 380 L565 450 L435 450 L415 380 Z" fill="#E68A23" stroke="#E7B83D" stroke-width="2.5"/>
    <path d="M435 455 L565 455 L655 850 L345 850 Z" fill="#B32632" stroke="#E7B83D" stroke-width="3.5"/>
    <path d="M435 450 L555 320 L635 390 L675 720 L590 745 L535 460 Z" fill="#E68A23" fill-opacity="0.92" stroke="#E7B83D" stroke-width="3"/>
    <rect x="352" y="795" width="296" height="55" fill="#E7B83D"/>
    <circle cx="480" cy="590" r="9" fill="#E7B83D"/>
    <circle cx="530" cy="650" r="9" fill="#E7B83D"/>
    <circle cx="440" cy="690" r="9" fill="#E7B83D"/>
    <circle cx="550" cy="540" r="9" fill="#E7B83D"/>
  </g>

  <!-- Foreground Kids Festive Ensemble -->
  <g transform="translate(60, 120)">
    <path d="M390 480 L470 480 L505 525 L515 620 L480 625 L470 555 L510 760 L350 760 L390 555 L380 625 L345 620 L355 525 Z" fill="#E7B83D" stroke="#B32632" stroke-width="2.5"/>
    <rect x="352" y="730" width="156" height="30" fill="#B32632"/>
  </g>

  <!-- Royal Banner Seal -->
  <rect x="170" y="895" width="660" height="95" rx="16" fill="#292522" stroke="#E7B83D" stroke-width="2"/>
  <text x="500" y="938" text-anchor="middle" font-family="Inter, sans-serif" font-size="22" font-weight="700" fill="#FFF4DF" letter-spacing="2">ROYAL HERITAGE &amp; CONTEMPORARY COUTURE</text>
  <text x="500" y="968" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="500" fill="#E7B83D" letter-spacing="3">HANDCRAFTED SILKS · FESTIVE WEAVES · MODERN TAILORING</text>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'hero/bharat-vastra-hero.svg'), heroSvg);

// 2. Generate 8 Men's Products SVGs
const mensConfigs = [
  { file: 'men-1.svg', title: 'Royal Sindoor Silk Kurta Set', subtitle: 'Handloom Banarasi Zari Weave', primaryColor: '#B32632', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'kurta', patternType: 'zari' },
  { file: 'men-2.svg', title: 'Maharaja Velvet Sherwani', subtitle: 'Regal Purple Zardozi Craft', primaryColor: '#57345C', secondaryColor: '#B32632', accentColor: '#E7B83D', bgTone: '#FDF0D5', garmentType: 'sherwani', patternType: 'zari' },
  { file: 'men-3.svg', title: 'Saffron Festive Nehru Jacket', subtitle: 'Raw Silk Bundi & Kurta Ensemble', primaryColor: '#E68A23', secondaryColor: '#B32632', accentColor: '#292522', bgTone: '#FFF4DF', garmentType: 'kurta', patternType: 'floral' },
  { file: 'men-4.svg', title: 'Jaipur Block Print Casual Shirt', subtitle: '100% Organic Mulmul Cotton', primaryColor: '#292522', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF6E5', garmentType: 'shirt', patternType: 'floral' },
  { file: 'men-5.svg', title: 'HeritageBandhgala Jodhpuri Suit', subtitle: 'Structured Charcoal Formal Tailoring', primaryColor: '#292522', secondaryColor: '#57345C', accentColor: '#E7B83D', bgTone: '#F9EBD0', garmentType: 'sherwani', patternType: 'zari' },
  { file: 'men-6.svg', title: 'Turmeric Haldi Ceremony Kurta', subtitle: 'Chikankari Threadwork Kurta', primaryColor: '#E7B83D', secondaryColor: '#B32632', accentColor: '#292522', bgTone: '#FFF4DF', garmentType: 'kurta', patternType: 'floral' },
  { file: 'men-7.svg', title: 'Indigo Artisan Denim & Linen Shirt', subtitle: 'Contemporary Smart Casual Wear', primaryColor: '#3B4254', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'shirt', patternType: 'zari' },
  { file: 'men-8.svg', title: 'Classic Cream Pleated Trousers', subtitle: 'Tailored Cotton-Linen Formal Wear', primaryColor: '#8C3B2B', secondaryColor: '#292522', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'trousers', patternType: 'zari' },
];

for (const item of mensConfigs) {
  fs.writeFileSync(
    path.join(publicDir, 'mens', item.file),
    createProductSvg({ ...item, category: "Men's Collection" })
  );
}

// 3. Generate 8 Women's Products SVGs
const womensConfigs = [
  { file: 'women-1.svg', title: 'Kanjeevaram Sindoor Bridal Saree', subtitle: 'Pure Mulberry Silk with Temple Zari', primaryColor: '#B32632', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'saree', patternType: 'zari' },
  { file: 'women-2.svg', title: 'Royal Purple Banarasi Lehenga', subtitle: 'Handwoven Brocade Choli & Dupatta', primaryColor: '#57345C', secondaryColor: '#B32632', accentColor: '#E7B83D', bgTone: '#FCEFD4', garmentType: 'lehenga', patternType: 'zari' },
  { file: 'women-3.svg', title: 'Saffron Gota Patti Anarkali Suit', subtitle: 'Chanderi Silk Flare with Organza Dupatta', primaryColor: '#E68A23', secondaryColor: '#B32632', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'salwar', patternType: 'floral' },
  { file: 'women-4.svg', title: 'Lucknowi Chikankari Straight Kurti', subtitle: 'Pastel Cream Hand-Embroidered Ethnic Wear', primaryColor: '#B32632', secondaryColor: '#57345C', accentColor: '#E7B83D', bgTone: '#FFF6E6', garmentType: 'kurti', patternType: 'floral' },
  { file: 'women-5.svg', title: 'Turmeric Marigold Festive Salwar', subtitle: 'Mirror Work Punjabi Patiala Suit', primaryColor: '#E7B83D', secondaryColor: '#B32632', accentColor: '#57345C', bgTone: '#FFF4DF', garmentType: 'salwar', patternType: 'zari' },
  { file: 'women-6.svg', title: 'Udaipur Floral Fusion Maxi Dress', subtitle: 'Contemporary Indo-Western Evening Gown', primaryColor: '#7A2332', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'lehenga', patternType: 'floral' },
  { file: 'women-7.svg', title: 'Zardozi Embroidered Silk Peplum Top', subtitle: 'Designer Festive Western-Fusion Top', primaryColor: '#292522', secondaryColor: '#B32632', accentColor: '#E7B83D', bgTone: '#FBEBD2', garmentType: 'kurti', patternType: 'zari' },
  { file: 'women-8.svg', title: 'Paithani Peacock Motif Silk Saree', subtitle: 'Maharashtrian Heritage Handloom Weave', primaryColor: '#57345C', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'saree', patternType: 'zari' },
];

for (const item of womensConfigs) {
  fs.writeFileSync(
    path.join(publicDir, 'womens', item.file),
    createProductSvg({ ...item, category: "Women's Collection" })
  );
}

// 4. Generate 8 Kids' Products SVGs
const kidsConfigs = [
  { file: 'kids-1.svg', title: 'Little Prince Silk Kurta & Dhoti', subtitle: 'Boys Festive Zari Border Outfit', primaryColor: '#B32632', secondaryColor: '#E7B83D', accentColor: '#E68A23', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'zari' },
  { file: 'kids-2.svg', title: 'Girls Pattu Pavadai Lehenga Set', subtitle: 'Traditional South Indian Silk Dress', primaryColor: '#E68A23', secondaryColor: '#B32632', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'zari' },
  { file: 'kids-3.svg', title: 'Junior Maharaja Nehru Waistcoat Set', subtitle: '3-Piece Boys Wedding Party Wear', primaryColor: '#57345C', secondaryColor: '#E7B832', accentColor: '#E7B83D', bgTone: '#FCEFD4', garmentType: 'kids', patternType: 'floral' },
  { file: 'kids-4.svg', title: 'Twirl Gota Patti Gharara Suit', subtitle: 'Girls Festive Ethnic Sharara Set', primaryColor: '#B32632', secondaryColor: '#57345C', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'floral' },
  { file: 'kids-5.svg', title: 'Sunshine Turmeric Embroidered Frock', subtitle: 'Breathable Cotton Lining Party Dress', primaryColor: '#E7B83D', secondaryColor: '#B32632', accentColor: '#292522', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'floral' },
  { file: 'kids-6.svg', title: 'Boys Kalamkari Print Mandarin Shirt', subtitle: 'Soft Organic Cotton Casual Shirt', primaryColor: '#292522', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF6E5', garmentType: 'kids', patternType: 'zari' },
  { file: 'kids-7.svg', title: 'Royal Bandhani Angrakha Kurta Set', subtitle: 'Rajasthani Tie-Dye Kids Traditional Wear', primaryColor: '#8F2436', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'zari' },
  { file: 'kids-8.svg', title: 'Lotus Motif Organza Party Gown', subtitle: 'Girls Contemporary Festive Dress', primaryColor: '#57345C', secondaryColor: '#E68A23', accentColor: '#E7B83D', bgTone: '#FFF4DF', garmentType: 'kids', patternType: 'floral' },
];

for (const item of kidsConfigs) {
  fs.writeFileSync(
    path.join(publicDir, 'kids', item.file),
    createProductSvg({ ...item, category: "Kids' Collection" })
  );
}

// 5. Offers Banners
const offerConfigs = [
  { file: 'offer-festive.svg', title: 'FESTIVE FASHION SALE', badge: 'UP TO 50% OFF', subtitle: 'Diwali & Wedding Season Royal Silk Edit', bg1: '#B32632', bg2: '#7A1620', accent: '#E7B83D' },
  { file: 'offer-traditional.svg', title: 'TRADITIONAL COLLECTION', badge: 'UP TO 30% OFF', subtitle: 'Handwoven Sarees, Sherwanis & Heritage Kurtas', bg1: '#57345C', bg2: '#391F3D', accent: '#E7B83D' },
  { file: 'offer-family.svg', title: 'FAMILY SHOPPING OFFERS', badge: 'FLAT 25% OFF', subtitle: 'Coordinated Ethnic Ensembles for Men, Women & Kids', bg1: '#E68A23', bg2: '#B8650B', accent: '#FFF4DF' },
  { file: 'offer-new.svg', title: 'NEW ARRIVALS EDIT', badge: 'EXTRA 20% OFF', subtitle: 'Contemporary Indo-Western & Artisan Block Prints', bg1: '#292522', bg2: '#151311', accent: '#E7B83D' },
];

for (const off of offerConfigs) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
    <defs>
      <linearGradient id="offGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${off.bg1}"/>
        <stop offset="100%" stop-color="${off.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" rx="16" fill="url(#offGrad)"/>
    <rect x="20" y="20" width="760" height="460" rx="12" fill="none" stroke="${off.accent}" stroke-width="2" stroke-opacity="0.5"/>
    <circle cx="680" cy="250" r="180" fill="${off.accent}" fill-opacity="0.12" stroke="${off.accent}" stroke-width="2" stroke-dasharray="8,8"/>
    <circle cx="680" cy="250" r="120" fill="${off.accent}" fill-opacity="0.18"/>
    <rect x="60" y="70" width="210" height="44" rx="8" fill="${off.accent}"/>
    <text x="165" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="700" fill="#292522">${off.badge}</text>
    <text x="60" y="190" font-family="Inter, sans-serif" font-size="38" font-weight="700" fill="#FFF4DF">${off.title}</text>
    <text x="60" y="240" font-family="Inter, sans-serif" font-size="19" font-weight="400" fill="#FFF4DF" opacity="0.9">${off.subtitle}</text>
    <text x="60" y="420" font-family="Inter, sans-serif" font-size="14" font-weight="600" letter-spacing="3" fill="${off.accent}">BHARAT VASTRA EXCLUSIVE UTSAV PROMOTION</text>
  </svg>`;
  fs.writeFileSync(path.join(publicDir, 'offers', off.file), svg);
}

// 6. Customer Review Avatars
const avatars = [
  { file: 'avatar-1.svg', initials: 'AS', bg: '#B32632', ring: '#E7B83D' },
  { file: 'avatar-2.svg', initials: 'RV', bg: '#57345C', ring: '#E68A23' },
  { file: 'avatar-3.svg', initials: 'PM', bg: '#E68A23', ring: '#B32632' },
  { file: 'avatar-4.svg', initials: 'SK', bg: '#292522', ring: '#E7B83D' },
  { file: 'avatar-5.svg', initials: 'ND', bg: '#B32632', ring: '#57345C' },
  { file: 'avatar-6.svg', initials: 'VK', bg: '#57345C', ring: '#E7B83D' },
  { file: 'avatar-7.svg', initials: 'MR', bg: '#E68A23', ring: '#292522' },
  { file: 'avatar-8.svg', initials: 'ak', bg: '#B32632', ring: '#E7B83D' },
];

for (const av of avatars) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">
    <circle cx="80" cy="80" r="76" fill="${av.bg}" stroke="${av.ring}" stroke-width="6"/>
    <circle cx="80" cy="80" r="64" fill="none" stroke="#FFF4DF" stroke-width="1.5" stroke-opacity="0.4" stroke-dasharray="4,4"/>
    <text x="80" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="46" font-weight="700" fill="#FFF4DF">${av.initials.toUpperCase()}</text>
  </svg>`;
  fs.writeFileSync(path.join(publicDir, 'reviews', av.file), svg);
}

// 7. About Section Craftsmanship Image
const aboutSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 750" width="900" height="750">
  <defs>
    <linearGradient id="aboutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#57345C"/>
      <stop offset="55%" stop-color="#B32632"/>
      <stop offset="100%" stop-color="#292522"/>
    </linearGradient>
  </defs>
  <rect width="900" height="750" rx="24" fill="url(#aboutGrad)"/>
  <rect x="28" y="28" width="844" height="694" rx="18" fill="none" stroke="#E7B83D" stroke-width="2" stroke-opacity="0.6"/>
  
  <!-- Ornamental Mandala Centerpiece -->
  <g transform="translate(450, 320)">
    <circle r="190" fill="none" stroke="#E7B83D" stroke-width="2" stroke-opacity="0.45" stroke-dasharray="8,6"/>
    <circle r="150" fill="#FFF4DF" fill-opacity="0.08" stroke="#E68A23" stroke-width="2"/>
    <circle r="105" fill="#FFF4DF" fill-opacity="0.12" stroke="#E7B83D" stroke-width="2.5"/>
    <path d="M0 -130 L35 -35 L130 0 L35 35 L0 130 L-35 35 L-130 0 L-35 -35 Z" fill="#E7B83D" fill-opacity="0.28" stroke="#E7B83D" stroke-width="2"/>
    <circle r="42" fill="#E7B83D"/>
    <text x="0" y="10" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" font-weight="700" fill="#292522">BV</text>
  </g>

  <!-- Heritage Stats Cards inside Illustration -->
  <rect x="70" y="555" width="230" height="110" rx="12" fill="#FFF4DF" fill-opacity="0.95"/>
  <text x="185" y="602" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" font-weight="700" fill="#B32632">450+ Artisans</text>
  <text x="185" y="635" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="500" fill="#292522">Master Handloom Weavers</text>

  <rect x="335" y="555" width="230" height="110" rx="12" fill="#FFF4DF" fill-opacity="0.95"/>
  <text x="450" y="602" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" font-weight="700" fill="#57345C">18 States</text>
  <text x="450" y="635" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="500" fill="#292522">Authentic Textile Clusters</text>

  <rect x="600" y="555" width="230" height="110" rx="12" fill="#FFF4DF" fill-opacity="0.95"/>
  <text x="715" y="602" text-anchor="middle" font-family="Inter, sans-serif" font-size="28" font-weight="700" fill="#E68A23">100% Pure</text>
  <text x="715" y="635" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="500" fill="#292522">Certified Heritage Fabrics</text>

  <text x="450" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="600" letter-spacing="4" fill="#E7B83D">CELEBRATING INDIAN TEXTILE HERITAGE SINCE 2015</text>
</svg>`;

fs.writeFileSync(path.join(publicDir, 'about/heritage-craft.svg'), aboutSvg);
console.log('Generated all Bharat Vastra SVG image assets successfully.');
