export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'khanehziba',
  persianName: 'خانه زیبا',
  latinName: '',
  domainTitle: 'لوازم خانگی، لوازم برقی و تجهیزات آشپزخانه',
  slogan: 'آرامش و زیبایی در قلب خانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی خانه زیبا برای معرفی لوازم خانگی، لوازم برقی آشپزخانه، ظروف پخت‌وپز، تجهیزات پذیرایی و ملزومات منزل و جهیزیه با چیدمان ریسپانسیو.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، مشخصات و موجودی نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/265999306_731281887840919_8434630267807420794_n_860c3fe4.jpg`,
  palette: {
    primary: '#dc2626',
    primaryHover: '#b91c1c',
    primarySoft: 'rgba(220, 38, 38, 0.1)',
    secondary: '#15803d',
    background: '#faf9f8',
    surface: '#ffffff',
    surfaceAlt: '#f3f1ef',
    text: '#1c1717',
    muted: '#6b615f',
    border: '#e7e2df',
    dark: '#1c1717',
    darkElevated: '#282120',
  },
  searchKeywords: [
    'اسپرسوساز',
    'سرخ‌کن بدون روغن',
    'سرویس قابلمه',
    'همزن کاسه‌دار',
    'جاروبرقی شارژی',
    'کتری برقی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
