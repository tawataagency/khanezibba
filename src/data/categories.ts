export type CategoryId =
  | 'all'
  | 'kitchen-electric'
  | 'cookware'
  | 'cleaning-care'
  | 'serving-tea'
  | 'home-essentials';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام لوازم خانگی، برقی، آشپزخانه و ملزومات منزل در فروشگاه خانه زیبا',
  },
  {
    id: 'kitchen-electric',
    title: 'لوازم برقی آشپزخانه',
    shortTitle: 'برقی آشپزخانه',
    description: 'اسپرسوساز، همزن کاسه‌دار، سرخ‌کن بدون روغن و مخلوط‌کن حرفه‌ای',
  },
  {
    id: 'cookware',
    title: 'ظروف پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس‌های قابلمه گرانیتی، تابه‌های نچسب و قابلمه‌های چدنی لعاب‌دار',
  },
  {
    id: 'cleaning-care',
    title: 'نظافت و مراقبت منزل',
    shortTitle: 'نظافت و اتو',
    description: 'جاروبرقی‌های شارژی بی‌سیم و اتوبخارهای سرامیکی پرقدرت',
  },
  {
    id: 'serving-tea',
    title: 'چای، سرو و پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'کتری برقی استیل، سرویس قاشق و چنگال و لوازم سرو و مهمانی',
  },
  {
    id: 'home-essentials',
    title: 'ملزومات و نظم‌دهنده منزل',
    shortTitle: 'ملزومات منزل',
    description: 'دستگاه تصفیه هوا و ظروف نظم‌دهنده کابینت و آشپزخانه',
  },
];
