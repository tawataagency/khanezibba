import type { CategoryId } from './categories';

import heroKitchenImg from '../assets/images/hero_kitchen_appliances_1796136247613.jpg';
import espressoMakerImg from '../assets/images/product_espresso_maker_1796136247609.jpg';
import standMixerImg from '../assets/images/product_stand_mixer_1796136248206.jpg';
import airFryerImg from '../assets/images/product_air_fryer_1796136249138.jpg';
import cookwareSetImg from '../assets/images/product_cookware_set_1796136248914.jpg';
import vacuumCleanerImg from '../assets/images/product_vacuum_cleaner_1796136249882.jpg';
import electricKettleSvg from '../assets/images/product_electric_kettle.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface ShowcaseCollection {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen-core',
    eyebrow: 'مجموعه برگزیده خانه زیبا',
    title: 'تجهیزات آشپزخانه و جهیزیه مدرن',
    subtitle: 'از اسپرسوساز و همزن استیل تا سرویس‌های گرانیتی — آرامش و زیبایی در قلب خانه',
    ctaLabel: 'مشاهده محصولات',
    targetCategory: 'kitchen-electric',
    image: heroKitchenImg,
    gradientBg: 'from-[#1c1717] via-[#2b1a19] to-[#451515]',
  },
  {
    id: 'slide-espresso',
    eyebrow: 'کافه خانگی شما',
    title: 'اسپرسوساز نیمه‌صنعتی ۲۰ بار',
    subtitle: 'بدنه تمام استیل برس‌خورده، پرتافیلتر حرفه‌ای و نازل بخار برای قهوه صبحگاهی بی‌نقص',
    ctaLabel: 'بررسی اسپرسوساز',
    targetProductId: 'kz-espresso-barista',
    image: espressoMakerImg,
    gradientBg: 'from-[#1c1717] via-[#261d1b] to-[#3f1616]',
  },
  {
    id: 'slide-cookware',
    eyebrow: 'پخت‌وپز سالم و ماندگار',
    title: 'سرویس‌های قابلمه گرانیتی و چدنی',
    subtitle: 'پخش حرارت یکنواخت، روکش نچسب مقاوم و طراحی زیبا برای آشپزی روزانه خانواده و جهیزیه',
    ctaLabel: 'مشاهده ظروف پخت‌وپز',
    targetCategory: 'cookware',
    image: cookwareSetImg,
    gradientBg: 'from-[#1c1717] via-[#24201f] to-[#3b1818]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-electric',
    tag: 'برقی آشپزخانه',
    title: 'همزن، سرخ‌کن و اسپرسوساز',
    subtitle: 'کاربردی برای آشپزی روزمره',
    categoryId: 'kitchen-electric',
    image: airFryerImg,
    surfaceGradient: 'from-[#1c1717] via-[#2b1f1e] to-[#681818]',
  },
  {
    id: 'quad-cookware',
    tag: 'ظروف پخت‌وپز',
    title: 'سرویس قابلمه گرانیتی و چدن',
    subtitle: 'مناسب خانه و جهیزیه',
    categoryId: 'cookware',
    image: cookwareSetImg,
    surfaceGradient: 'from-[#221c1b] via-[#322725] to-[#54211d]',
  },
  {
    id: 'quad-cleaning',
    tag: 'نظافت و مراقبت',
    title: 'جاروبرقی بی‌سیم و اتوبخار',
    subtitle: 'سرعت و راحتی در خانه',
    categoryId: 'cleaning-care',
    image: vacuumCleanerImg,
    surfaceGradient: 'from-[#1c1717] via-[#27272a] to-[#4c1919]',
  },
  {
    id: 'quad-serving',
    tag: 'چای و پذیرایی',
    title: 'کتری برقی و سرویس قاشق',
    subtitle: 'چیدمان شکیل میز مهمانی',
    categoryId: 'serving-tea',
    image: electricKettleSvg,
    surfaceGradient: 'from-[#201918] via-[#2d2422] to-[#5e1919]',
  },
];

export const SHOWCASE_COLLECTIONS_ROW_1: ShowcaseCollection[] = [
  { id: 'c-dowry', name: 'پکیج جهیزیه', subtitle: 'چیدمان کامل آشپزخانه نو' },
  { id: 'c-coffee', name: 'کافه خانگی', subtitle: 'اسپرسوساز و آسیاب قهوه' },
  { id: 'c-granite', name: 'ظروف گرانیتی', subtitle: 'سرویس‌های ۱۰ و ۱۴ پارچه' },
  { id: 'c-baking', name: 'شیرینی‌پزی', subtitle: 'همزن‌های کاسه‌دار سیاره‌ای' },
  { id: 'c-airfryer', name: 'پخت کم‌روغن', subtitle: 'سرخ‌کن‌های دیجیتال پنجره‌دار' },
  { id: 'c-cleaning', name: 'نظافت بی‌سیم', subtitle: 'جاروشارژی و فیلتر HEPA' },
];

export const SHOWCASE_COLLECTIONS_ROW_2: ShowcaseCollection[] = [
  { id: 'c-tea', name: 'چای و دمنوش', subtitle: 'کتری استیل دماسنج‌دار' },
  { id: 'c-castiron', name: 'ظروف چدنی', subtitle: 'لعاب‌دار مناسب اجاق و فر' },
  { id: 'c-cutlery', name: 'سرو و پذیرایی', subtitle: 'قاشق و چنگال استیل ۱۸/۱۰' },
  { id: 'c-ironing', name: 'مراقبت لباس', subtitle: 'اتو بخار کفی سرامیکی' },
  { id: 'c-aircare', name: 'هوای پاک خانه', subtitle: 'تصفیه هوای کم‌صدا' },
  { id: 'c-pantry', name: 'نظم‌دهی کابینت', subtitle: 'بانکه‌های شیشه‌ای درب چوبی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-electric',
    title: 'لوازم برقی و آماده‌سازی غذا',
    subtitle: 'همزن کاسه‌دار، اسپرسوساز و مخلوط‌کن پارچ شیشه‌ای',
    categoryId: 'kitchen-electric',
    image: standMixerImg,
  },
  {
    id: 'spot-cookware',
    title: 'ظروف پخت‌وپز و ست جهیزیه',
    subtitle: 'سرویس قابلمه گرانیتی چندلایه و قابلمه‌های چدنی',
    categoryId: 'cookware',
    image: cookwareSetImg,
  },
];
