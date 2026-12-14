import { useState } from 'react';
import type { CategoryId } from '../types/diary';

export const CATEGORY_IMAGE_MAP: Partial<Record<CategoryId, string>> = {
  lokenath: '/src/assets/images/baba_lokenath_portrait_1797229050297.jpg',
  'kirtan-guru': '/src/assets/images/cat_kirtan_gurubandana_1797228374526.jpg',
  dhamail: '/src/assets/images/cat_dhamail_folk_1797228375169.jpg',
  bicched: '/src/assets/images/cat_bicched_separation_1797228376803.jpg',
  'sanyas-kirtan': '/src/assets/images/cat_sanyas_nimai_1797228377370.jpg',
  regional: '/src/assets/images/cat_regional_sylhet_1797228376469.jpg',
};

interface CategoryArtworkProps {
  categoryId: CategoryId;
  titleBn: string;
  className?: string;
}

function DehatattvaIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-cover"
      role="img"
      aria-label="দেহতত্ত্ব গান — সোনার পিঞ্জিরা ও মুক্ত পাখির প্রতীকী চিত্র"
    >
      <defs>
        <linearGradient id="dehaSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E2A22" />
          <stop offset="52%" stopColor="#1B4D3A" />
          <stop offset="100%" stopColor="#463522" />
        </linearGradient>
        <radialGradient id="dehaGlow" cx="68%" cy="30%" r="48%">
          <stop offset="0%" stopColor="#FFE4A1" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#D69C4A" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#1B4D3A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dehaGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCE19A" />
          <stop offset="50%" stopColor="#D49A3A" />
          <stop offset="100%" stopColor="#8F5D1C" />
        </linearGradient>
        <linearGradient id="dehaHill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#153A2B" />
          <stop offset="100%" stopColor="#0B1F17" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#dehaSky)" />
      <rect width="400" height="300" fill="url(#dehaGlow)" />

      {/* Distant moon & stars */}
      <circle cx="294" cy="76" r="24" fill="#FFF1C9" opacity="0.92" />
      <circle cx="304" cy="70" r="21" fill="#184333" />
      <g fill="#FCE6AE" opacity="0.75">
        <circle cx="62" cy="48" r="1.6" />
        <circle cx="118" cy="36" r="1.3" />
        <circle cx="222" cy="44" r="1.8" />
        <circle cx="348" cy="46" r="1.4" />
        <circle cx="358" cy="108" r="1.2" />
        <circle cx="48" cy="112" r="1.3" />
      </g>

      {/* Misty horizon hills & river */}
      <path d="M0 222 Q95 190 198 214 T400 202 L400 300 L0 300 Z" fill="url(#dehaHill)" opacity="0.82" />
      <path d="M0 248 Q120 226 240 246 T400 236 L400 300 L0 300 Z" fill="#0B1E16" />
      <path d="M180 262 Q245 256 320 266" stroke="#E5B766" strokeWidth="1.4" strokeOpacity="0.35" fill="none" />
      <path d="M210 276 Q268 271 344 279" stroke="#E5B766" strokeWidth="1.2" strokeOpacity="0.24" fill="none" />

      {/* Hanging chain & golden cage (Sonar Pinjira) */}
      <line x1="146" y1="0" x2="146" y2="56" stroke="url(#dehaGold)" strokeWidth="2.5" />
      <circle cx="146" cy="60" r="7" fill="none" stroke="url(#dehaGold)" strokeWidth="2.5" />

      {/* Cage dome */}
      <path d="M96 124 C96 80 120 66 146 66 C172 66 196 80 196 124 Z" fill="#133326" fillOpacity="0.45" stroke="url(#dehaGold)" strokeWidth="2.6" />
      {/* Cage body */}
      <rect x="96" y="124" width="100" height="96" rx="4" fill="#102C20" fillOpacity="0.35" stroke="url(#dehaGold)" strokeWidth="2.6" />
      {/* Vertical bars */}
      <line x1="112" y1="78" x2="112" y2="220" stroke="url(#dehaGold)" strokeWidth="1.6" opacity="0.88" />
      <line x1="129" y1="69" x2="129" y2="220" stroke="url(#dehaGold)" strokeWidth="1.6" opacity="0.88" />
      <line x1="146" y1="66" x2="146" y2="220" stroke="url(#dehaGold)" strokeWidth="1.6" opacity="0.88" />
      <line x1="163" y1="69" x2="163" y2="220" stroke="url(#dehaGold)" strokeWidth="1.6" opacity="0.88" />
      <line x1="180" y1="78" x2="180" y2="152" stroke="url(#dehaGold)" strokeWidth="1.6" opacity="0.88" />

      {/* Open cage door swung outward */}
      <path d="M196 154 L224 144 L224 198 L196 206 Z" fill="#D49A3A" fillOpacity="0.2" stroke="url(#dehaGold)" strokeWidth="2" />
      <line x1="210" y1="149" x2="210" y2="202" stroke="url(#dehaGold)" strokeWidth="1.4" />

      {/* Cage ornate base */}
      <path d="M88 220 L204 220 L194 234 L98 234 Z" fill="url(#dehaGold)" />
      <path d="M126 234 L166 234 L146 250 Z" fill="#B87E2A" />

      {/* Luminous golden songbird flying free toward the moon */}
      <g transform="translate(232, 118)">
        <ellipse cx="18" cy="14" rx="28" ry="18" fill="#FFE6A8" opacity="0.18" />
        {/* Upper wing */}
        <path d="M16 14 C6 -6 -10 -12 -22 -4 C-8 4 0 12 10 18 Z" fill="#FCE39E" />
        {/* Lower wing */}
        <path d="M20 12 C24 -8 40 -16 54 -10 C42 2 32 10 22 16 Z" fill="#F2C76E" />
        {/* Body & tail */}
        <path d="M-8 24 C4 14 22 10 34 15 C26 22 10 26 -8 24 Z" fill="#FFF3CF" />
        <path d="M33 14 L42 12 L35 18 Z" fill="#D48B28" />
        <circle cx="29" cy="14" r="1.4" fill="#183428" />
      </g>

      {/* Subtle Baul ektara silhouette on far right foreground */}
      <g transform="translate(332, 168) rotate(12)" opacity="0.58">
        <line x1="16" y1="0" x2="12" y2="86" stroke="#D9A34E" strokeWidth="2.4" />
        <line x1="24" y1="0" x2="28" y2="86" stroke="#D9A34E" strokeWidth="2.4" />
        <line x1="20" y1="2" x2="20" y2="88" stroke="#FCE6AE" strokeWidth="1" />
        <ellipse cx="20" cy="96" rx="18" ry="15" fill="#9E6822" stroke="#E5B766" strokeWidth="1.8" />
        <circle cx="20" cy="4" r="4" fill="#E5B766" />
      </g>
    </svg>
  );
}

function KhedIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-cover"
      role="img"
      aria-label="জনপ্রিয় খেদ গান — মোহন বাঁশি ও কদম ফুলের গোধূলি চিত্র"
    >
      <defs>
        <linearGradient id="khedSky" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#1B1E38" />
          <stop offset="48%" stopColor="#5D2B3D" />
          <stop offset="82%" stopColor="#B86246" />
          <stop offset="100%" stopColor="#261B2B" />
        </linearGradient>
        <radialGradient id="khedSun" cx="50%" cy="62%" r="44%">
          <stop offset="0%" stopColor="#FFE1A6" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#E68A5C" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#5D2B3D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bambooFlute" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#F4D38C" />
          <stop offset="50%" stopColor="#C98A3A" />
          <stop offset="100%" stopColor="#7C4819" />
        </linearGradient>
        <radialGradient id="kadamBloom" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF0A8" />
          <stop offset="55%" stopColor="#F2B83C" />
          <stop offset="100%" stopColor="#C4741B" />
        </radialGradient>
      </defs>

      <rect width="400" height="300" fill="url(#khedSky)" />
      <rect width="400" height="300" fill="url(#khedSun)" />

      {/* Dusk setting sun */}
      <circle cx="204" cy="182" r="44" fill="#FFD996" opacity="0.72" />

      {/* Twilight river & reflection */}
      <rect x="0" y="196" width="400" height="104" fill="#23192D" opacity="0.88" />
      <g stroke="#F8C07C" strokeLinecap="round" opacity="0.45">
        <line x1="156" y1="210" x2="252" y2="210" strokeWidth="2.4" />
        <line x1="170" y1="224" x2="238" y2="224" strokeWidth="1.8" />
        <line x1="184" y1="238" x2="224" y2="238" strokeWidth="1.4" />
        <line x1="88" y1="254" x2="148" y2="254" strokeWidth="1.1" opacity="0.5" />
        <line x1="258" y1="264" x2="328" y2="264" strokeWidth="1.1" opacity="0.5" />
      </g>

      {/* Distant riverbank & kadam branch */}
      <path d="M0 198 Q85 180 165 196 T400 194 L400 206 L0 206 Z" fill="#171422" />
      <path d="M-8 62 Q92 84 166 138" stroke="#2D1E1B" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M78 86 Q128 72 184 96" stroke="#2D1E1B" strokeWidth="4.5" fill="none" strokeLinecap="round" />

      {/* Lush leaves */}
      <ellipse cx="56" cy="54" rx="28" ry="12" transform="rotate(-24 56 54)" fill="#1F4A33" />
      <ellipse cx="118" cy="64" rx="26" ry="11" transform="rotate(14 118 64)" fill="#183E2B" />
      <ellipse cx="32" cy="96" rx="26" ry="11" transform="rotate(28 32 96)" fill="#1A422D" />
      <ellipse cx="172" cy="84" rx="24" ry="10" transform="rotate(-12 172 84)" fill="#225238" />

      {/* Golden Kadam flowers */}
      <g>
        <circle cx="98" cy="112" r="20" fill="url(#kadamBloom)" />
        <circle cx="98" cy="112" r="23" fill="none" stroke="#FFE9A3" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.85" />
        <circle cx="156" cy="134" r="15" fill="url(#kadamBloom)" />
        <circle cx="156" cy="134" r="17.5" fill="none" stroke="#FFE9A3" strokeWidth="1.2" strokeDasharray="2 3" opacity="0.8" />
        <circle cx="294" cy="236" r="13" fill="url(#kadamBloom)" opacity="0.92" />
      </g>

      {/* Bamboo flute (Mohan Banshi) with crimson ribbon */}
      <g transform="translate(86, 214) rotate(-17)">
        <rect x="0" y="0" width="234" height="16" rx="8" fill="url(#bambooFlute)" stroke="#5E3310" strokeWidth="1.5" />
        {/* Flute bands */}
        <rect x="26" y="0" width="5" height="16" fill="#A81B18" />
        <rect x="196" y="0" width="5" height="16" fill="#A81B18" />
        {/* Finger holes */}
        <circle cx="64" cy="8" r="3" fill="#3D1F0A" />
        <circle cx="96" cy="8" r="2.8" fill="#3D1F0A" />
        <circle cx="114" cy="8" r="2.8" fill="#3D1F0A" />
        <circle cx="132" cy="8" r="2.8" fill="#3D1F0A" />
        <circle cx="150" cy="8" r="2.8" fill="#3D1F0A" />
        <circle cx="168" cy="8" r="2.8" fill="#3D1F0A" />
        {/* Flowing silk tassel */}
        <path d="M28 16 C16 32 4 36 -8 46" stroke="#C42B27" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M30 16 C26 34 36 44 42 54" stroke="#E04E42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </g>

      {/* Drifting twilight petals */}
      <g fill="#F8C87A" opacity="0.72">
        <ellipse cx="268" cy="74" rx="5" ry="2.4" transform="rotate(28 268 74)" />
        <ellipse cx="318" cy="112" rx="4.5" ry="2.2" transform="rotate(-18 318 112)" />
        <ellipse cx="236" cy="128" rx="4" ry="2" transform="rotate(42 236 128)" />
        <ellipse cx="348" cy="162" rx="5" ry="2.4" transform="rotate(14 348 162)" />
      </g>
    </svg>
  );
}

function MaSmaraneIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-cover"
      role="img"
      aria-label="মা স্বরণে — মঙ্গল প্রদীপ ও পদ্মফুলের শ্রদ্ধাঞ্জলি চিত্র"
    >
      <defs>
        <linearGradient id="maBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A1619" />
          <stop offset="48%" stopColor="#8F2D24" />
          <stop offset="100%" stopColor="#3B1A12" />
        </linearGradient>
        <radialGradient id="maHalo" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.96" />
          <stop offset="36%" stopColor="#F5AE4C" stopOpacity="0.6" />
          <stop offset="72%" stopColor="#B8432A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4A1619" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lotusPetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF3E6" />
          <stop offset="55%" stopColor="#F5B4A8" />
          <stop offset="100%" stopColor="#C44545" />
        </linearGradient>
        <linearGradient id="clayLamp" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E69B4F" />
          <stop offset="55%" stopColor="#B35424" />
          <stop offset="100%" stopColor="#6D2C12" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#maBg)" />
      <rect width="400" height="300" fill="url(#maHalo)" />

      {/* Subtle sacred dawn mandala rings */}
      <circle cx="200" cy="136" r="88" fill="none" stroke="#FFE2A4" strokeWidth="1.2" strokeOpacity="0.32" />
      <circle cx="200" cy="136" r="112" fill="none" stroke="#FFE2A4" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.28" />

      {/* Blooming lotus base */}
      <g transform="translate(200, 214)">
        {/* Outer petals */}
        <path d="M-112 6 C-82 -28 -34 -30 0 8 C-40 24 -84 22 -112 6 Z" fill="url(#lotusPetal)" opacity="0.88" />
        <path d="M112 6 C82 -28 34 -30 0 8 C40 24 84 22 112 6 Z" fill="url(#lotusPetal)" opacity="0.88" />
        {/* Mid petals */}
        <path d="M-76 12 C-62 -38 -20 -46 0 4 C-26 24 -56 26 -76 12 Z" fill="url(#lotusPetal)" />
        <path d="M76 12 C62 -38 20 -46 0 4 C26 24 56 26 76 12 Z" fill="url(#lotusPetal)" />
        {/* Center petal */}
        <path d="M0 -44 C26 -24 30 6 0 24 C-30 6 -26 -24 0 -44 Z" fill="#FFF0DE" opacity="0.95" />
      </g>

      {/* Terracotta oil lamp (Mangal Pradip) */}
      <g transform="translate(200, 188)">
        <path d="M-54 -4 C-46 28 -22 36 0 36 C28 36 52 24 64 -8 C34 4 -24 6 -54 -4 Z" fill="url(#clayLamp)" stroke="#521F0C" strokeWidth="1.6" />
        <ellipse cx="4" cy="-5" rx="54" ry="11" fill="#7C3216" stroke="#F0B166" strokeWidth="1.5" />
        {/* Warm ghee pool */}
        <ellipse cx="4" cy="-4" rx="42" ry="7" fill="#E8A241" opacity="0.85" />
      </g>

      {/* Luminous flame */}
      <g transform="translate(200, 134)">
        <ellipse cx="0" cy="-6" rx="34" ry="44" fill="#FFDC8C" opacity="0.32" />
        <path d="M0 -54 C20 -26 24 2 0 20 C-24 2 -20 -26 0 -54 Z" fill="#FFAE38" />
        <path d="M0 -38 C12 -18 14 2 0 16 C-14 2 -12 -18 0 -38 Z" fill="#FFF4B8" />
        <path d="M0 -18 C5 -8 6 4 0 12 C-6 4 -5 -8 0 -18 Z" fill="#FFFFFF" />
      </g>

      {/* Soft floating golden light motes */}
      <g fill="#FFEAB5" opacity="0.72">
        <circle cx="88" cy="76" r="2.2" />
        <circle cx="316" cy="84" r="2" />
        <circle cx="122" cy="52" r="1.5" />
        <circle cx="284" cy="58" r="1.6" />
        <circle cx="66" cy="148" r="1.8" />
        <circle cx="336" cy="152" r="1.8" />
      </g>
    </svg>
  );
}

function OliSmaraneIllustration() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-cover"
      role="img"
      aria-label="অলি স্বরণে — সিলেটের আধ্যাত্মিক দরবার ও আলোকিত প্রদীপের চিত্র"
    >
      <defs>
        <linearGradient id="oliSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091D1A" />
          <stop offset="56%" stopColor="#123C34" />
          <stop offset="100%" stopColor="#1E352A" />
        </linearGradient>
        <radialGradient id="oliLanternGlow" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFE5A3" stopOpacity="0.88" />
          <stop offset="46%" stopColor="#D6943B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#123C34" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="oliGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBE29D" />
          <stop offset="100%" stopColor="#B87E28" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#oliSky)" />
      <rect width="400" height="300" fill="url(#oliLanternGlow)" />

      {/* Crescent moon & starlight */}
      <circle cx="308" cy="64" r="19" fill="#FFF0C4" />
      <circle cx="317" cy="59" r="16.5" fill="#0D2B25" />
      <g fill="#FDE7B0" opacity="0.82">
        <circle cx="72" cy="48" r="1.7" />
        <circle cx="132" cy="36" r="1.3" />
        <circle cx="242" cy="42" r="1.6" />
        <circle cx="352" cy="96" r="1.4" />
        <circle cx="52" cy="104" r="1.5" />
      </g>

      {/* Sylhet shrine dome & minarets silhouette */}
      <g fill="#0E2B23" stroke="#D9A34E" strokeWidth="1.4" strokeOpacity="0.65">
        {/* Left & right minarets */}
        <rect x="86" y="128" width="22" height="122" rx="2" />
        <path d="M84 128 Q97 104 110 128 Z" />
        <line x1="97" y1="98" x2="97" y2="112" stroke="url(#oliGold)" strokeWidth="2" />

        <rect x="292" y="128" width="22" height="122" rx="2" />
        <path d="M290 128 Q303 104 316 128 Z" />
        <line x1="303" y1="98" x2="303" y2="112" stroke="url(#oliGold)" strokeWidth="2" />

        {/* Central dome */}
        <path d="M132 162 C132 104 176 82 200 74 C224 82 268 104 268 162 Z" fill="#133A30" />
        <line x1="200" y1="54" x2="200" y2="75" stroke="url(#oliGold)" strokeWidth="2.4" />
        <circle cx="200" cy="62" r="3.5" fill="#FCE29C" stroke="none" />

        {/* Base hall */}
        <rect x="108" y="162" width="184" height="92" />
      </g>

      {/* Warm illuminated sanctuary arch */}
      <path d="M168 254 L168 198 C168 176 186 168 200 160 C214 168 232 176 232 198 L232 254 Z" fill="#F9CF78" fillOpacity="0.86" />
      <path d="M176 254 L176 202 C176 184 190 178 200 172 C210 178 224 184 224 202 L224 254 Z" fill="#FFF3CA" fillOpacity="0.92" />

      {/* Hanging ornate lantern inside the arch */}
      <line x1="200" y1="168" x2="200" y2="196" stroke="#7A4C16" strokeWidth="2" />
      <path d="M191 198 L209 198 L213 218 L200 228 L187 218 Z" fill="#D98A2B" stroke="#5A330B" strokeWidth="1.4" />
      <ellipse cx="200" cy="210" rx="5" ry="7" fill="#FFF9DE" />

      {/* Courtyard foreground */}
      <rect x="0" y="252" width="400" height="48" fill="#091B16" />
      <ellipse cx="200" cy="264" rx="68" ry="10" fill="#F7C96F" opacity="0.24" />
    </svg>
  );
}

function GenericHeritageFallback({ titleBn }: { titleBn: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full object-cover"
      role="img"
      aria-label={`${titleBn} — বাংলা গীতিকাব্য চিত্র`}
    >
      <defs>
        <linearGradient id="genBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#113A22" />
          <stop offset="55%" stopColor="#1D5435" />
          <stop offset="100%" stopColor="#0E2818" />
        </linearGradient>
        <radialGradient id="genGlow" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#F5D793" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#113A22" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#genBg)" />
      <rect width="400" height="300" fill="url(#genGlow)" />
      <circle cx="200" cy="150" r="76" fill="none" stroke="#F5D793" strokeWidth="1.4" strokeOpacity="0.42" />
      <circle cx="200" cy="150" r="56" fill="none" stroke="#F5D793" strokeWidth="1" strokeDasharray="3 5" strokeOpacity="0.38" />
      <path d="M178 182 V124 L224 114 V170" fill="none" stroke="#FCE7B2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="170" cy="182" rx="11" ry="8" fill="#FCE7B2" />
      <ellipse cx="216" cy="170" rx="11" ry="8" fill="#FCE7B2" />
    </svg>
  );
}

function CustomCategorySvg({
  categoryId,
  titleBn,
}: {
  categoryId: CategoryId;
  titleBn: string;
}) {
  switch (categoryId) {
    case 'dehatattva':
      return <DehatattvaIllustration />;
    case 'khed':
      return <KhedIllustration />;
    case 'ma-smarane':
      return <MaSmaraneIllustration />;
    case 'oli-smarane':
      return <OliSmaraneIllustration />;
    default:
      return <GenericHeritageFallback titleBn={titleBn} />;
  }
}

export function CategoryArtwork({
  categoryId,
  titleBn,
  className = '',
}: CategoryArtworkProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageSrc = CATEGORY_IMAGE_MAP[categoryId];

  if (imageSrc && !imageFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#13291D] ${className}`}>
        <img
          src={imageSrc}
          alt={`${titleBn} — গানের বিভাগের প্রতীকী ছবি`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#13291D] ${className}`}>
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
        <CustomCategorySvg categoryId={categoryId} titleBn={titleBn} />
      </div>
    </div>
  );
}
