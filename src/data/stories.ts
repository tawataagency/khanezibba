import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coffee'
  | 'utensils'
  | 'flame'
  | 'chef'
  | 'wind'
  | 'droplets'
  | 'sparkles'
  | 'home';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-espresso',
    title: 'اسپرسوساز',
    icon: 'coffee',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'قهوه باکیفیت در آشپزخانه خانه',
        caption: 'اسپرسوساز ۲۰ بار تمام استیل با نازل بخار چرخشی و سینی گرم‌کن فنجان.',
        accentLabel: 'کافه خانگی',
        targetProductId: 'kz-espresso-barista',
        gradientClass: 'from-[#1c1717] via-[#3a1616] to-[#1c1717]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ استیل یا مشکی مات',
        caption: 'امکان مقایسه ظرفیت مخزن و وضعیت موجودی هر نسخه در صفحه جزئیات کالا.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'kz-espresso-barista',
        gradientClass: 'from-[#1c1717] via-[#2c201e] to-[#451515]',
      },
    ],
  },
  {
    id: 'story-cookware',
    title: 'ست جهیزیه',
    icon: 'utensils',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرویس قابلمه ۱۰ و ۱۴ پارچه گرانیتی',
        caption: 'روکش نچسب چندلایه، درب شیشه‌ای سکوریت و دستگیره‌های خوش‌دست طرح چوب.',
        accentLabel: 'انتخاب جهیزیه',
        targetProductId: 'kz-cookware-granite-10',
        gradientClass: 'from-[#221c1b] via-[#4a1c19] to-[#1c1717]',
      },
    ],
  },
  {
    id: 'story-airfryer',
    title: 'سرخ‌کن بدون روغن',
    icon: 'flame',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پخت برشته با کمترین میزان روغن',
        caption: 'سرخ‌کن دیجیتال پنجره‌دار ۶.۵ و ۸ لیتری مناسب وعده‌های سریع خانوادگی.',
        accentLabel: 'آشپزی سالم',
        targetProductId: 'kz-air-fryer-glass',
        gradientClass: 'from-[#1c1717] via-[#322220] to-[#1c1717]',
      },
    ],
  },
  {
    id: 'story-mixer',
    title: 'همزن کاسه‌دار',
    icon: 'chef',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'قدرت ۱۲۰۰ وات برای کیک و خمیر خانگی',
        caption: 'حرکت سیاره‌ای یکنواخت با کاسه استیل ۵ و ۶.۵ لیتری و ۳ سری کامل.',
        accentLabel: 'شیرینی‌پزی',
        targetProductId: 'kz-stand-mixer-pro',
        gradientClass: 'from-[#1c1717] via-[#3b1919] to-[#262120]',
      },
    ],
  },
  {
    id: 'story-vacuum',
    title: 'جارو بی‌سیم',
    icon: 'wind',
    slides: [
      {
        id: 'st-5-1',
        headline: 'نظافت سریع بدون محدودیت سیم',
        caption: 'جاروبرقی شارژی ۶۰۰ وات با فیلتر قابل شستشوی HEPA و باتری جداشونده.',
        accentLabel: 'مراقبت منزل',
        targetProductId: 'kz-cordless-vacuum-v8',
        gradientClass: 'from-[#1c1717] via-[#2b2626] to-[#451515]',
      },
    ],
  },
  {
    id: 'story-kettle',
    title: 'کتری برقی',
    icon: 'droplets',
    slides: [
      {
        id: 'st-6-1',
        headline: 'کتری استیل دماسنج‌دار ۱.۷ لیتری',
        caption: 'کنترل دمای مناسب برای دم‌آوری چای و دمنوش با سیستم خاموشی خودکار.',
        accentLabel: 'چای و پذیرایی',
        targetProductId: 'kz-kettle-steel',
        gradientClass: 'from-[#1c1717] via-[#3d1b1b] to-[#1c1717]',
      },
    ],
  },
  {
    id: 'story-purifier',
    title: 'تصفیه هوا',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-7-1',
        headline: 'تنفس هوای تازه در نشیمن و اتاق خواب',
        caption: 'فیلتر سه‌لایه HEPA 13 و کربن فعال با حالت شب بی‌صدا.',
        accentLabel: 'آرامش خانه',
        targetProductId: 'kz-air-purifier',
        gradientClass: 'from-[#1c1717] via-[#272322] to-[#3a1818]',
      },
    ],
  },
  {
    id: 'story-pantry',
    title: 'نظم‌دهنده',
    icon: 'home',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کابینت‌های مرتب با بانکه‌های درب بامبو',
        caption: 'ست ۸ عددی شیشه بوروسیلیکات واشر‌دار برای حبوبات، ادویه و قهوه.',
        accentLabel: 'ملزومات منزل',
        targetProductId: 'kz-pantry-organizer',
        gradientClass: 'from-[#221b18] via-[#41241a] to-[#1c1717]',
      },
    ],
  },
];
