/**
 * Crisp transparent-background cartoon SVGs for:
 *  - 12 animal species without dedicated Twemoji codepoints
 *  - 8 geometric shape blocks for Đảo Hình Khối
 *  - Clean fallback silhouette-compatible SVGs if any CDN lookup fails
 */

export const CUSTOM_ANIMAL_SVGS = {
  cheetah: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="14" cy="18" rx="7" ry="8" fill="#F59E0B"/>
  <ellipse cx="50" cy="18" rx="7" ry="8" fill="#F59E0B"/>
  <ellipse cx="14" cy="19" rx="4" ry="4.5" fill="#FDE68A"/>
  <ellipse cx="50" cy="19" rx="4" ry="4.5" fill="#FDE68A"/>
  <ellipse cx="32" cy="34" rx="22" ry="20" fill="#FBBF24"/>
  <ellipse cx="32" cy="42" rx="11" ry="9" fill="#FEF3C7"/>
  <circle cx="20" cy="24" r="2.3" fill="#78350F"/>
  <circle cx="44" cy="24" r="2.3" fill="#78350F"/>
  <circle cx="26" cy="18" r="2" fill="#78350F"/>
  <circle cx="38" cy="18" r="2" fill="#78350F"/>
  <circle cx="32" cy="16" r="1.8" fill="#78350F"/>
  <circle cx="15" cy="34" r="2.2" fill="#78350F"/>
  <circle cx="49" cy="34" r="2.2" fill="#78350F"/>
  <path d="M23 33 Q22 41 25 45" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <path d="M41 33 Q42 41 39 45" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <circle cx="24" cy="31" r="3.4" fill="#1E293B"/>
  <circle cx="40" cy="31" r="3.4" fill="#1E293B"/>
  <circle cx="25" cy="30" r="1.1" fill="#FFFFFF"/>
  <circle cx="41" cy="30" r="1.1" fill="#FFFFFF"/>
  <polygon points="28,38 36,38 32,43" fill="#1E293B"/>
  <path d="M27 45 Q32 49 37 45" stroke="#78350F" stroke-width="2.2" stroke-linecap="round" fill="none"/>
</svg>`,

  red_panda: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M44 46 C56 44, 60 30, 52 24 C47 20, 44 26, 46 33" fill="#EA580C" stroke="#9A3412" stroke-width="2.5"/>
  <path d="M49 30 L56 32 M48 38 L55 39" stroke="#FDE68A" stroke-width="3" stroke-linecap="round"/>
  <polygon points="10,22 18,10 25,20" fill="#FFFFFF" stroke="#EA580C" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="54,22 46,10 39,20" fill="#FFFFFF" stroke="#EA580C" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="32" cy="35" rx="21" ry="19" fill="#EA580C"/>
  <ellipse cx="22" cy="39" rx="7" ry="6" fill="#FFFFFF"/>
  <ellipse cx="42" cy="39" rx="7" ry="6" fill="#FFFFFF"/>
  <ellipse cx="32" cy="43" rx="9" ry="7" fill="#FFFFFF"/>
  <ellipse cx="24" cy="27" rx="4" ry="2.2" fill="#FEF3C7"/>
  <ellipse cx="40" cy="27" rx="4" ry="2.2" fill="#FEF3C7"/>
  <circle cx="24" cy="33" r="3.2" fill="#1E293B"/>
  <circle cx="40" cy="33" r="3.2" fill="#1E293B"/>
  <circle cx="25" cy="32" r="1.1" fill="#FFFFFF"/>
  <circle cx="41" cy="32" r="1.1" fill="#FFFFFF"/>
  <ellipse cx="32" cy="39.5" rx="3.8" ry="2.8" fill="#1E293B"/>
  <path d="M28 45 Q32 48 36 45" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/>
</svg>`,

  chameleon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M46 42 C56 42, 60 52, 52 55 C46 57, 43 51, 48 48 C51 46, 53 49, 51 51" fill="none" stroke="#10B981" stroke-width="6" stroke-linecap="round"/>
  <path d="M12 36 C12 20, 26 14, 38 18 C48 21, 52 32, 48 42 L20 44 C14 44, 12 40, 12 36 Z" fill="#22C55E"/>
  <path d="M18 19 L25 10 L32 17 Z" fill="#16A34A"/>
  <path d="M27 20 Q30 32 28 43" stroke="#FACC15" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
  <path d="M36 21 Q39 32 37 42" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
  <rect x="20" y="42" width="5" height="10" rx="2.5" fill="#15803D"/>
  <rect x="37" y="42" width="5" height="10" rx="2.5" fill="#15803D"/>
  <circle cx="21" cy="29" r="6" fill="#FDE047" stroke="#15803D" stroke-width="2"/>
  <circle cx="20" cy="29" r="2.8" fill="#1E293B"/>
  <circle cx="19" cy="28" r="1" fill="#FFFFFF"/>
  <path d="M12 37 Q7 38 6 42" stroke="#EC4899" stroke-width="2.5" stroke-linecap="round" fill="none"/>
</svg>`,

  toucan: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="26" cy="36" rx="16" ry="20" fill="#1E293B"/>
  <ellipse cx="28" cy="34" rx="10" ry="11" fill="#FACC15"/>
  <path d="M34 22 C48 20, 58 26, 58 34 C58 37, 48 37, 34 35 Z" fill="#F97316"/>
  <path d="M51 24 C56 26, 58 30, 58 34 C54 36, 51 35, 50 32 Z" fill="#EF4444"/>
  <path d="M34 22 C42 21, 47 22, 51 24 L49 34 L34 35 Z" fill="#FACC15" opacity="0.5"/>
  <circle cx="29" cy="27" r="4.5" fill="#38BDF8"/>
  <circle cx="29" cy="27" r="2.5" fill="#0F172A"/>
  <circle cx="28" cy="26" r="1" fill="#FFFFFF"/>
  <path d="M12 48 L6 58 L18 55 Z" fill="#0F172A"/>
  <rect x="20" y="53" width="4" height="7" rx="2" fill="#F59E0B"/>
  <rect x="28" y="53" width="4" height="7" rx="2" fill="#F59E0B"/>
</svg>`,

  ostrich: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="36" cy="40" rx="16" ry="12" fill="#334155"/>
  <ellipse cx="44" cy="40" rx="8" ry="7" fill="#F8FAFC"/>
  <path d="M24 38 C20 30, 22 18, 22 14" stroke="#FDBA74" stroke-width="7" stroke-linecap="round" fill="none"/>
  <circle cx="22" cy="14" r="7.5" fill="#FDBA74"/>
  <polygon points="15,14 6,17 15,19" fill="#F97316"/>
  <circle cx="20" cy="13" r="2.2" fill="#0F172A"/>
  <circle cx="19.5" cy="12.3" r="0.8" fill="#FFFFFF"/>
  <line x1="32" y1="50" x2="30" y2="61" stroke="#FB923C" stroke-width="3.5" stroke-linecap="round"/>
  <line x1="40" y1="50" x2="42" y2="61" stroke="#FB923C" stroke-width="3.5" stroke-linecap="round"/>
</svg>`,

  woodpecker: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="30" cy="36" rx="14" ry="17" fill="#1E293B"/>
  <ellipse cx="34" cy="40" rx="9" ry="11" fill="#F8FAFC"/>
  <path d="M18 14 C22 6, 36 8, 38 18 L24 20 Z" fill="#EF4444"/>
  <circle cx="28" cy="21" r="10" fill="#F8FAFC"/>
  <path d="M18 22 C20 15, 28 14, 34 17 L24 26 Z" fill="#1E293B"/>
  <polygon points="37,20 58,24 37,27" fill="#64748B"/>
  <circle cx="31" cy="21" r="2.4" fill="#0F172A"/>
  <circle cx="30.4" cy="20.4" r="0.8" fill="#FFFFFF"/>
  <polygon points="16,46 10,60 24,54" fill="#0F172A"/>
</svg>`,

  seahorse: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M28 14 C36 14, 42 22, 38 32 C35 39, 26 42, 26 49 C26 55, 34 58, 38 53 C41 49, 37 45, 34 48" fill="none" stroke="#F59E0B" stroke-width="11" stroke-linecap="round"/>
  <circle cx="30" cy="18" r="9" fill="#FBBF24"/>
  <path d="M22 18 L12 20 L22 23 Z" fill="#F59E0B"/>
  <path d="M38 22 L46 19 L43 27 L47 32 L38 33 Z" fill="#FDE047"/>
  <path d="M26 26 Q32 29 36 27 M25 32 Q31 35 36 33 M24 38 Q30 41 34 39" stroke="#FEF3C7" stroke-width="2" stroke-linecap="round" fill="none"/>
  <circle cx="27" cy="17" r="2.5" fill="#1E293B"/>
  <circle cx="26.3" cy="16.3" r="0.9" fill="#FFFFFF"/>
</svg>`,

  starfish: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="32,5 40,22 59,24 45,37 49,56 32,46 15,56 19,37 5,24 24,22" fill="#F97316" stroke="#EA580C" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="32" cy="17" r="2" fill="#FED7AA"/>
  <circle cx="47" cy="28" r="2" fill="#FED7AA"/>
  <circle cx="17" cy="28" r="2" fill="#FED7AA"/>
  <circle cx="41" cy="46" r="2" fill="#FED7AA"/>
  <circle cx="23" cy="46" r="2" fill="#FED7AA"/>
  <circle cx="26" cy="31" r="2.8" fill="#1E293B"/>
  <circle cx="38" cy="31" r="2.8" fill="#1E293B"/>
  <circle cx="25.2" cy="30" r="1" fill="#FFFFFF"/>
  <circle cx="37.2" cy="30" r="1" fill="#FFFFFF"/>
  <path d="M27 37 Q32 42 37 37" stroke="#7C2D12" stroke-width="2.5" stroke-linecap="round" fill="none"/>
</svg>`,

  stingray: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M32 44 C32 54, 42 58, 54 58" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
  <path d="M32 10 C42 18, 58 24, 58 32 C58 38, 42 44, 32 48 C22 44, 6 38, 6 32 C6 24, 22 18, 32 10 Z" fill="#0EA5E9" stroke="#0369A1" stroke-width="2.5"/>
  <ellipse cx="32" cy="32" rx="11" ry="9" fill="#7DD3FC" opacity="0.7"/>
  <circle cx="25" cy="26" r="2.8" fill="#0F172A"/>
  <circle cx="39" cy="26" r="2.8" fill="#0F172A"/>
  <circle cx="24.2" cy="25.2" r="1" fill="#FFFFFF"/>
  <circle cx="38.2" cy="25.2" r="1" fill="#FFFFFF"/>
  <path d="M28 33 Q32 37 36 33" stroke="#0369A1" stroke-width="2.2" stroke-linecap="round" fill="none"/>
</svg>`,

  walrus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="32" cy="36" rx="22" ry="20" fill="#92400E"/>
  <ellipse cx="24" cy="40" rx="10" ry="8" fill="#D97706"/>
  <ellipse cx="40" cy="40" rx="10" ry="8" fill="#D97706"/>
  <polygon points="22,44 26,44 24,59" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
  <polygon points="38,44 42,44 40,59" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
  <circle cx="23" cy="28" r="3.2" fill="#0F172A"/>
  <circle cx="41" cy="28" r="3.2" fill="#0F172A"/>
  <circle cx="22.2" cy="27.2" r="1" fill="#FFFFFF"/>
  <circle cx="40.2" cy="27.2" r="1" fill="#FFFFFF"/>
  <ellipse cx="32" cy="35" rx="4.5" ry="3" fill="#451A03"/>
  <circle cx="20" cy="39" r="1.2" fill="#78350F"/>
  <circle cx="24" cy="41" r="1.2" fill="#78350F"/>
  <circle cx="44" cy="39" r="1.2" fill="#78350F"/>
  <circle cx="40" cy="41" r="1.2" fill="#78350F"/>
</svg>`,

  dragonfly: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="17" cy="24" rx="13" ry="5.5" transform="rotate(-15 17 24)" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>
  <ellipse cx="47" cy="24" rx="13" ry="5.5" transform="rotate(15 47 24)" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>
  <ellipse cx="18" cy="34" rx="11" ry="4.5" transform="rotate(12 18 34)" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
  <ellipse cx="46" cy="34" rx="11" ry="4.5" transform="rotate(-12 46 34)" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
  <rect x="29" y="22" width="6" height="36" rx="3" fill="#06B6D4"/>
  <circle cx="28" cy="18" r="5" fill="#0EA5E9"/>
  <circle cx="36" cy="18" r="5" fill="#0EA5E9"/>
  <circle cx="28" cy="17.5" r="2.2" fill="#0F172A"/>
  <circle cx="36" cy="17.5" r="2.2" fill="#0F172A"/>
  <circle cx="27.3" cy="16.8" r="0.8" fill="#FFFFFF"/>
  <circle cx="35.3" cy="16.8" r="0.8" fill="#FFFFFF"/>
</svg>`,

  firefly: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="48" r="13" fill="#FEF08A" opacity="0.65"/>
  <ellipse cx="18" cy="28" rx="12" ry="6" transform="rotate(-22 18 28)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
  <ellipse cx="46" cy="28" rx="12" ry="6" transform="rotate(22 46 28)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2"/>
  <ellipse cx="32" cy="46" rx="9" ry="10" fill="#FACC15"/>
  <ellipse cx="32" cy="34" rx="8.5" ry="9" fill="#334155"/>
  <circle cx="32" cy="20" r="8" fill="#1E293B"/>
  <circle cx="29" cy="19" r="2.2" fill="#FFFFFF"/>
  <circle cx="35" cy="19" r="2.2" fill="#FFFFFF"/>
  <circle cx="29" cy="19" r="1.1" fill="#0F172A"/>
  <circle cx="35" cy="19" r="1.1" fill="#0F172A"/>
  <path d="M27 13 Q23 7 19 9 M37 13 Q41 7 45 9" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/>
</svg>`,
};

export const SHAPE_SVGS = {
  circle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="33" r="25" fill="#B91C1C"/>
  <circle cx="32" cy="30" r="25" fill="#EF4444" stroke="#FFFFFF" stroke-width="3"/>
  <ellipse cx="23" cy="20" rx="6" ry="3.5" transform="rotate(-30 23 20)" fill="#FFFFFF" opacity="0.45"/>
  <circle cx="24" cy="31" r="2.8" fill="#1E293B"/>
  <circle cx="40" cy="31" r="2.8" fill="#1E293B"/>
  <path d="M26 38 Q32 43 38 38" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
</svg>`,

  square: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="9" y="12" width="46" height="46" rx="10" fill="#1D4ED8"/>
  <rect x="9" y="8" width="46" height="46" rx="10" fill="#3B82F6" stroke="#FFFFFF" stroke-width="3"/>
  <rect x="15" y="13" width="16" height="5" rx="2.5" fill="#FFFFFF" opacity="0.45"/>
  <circle cx="24" cy="31" r="2.8" fill="#1E293B"/>
  <circle cx="40" cy="31" r="2.8" fill="#1E293B"/>
  <path d="M26 38 Q32 43 38 38" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
</svg>`,

  triangle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="32,10 58,56 6,56" fill="#B45309" stroke="#B45309" stroke-width="4" stroke-linejoin="round"/>
  <polygon points="32,7 57,52 7,52" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="26" cy="37" r="2.6" fill="#1E293B"/>
  <circle cx="38" cy="37" r="2.6" fill="#1E293B"/>
  <path d="M27 43 Q32 47 37 43" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,

  rectangle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="5" y="19" width="54" height="32" rx="8" fill="#15803D"/>
  <rect x="5" y="15" width="54" height="32" rx="8" fill="#22C55E" stroke="#FFFFFF" stroke-width="3"/>
  <rect x="12" y="20" width="18" height="4.5" rx="2.2" fill="#FFFFFF" opacity="0.45"/>
  <circle cx="24" cy="31" r="2.6" fill="#1E293B"/>
  <circle cx="40" cy="31" r="2.6" fill="#1E293B"/>
  <path d="M27 37 Q32 41 37 37" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,

  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="32,8 40,24 58,27 45,39 48,57 32,48 16,57 19,39 6,27 24,24" fill="#A16207" stroke="#A16207" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="32,5 40,21 58,24 45,36 48,54 32,45 16,54 19,36 6,24 24,21" fill="#EAB308" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="26" cy="31" r="2.5" fill="#1E293B"/>
  <circle cx="38" cy="31" r="2.5" fill="#1E293B"/>
  <path d="M27 37 Q32 41 37 37" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,

  heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <path d="M32 57 C18 46, 6 35, 6 23 C6 14, 13 8, 21 8 C26 8, 30 11, 32 15 C34 11, 38 8, 43 8 C51 8, 58 14, 58 23 C58 35, 46 46, 32 57 Z" fill="#BE185D"/>
  <path d="M32 54 C18 43, 6 32, 6 21 C6 12, 13 6, 21 6 C26 6, 30 9, 32 13 C34 9, 38 6, 43 6 C51 6, 58 12, 58 21 C58 32, 46 43, 32 54 Z" fill="#EC4899" stroke="#FFFFFF" stroke-width="3"/>
  <circle cx="24" cy="27" r="2.6" fill="#1E293B"/>
  <circle cx="40" cy="27" r="2.6" fill="#1E293B"/>
  <path d="M27 34 Q32 38 37 34" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,

  diamond: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon points="32,8 56,34 32,60 8,34" fill="#7E22CE" stroke="#7E22CE" stroke-width="3" stroke-linejoin="round"/>
  <polygon points="32,5 56,31 32,57 8,31" fill="#A855F7" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="25" cy="30" r="2.6" fill="#1E293B"/>
  <circle cx="39" cy="30" r="2.6" fill="#1E293B"/>
  <path d="M27 36 Q32 40 37 36" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,

  oval: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <ellipse cx="32" cy="34" rx="20" ry="26" fill="#C2410C"/>
  <ellipse cx="32" cy="31" rx="20" ry="26" fill="#F97316" stroke="#FFFFFF" stroke-width="3"/>
  <ellipse cx="24" cy="19" rx="4.5" ry="7" transform="rotate(-20 24 19)" fill="#FFFFFF" opacity="0.4"/>
  <circle cx="25" cy="31" r="2.6" fill="#1E293B"/>
  <circle cx="39" cy="31" r="2.6" fill="#1E293B"/>
  <path d="M27 38 Q32 42 37 38" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</svg>`,
};
