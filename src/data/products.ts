import type { CategoryId } from './categories';

import espressoMakerImg from '../assets/images/product_espresso_maker_1796136247609.jpg';
import standMixerImg from '../assets/images/product_stand_mixer_1796136248206.jpg';
import airFryerImg from '../assets/images/product_air_fryer_1796136249138.jpg';
import cookwareSetImg from '../assets/images/product_cookware_set_1796136248914.jpg';
import vacuumCleanerImg from '../assets/images/product_vacuum_cleaner_1796136249882.jpg';
import electricKettleSvg from '../assets/images/product_electric_kettle.svg';
import blenderJarSvg from '../assets/images/product_blender_jar.svg';
import steamIronSvg from '../assets/images/product_steam_iron.svg';
import cutlerySetSvg from '../assets/images/product_cutlery_set.svg';
import castIronPotSvg from '../assets/images/product_cast_iron_pot.svg';
import airPurifierSvg from '../assets/images/product_air_purifier.svg';
import pantryJarsSvg from '../assets/images/product_pantry_jars.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  modelLabel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'kz-espresso-barista',
    title: 'اسپرسوساز نیمه‌صنعتی استیل خانه زیبا مدل باریستا ۲۰ بار',
    modelLabel: 'مدل نمونه · فشار بخار ۲۰ بار',
    brandName: 'خانه زیبا',
    categoryId: 'kitchen-electric',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: espressoMakerImg,
    gallery: [espressoMakerImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'اسپرسوساز خانگی با بدنه استیل برس‌خورده، فشار پمپ ۲۰ بار، نازل بخار چرخشی و سینی گرم‌کن فنجان.',
    fullDescription:
      'این مدل نمونه برای نمایش کامل تجربه انتخاب ظرفیت مخزن و رنگ بدنه در بخش لوازم برقی آشپزخانه خانه زیبا طراحی شده است. فشارسنج آنالوگ، پرتافیلتر حرفه‌ای و نازل فوم‌گیر شیر از ویژگی‌های شاخص این نمونه محسوب می‌شوند.',
    variants: [
      {
        id: 'esp-steel-18',
        label: 'استیل برس‌خورده · مخزن ۱.۸ لیتر',
        colorName: 'استیل برس‌خورده',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'ظرفیت مخزن و فشار',
        optionValue: 'مخزن ۱.۸ لیتر · ۲۰ بار',
        price: 16800000,
        originalPrice: 18500000,
        stock: 8,
        image: espressoMakerImg,
      },
      {
        id: 'esp-charcoal-18',
        label: 'مشکی مات · مخزن ۱.۸ لیتر',
        colorName: 'مشکی مات',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت مخزن و فشار',
        optionValue: 'مخزن ۱.۸ لیتر · ۲۰ بار',
        price: 17200000,
        originalPrice: 18900000,
        stock: 4,
        image: espressoMakerImg,
      },
      {
        id: 'esp-steel-15',
        label: 'استیل برس‌خورده · مخزن ۱.۵ لیتر',
        colorName: 'استیل برس‌خورده',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'ظرفیت مخزن و فشار',
        optionValue: 'مخزن ۱.۵ لیتر · ۱۵ بار',
        price: 13900000,
        stock: 0,
        image: espressoMakerImg,
      },
    ],
    specs: [
      { label: 'فشار بخار پمپ', value: '۲۰ بار (نمونه آزمایشگاهی)' },
      { label: 'توان مصرفی', value: '۱۳۵۰ وات با سیستم گرمایش سریع ترموبلاک' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ برس‌خورده و دستگیره چوب گردو' },
      { label: 'ظرفیت مخزن آب', value: '۱.۸ لیتر قابل جدا شدن و شستشو' },
      { label: 'اقلام همراه نمونه', value: 'پرتافیلتر دوخروجی، تمپر استیل، بسکت تک و دبل' },
    ],
    faqs: [
      {
        question: 'آیا این دستگاه مناسب جهیزیه و استفاده روزانه خانواده است؟',
        answer: 'بله، طراحی کلاسیک استیل و قابلیت تهیه هم‌زمان اسپرسو، کاپوچینو و لاته آن را به گزینه‌ای کاربردی برای آشپزخانه و جهیزیه تبدیل می‌کند.',
      },
      {
        question: 'اطلاعات و قیمت‌های نمایش داده‌شده قطعی هستند؟',
        answer: 'این صفحه پیش‌نمایش طراحی فروشگاه است و مشخصات، قیمت و موجودی به‌صورت نمونه درج شده‌اند.',
      },
    ],
  },
  {
    id: 'kz-stand-mixer-pro',
    title: 'همزن کاسه‌دار سیاره‌ای ۱۲۰۰ وات کاسه استیل',
    modelLabel: 'مدل نمونه · ۶ سرعته پالس‌دار',
    brandName: 'خانه زیبا',
    categoryId: 'kitchen-electric',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: standMixerImg,
    gallery: [standMixerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'همزن ایستاده قدرتمند با کاسه استیل ضدزنگ، حرکت چرخشی سیاره‌ای و ۳ سری همزن، خمیرزن و لیسک.',
    fullDescription:
      'همزن کاسه‌دار سیاره‌ای برای تهیه انواع خمیر نان، کیک، خامه‌کشی و شیرینی‌پزی خانگی طراحی شده است. بدنه فلزی با ثبات بالا و پایه‌های ضدلغزش هنگام کار با دور تند لرزش دستگاه را به حداقل می‌رساند.',
    variants: [
      {
        id: 'mix-silver-5l',
        label: 'نقره‌ای مرواریدی · کاسه ۵ لیتر',
        colorName: 'نقره‌ای مرواریدی',
        colorHex: '#d4d4d8',
        optionGroupLabel: 'ظرفیت کاسه و توان',
        optionValue: 'کاسه ۵ لیتر · ۱۲۰۰ وات',
        price: 12400000,
        originalPrice: 13800000,
        stock: 10,
        image: standMixerImg,
      },
      {
        id: 'mix-pearl-65l',
        label: 'سفید صدفی · کاسه ۶.۵ لیتر',
        colorName: 'سفید صدفی',
        colorHex: '#f4f4f5',
        optionGroupLabel: 'ظرفیت کاسه و توان',
        optionValue: 'کاسه ۶.۵ لیتر · ۱۴۰۰ وات',
        price: 14600000,
        stock: 5,
        image: standMixerImg,
      },
    ],
    specs: [
      { label: 'توان موتور', value: '۱۲۰۰ تا ۱۴۰۰ وات بسته به مدل انتخابی' },
      { label: 'جنس کاسه', value: 'استیل ضدزنگ ۳۰۴ با دسته ارگونومیک' },
      { label: 'تنظیمات سرعت', value: '۶ سرعته + حالت لحظه‌ای (Pulse)' },
      { label: 'سری‌های همراه', value: 'همزن بالونی، خمیرزن قلاب، همزن تخت' },
    ],
    faqs: [
      {
        question: 'کاسه استیل دستگاه در ماشین ظرفشویی قابل شستشو است؟',
        answer: 'بله، کاسه و سری همزن استیل به‌راحتی جدا شده و قابل شستشو هستند.',
      },
    ],
  },
  {
    id: 'kz-air-fryer-glass',
    title: 'سرخ‌کن بدون روغن دیجیتال پنجره‌دار ۶.۵ لیتری',
    modelLabel: 'مدل نمونه · پنل لمسی ۸ برنامه',
    brandName: 'خانه زیبا',
    categoryId: 'kitchen-electric',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: airFryerImg,
    gallery: [airFryerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سرخ‌کن هواپز با پنجره شیشه‌ای و چراغ داخلی، ۸ برنامه پخت پیش‌فرض و سبد نچسب قابل شستشو.',
    fullDescription:
      'با گردش هوای داغ ۳۶۰ درجه و پنجره شفاف جلو، بدون نیاز به باز کردن مداوم سبد می‌توانید مراحل برشته‌شدن غذا را مشاهده کنید و با حداقل روغن غذایی سالم برای خانواده آماده کنید.',
    variants: [
      {
        id: 'af-65-black',
        label: 'مشکی استیل · ۶.۵ لیتر',
        colorName: 'مشکی استیل',
        colorHex: '#27272a',
        optionGroupLabel: 'ظرفیت سبد',
        optionValue: '۶.۵ لیتر · پنجره‌دار',
        price: 7850000,
        originalPrice: 8900000,
        stock: 14,
        image: airFryerImg,
      },
      {
        id: 'af-80-silver',
        label: 'نوک‌مدادی · ۸ لیتر خانوادگی',
        colorName: 'نوک‌مدادی',
        colorHex: '#52525b',
        optionGroupLabel: 'ظرفیت سبد',
        optionValue: '۸ لیتر · دو المنته',
        price: 9400000,
        stock: 6,
        image: airFryerImg,
      },
    ],
    specs: [
      { label: 'بازه دمایی', value: '۸۰ تا ۲۰۰ درجه سانتی‌گراد' },
      { label: 'تایمر دیجیتال', value: 'تا ۶۰ دقیقه با خاموشی خودکار' },
      { label: 'پوشش داخلی سبد', value: 'نچسب بدون PFOA با توری جداشونده' },
      { label: 'توان گرمایشی', value: '۱۷۰۰ وات' },
    ],
    faqs: [
      {
        question: 'ظرفیت ۶.۵ لیتر برای چند نفر مناسب است؟',
        answer: 'معمولاً برای خانواده‌های ۳ تا ۵ نفره پاسخگوی وعده‌های روزانه است؛ برای مهمانی‌ها نسخه ۸ لیتری پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'kz-cookware-granite-10',
    title: 'سرویس قابلمه و تابه ۱۰ پارچه گرانیتی دسته چوبی',
    modelLabel: 'مدل نمونه · پوشش نچسب چندلایه',
    brandName: 'خانه زیبا',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: cookwareSetImg,
    gallery: [cookwareSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پکیج جهیزیه',
    bestSellerRank: 4,
    shortDescription:
      'سرویس پخت‌وپز با بدنه آلومینیوم دایکست، پوشش گرانیتی مقاوم، درب پیرکس سوپاپ‌دار و دستگیره طرح چوب.',
    fullDescription:
      'سرویس قابلمه ۱۰ پارچه گرانیتی یکی از محبوب‌ترین انتخاب‌ها برای جهیزیه و نوسازی آشپزخانه است. کف ضخیم پخش حرارت یکنواخت را تضمین کرده و مانع سوختن یا چسبیدن غذا می‌شود.',
    variants: [
      {
        id: 'cook-10-charcoal',
        label: 'گرانیت طوسی سنگی · ۱۰ پارچه',
        colorName: 'طوسی سنگی',
        colorHex: '#57534e',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۰ پارچه استاندارد',
        price: 6900000,
        originalPrice: 7900000,
        stock: 11,
        image: cookwareSetImg,
      },
      {
        id: 'cook-14-sand',
        label: 'کرم شنی · ۱۴ پارچه کامل جهیزیه',
        colorName: 'کرم شنی',
        colorHex: '#d6cfc7',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: '۱۴ پارچه جهیزیه',
        price: 9200000,
        stock: 5,
        image: cookwareSetImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آلومینیوم دایکست با ضخامت دیواره ۴ میلی‌متر' },
      { label: 'سایز قابلمه‌ها (۱۰ پارچه)', value: '۲۰، ۲۴ و ۲۸ سانتی‌متر + شیرجوش و تابه ۲۸' },
      { label: 'جنس درب', value: 'شیشه سکوریت مقاوم در برابر حرارت با سوپاپ بخار' },
      { label: 'سازگاری با اجاق', value: 'مناسب اجاق گازی، برقی و سرامیکی' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری از روکش گرانیتی چیست؟',
        answer: 'استفاده از قاشق چوبی یا سیلیکونی و شستشو با اسفنج نرم پس از خنک شدن ظرف، عمر پوشش نچسب را افزایش می‌دهد.',
      },
    ],
  },
  {
    id: 'kz-cordless-vacuum-v8',
    title: 'جاروبرقی شارژی ایستاده بی‌سیم ۶۰۰ وات فیلتر HEPA',
    modelLabel: 'مدل نمونه · باتری لیتیومی جداشونده',
    brandName: 'خانه زیبا',
    categoryId: 'cleaning-care',
    categoryLabel: 'نظافت و مراقبت منزل',
    image: vacuumCleanerImg,
    gallery: [vacuumCleanerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'جاروبرقی سبک و بی‌سیم با مکش سایکلون، نمایشگر دیجیتال شارژ و سری توربو مخصوص فرش و پارکت.',
    fullDescription:
      'جاروبرقی ایستاده شارژی بدون نیاز به سیم و کیسه، نظافت روزانه خانه، زیر مبل‌ها و داخل خودرو را سریع و بی‌دردسر می‌کند. مخزن شفاف زباله با یک دکمه تخلیه می‌شود.',
    variants: [
      {
        id: 'vac-std-titanium',
        label: 'تیتانیوم خاکستری · پکیج پایه',
        colorName: 'تیتانیوم خاکستری',
        colorHex: '#64748b',
        optionGroupLabel: 'پکیج و متعلقات',
        optionValue: 'نسخه پایه با ۲ سری',
        price: 11500000,
        originalPrice: 12900000,
        stock: 7,
        image: vacuumCleanerImg,
      },
      {
        id: 'vac-pro-titanium',
        label: 'تیتانیوم خاکستری · پکیج کامل با پایه',
        colorName: 'تیتانیوم و نقره‌ای',
        colorHex: '#94a3b8',
        optionGroupLabel: 'پکیج و متعلقات',
        optionValue: 'پکیج کامل + پایه دیواری',
        price: 13200000,
        stock: 4,
        image: vacuumCleanerImg,
      },
    ],
    specs: [
      { label: 'نوع فیلتراسیون', value: 'فیلتر ۵ مرحله‌ای با HEPA قابل شستشو' },
      { label: 'زمان کارکرد باتری', value: 'تا ۴۵ دقیقه در حالت استاندارد (۲۰ دقیقه توربو)' },
      { label: 'حجم مخزن گردوغبار', value: '۰.۶۵ لیتر بدون کیسه' },
      { label: 'وزن بدنه اصلی', value: '۲.۴ کیلوگرم' },
    ],
    faqs: [
      {
        question: 'آیا باتری دستگاه پس از چند سال قابل تعویض است؟',
        answer: 'بله، باتری این مدل به‌صورت خشابی طراحی شده و به‌آسانی جدا می‌شود.',
      },
    ],
  },
  {
    id: 'kz-kettle-steel',
    title: 'کتری برقی استیل دماسنج‌دار ۱.۷ لیتری قطع‌کن خودکار',
    modelLabel: 'مدل نمونه · المنت مخفی ۲۲۰۰ وات',
    brandName: 'خانه زیبا',
    categoryId: 'serving-tea',
    categoryLabel: 'چای، سرو و پذیرایی',
    image: electricKettleSvg,
    gallery: [electricKettleSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کتری برقی با دماسنج عقربه‌ای روی بدنه، پایه چرخان ۳۶۰ درجه و فیلتر رسوب‌گیر استیل.',
    fullDescription:
      'کتری برقی دماسنج‌دار برای دم‌آوری دقیق انواع چای سیاه، چای سبز و دمنوش‌های گیاهی در دمای استاندارد طراحی شده است و با جوش آمدن آب به‌صورت خودکار خاموش می‌شود.',
    variants: [
      {
        id: 'kettle-steel-std',
        label: 'استیل مات · ۱.۷ لیتر',
        colorName: 'استیل مات',
        colorHex: '#a1a1aa',
        optionGroupLabel: 'رنگ و ظرفیت',
        optionValue: '۱.۷ لیتر استیل',
        price: 2650000,
        originalPrice: 2980000,
        stock: 18,
        image: electricKettleSvg,
      },
      {
        id: 'kettle-black-std',
        label: 'مشکی مات · ۱.۷ لیتر',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'رنگ و ظرفیت',
        optionValue: '۱.۷ لیتر مشکی',
        price: 2790000,
        stock: 9,
        image: electricKettleSvg,
      },
    ],
    specs: [
      { label: 'ظرفیت مخزن', value: '۱.۷ لیتر با نشانگر سطح آب' },
      { label: 'جنس بدنه داخلی', value: 'تمام استیل ۳۰۴ بهداشتی' },
      { label: 'ایمنی', value: 'خاموشی خودکار هنگام جوش و محافظت در برابر بی‌آبی' },
    ],
    faqs: [
      {
        question: 'نحوه رسوب‌زدایی کتری استیل چگونه است؟',
        answer: 'می‌توانید ماهی یک‌بار مقداری آب و سرکه سفید یا جوهر لیمو داخل کتری بجوشانید و سپس با آب تمیز آبکشی کنید.',
      },
    ],
  },
  {
    id: 'kz-blender-pro',
    title: 'مخلوط‌کن و آسیاب دوکاره پارچ شیشه‌ای ۱۰۰۰ وات',
    modelLabel: 'مدل نمونه · تیغه ۶ پره یخ‌شکن',
    brandName: 'خانه زیبا',
    categoryId: 'kitchen-electric',
    categoryLabel: 'لوازم برقی آشپزخانه',
    image: blenderJarSvg,
    gallery: [blenderJarSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مخلوط‌کن پرقدرت با پارچ شیشه‌ای نشکن ۱.۵ لیتری، پیچ تنظیم سرعت و قابلیت خرد کردن یخ.',
    fullDescription:
      'این دستگاه با پارچ شیشه‌ای ضخیم بدون جذب بو و رنگ مواد غذایی، برای تهیه اسموتی، سوپ، سس و پودر کردن ادویه و قهوه (با مخزن آسیاب) کاربرد دارد.',
    variants: [
      {
        id: 'blend-1000-std',
        label: 'مشکی و استیل · ۱.۵ لیتر',
        colorName: 'مشکی و استیل',
        colorHex: '#27272a',
        optionGroupLabel: 'مشخصات پایه',
        optionValue: '۱۰۰۰ وات · پارچ ۱.۵ لیتر',
        price: 4950000,
        originalPrice: 5500000,
        stock: 15,
        image: blenderJarSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچ', value: 'شیشه پیرکس ضخیم ۱.۵ لیتری' },
      { label: 'تیغه', value: '۶ پره استیل ضدزنگ قابل جدا شدن' },
      { label: 'توان موتور', value: '۱۰۰۰ وات همراه با عملکرد یخ‌شکن' },
    ],
    faqs: [
      {
        question: 'آیا برای تهیه اسموتی یخی مناسب است؟',
        answer: 'بله، حالت پالس و تیغه‌های ۶ پره این مدل نمونه برای خرد کردن تکه‌های یخ طراحی شده‌اند.',
      },
    ],
  },
  {
    id: 'kz-steam-iron',
    title: 'اتو بخار سرامیکی ۲۸۰۰ وات ضدچکه و رسوب‌زدای خودکار',
    modelLabel: 'مدل نمونه · بخاردهی پیوسته و عمودی',
    brandName: 'خانه زیبا',
    categoryId: 'cleaning-care',
    categoryLabel: 'نظافت و مراقبت منزل',
    image: steamIronSvg,
    gallery: [steamIronSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'اتوبخار سبک با کفی سرامیکی روان، سیستم قطع خودکار ایمنی و مخزن ۳۵۰ میلی‌لیتری.',
    fullDescription:
      'کفی سرامیکی مقاوم در برابر خط‌وخوش حرکتی روان روی انواع پارچه‌های نخی، کتان و حریر ایجاد می‌کند و سیستم ضدچکه مانع لکه‌شدن لباس در دماهای پایین می‌شود.',
    variants: [
      {
        id: 'iron-navy-std',
        label: 'سفید و سرمه‌ای · کفی سرامیک',
        colorName: 'سفید و سرمه‌ای',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'مشخصات فنی',
        optionValue: '۲۸۰۰ وات · مخزن ۳۵۰ml',
        price: 3450000,
        stock: 12,
        image: steamIronSvg,
      },
    ],
    specs: [
      { label: 'توان مصرفی', value: '۲۸۰۰ وات گرمایش سریع' },
      { label: 'جنس کفی', value: 'سرامیک چندلایه ضدخش' },
      { label: 'امکانات ایمنی', value: 'خاموشی خودکار در حالت افقی و عمودی' },
    ],
    faqs: [
      {
        question: 'آیا برای بخاردهی عمودی پرده و کت قابل استفاده است؟',
        answer: 'بله، قابلیت بخار لحظه‌ای عمودی برای مرتب‌کردن لباس‌های آویزان و پرده‌ها تعبیه شده است.',
      },
    ],
  },
  {
    id: 'kz-cutlery-24pc',
    title: 'سرویس قاشق و چنگال ۲۴ پارچه ۶ نفره استیل ۱۸/۱۰',
    modelLabel: 'مدل نمونه · ضخامت ۳.۵ میلی‌متر',
    brandName: 'خانه زیبا',
    categoryId: 'serving-tea',
    categoryLabel: 'چای، سرو و پذیرایی',
    image: cutlerySetSvg,
    gallery: [cutlerySetSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'سرویس ۶ نفره شامل قاشق و چنگال غذاخوری، کارد میوه‌خوری و قاشق چای‌خوری با جعبه کادویی.',
    fullDescription:
      'طراحی متعادل و دسته خوش‌دست این سرویس، آن را برای استفاده روزمره خانواده و همچنین چیدمان میز مهمانی و جهیزیه کاملاً مناسب می‌سازد.',
    variants: [
      {
        id: 'cutlery-silver',
        label: 'استیل نقره‌ای براق · ۲۴ پارچه',
        colorName: 'نقره‌ای براق',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'روکش و تعداد',
        optionValue: '۲۴ پارچه استیل براق',
        price: 2950000,
        originalPrice: 3400000,
        stock: 20,
        image: cutlerySetSvg,
      },
      {
        id: 'cutlery-champagne',
        label: 'طلایی شامپاینی مات · ۲۴ پارچه',
        colorName: 'شامپاینی مات',
        colorHex: '#c5a880',
        optionGroupLabel: 'روکش و تعداد',
        optionValue: '۲۴ پارچه شامپاینی مات',
        price: 3450000,
        stock: 7,
        image: cutlerySetSvg,
      },
    ],
    specs: [
      { label: 'آلیاژ ساخت', value: 'استیل ضدزنگ نگیر ۱۸/۱۰' },
      { label: 'محتویات بسته', value: '۶ قاشق، ۶ چنگال، ۶ کارد و ۶ قاشق چای‌خوری' },
      { label: 'شستشو', value: 'قابل شستشو در ماشین ظرفشویی (پیشنهاد برنامه ملایم برای مدل رنگی)' },
    ],
    faqs: [],
  },
  {
    id: 'kz-cast-iron-pot',
    title: 'قابلمه چدنی لعاب‌دار ۲۴ سانتی‌متری مناسب شعله و فر',
    modelLabel: 'مدل نمونه · ظرفیت ۴.۲ لیتر',
    brandName: 'خانه زیبا',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: castIronPotSvg,
    gallery: [castIronPotSvg],
    hasVariants: true,
    shortDescription:
      'قابلمه چدنی سنگین با لعاب سرامیکی چندلایه و دستگیره درب برنجی مقاوم در برابر حرارت فر.',
    fullDescription:
      'قابلمه‌های چدنی لعاب‌دار حرارت را برای ساعت‌ها یکنواخت نگه می‌دارند و برای پخت آرام خورش‌ها، برنج، خوراک گوشت و نان خانگی در فر ایده‌آل هستند.',
    variants: [
      {
        id: 'cast-ruby-24',
        label: 'قرمز یاقوتی · قطر ۲۴ سانتی‌متر',
        colorName: 'قرمز یاقوتی',
        colorHex: '#dc2626',
        optionGroupLabel: 'سایز و ظرفیت',
        optionValue: '۲۴ سانتی‌متر · ۴.۲ لیتر',
        price: 5400000,
        originalPrice: 6100000,
        stock: 6,
        image: castIronPotSvg,
      },
      {
        id: 'cast-olive-28',
        label: 'زیتونی مات · قطر ۲۸ سانتی‌متر',
        colorName: 'زیتونی مات',
        colorHex: '#4d5d43',
        optionGroupLabel: 'سایز و ظرفیت',
        optionValue: '۲۸ سانتی‌متر · ۵.۸ لیتر',
        price: 6500000,
        stock: 3,
        image: castIronPotSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چدن ریخته‌گری‌شده با پوشش لعاب بهداشتی' },
      { label: 'تحمل حرارت در فر', value: 'تا ۲۶۰ درجه سانتی‌گراد' },
      { label: 'وزن تقریبی', value: '۴.۶ کیلوگرم (نسخه ۲۴ سانتی‌متر)' },
    ],
    faqs: [],
  },
  {
    id: 'kz-air-purifier',
    title: 'دستگاه تصفیه هوای خانگی فیلتر HEPA 13 و کربن فعال',
    modelLabel: 'مدل نمونه · حالت خواب کم‌صدا',
    brandName: 'خانه زیبا',
    categoryId: 'home-essentials',
    categoryLabel: 'ملزومات و نظم‌دهنده منزل',
    image: airPurifierSvg,
    gallery: [airPurifierSvg],
    hasVariants: true,
    shortDescription:
      'تصفیه‌کننده هوا با مکش ۳۶۰ درجه، سنسور کیفیت هوا و فیلتر سه‌لایه مناسب اتاق خواب و نشیمن.',
    fullDescription:
      'طراحی استوانه‌ای جمع‌وجور با ورودی هوای ۳۶۰ درجه، گردوغبار معلق، بوهای آشپزخانه و ذرات حساسیت‌زا را جذب کرده و در حالت شب با صدای بسیار کم کار می‌کند.',
    variants: [
      {
        id: 'pur-45m',
        label: 'سفید مات · پوشش تا ۴۵ مترمربع',
        colorName: 'سفید مات',
        colorHex: '#f4f4f5',
        optionGroupLabel: 'پوشش فضا',
        optionValue: 'تا ۴۵ مترمربع · HEPA 13',
        price: 8900000,
        originalPrice: 9800000,
        stock: 9,
        image: airPurifierSvg,
      },
      {
        id: 'pur-70m',
        label: 'سفید مات · پوشش تا ۷۰ مترمربع',
        colorName: 'سفید مات',
        colorHex: '#e4e4e7',
        optionGroupLabel: 'پوشش فضا',
        optionValue: 'تا ۷۰ مترمربع · HEPA 13',
        price: 11800000,
        stock: 4,
        image: airPurifierSvg,
      },
    ],
    specs: [
      { label: 'مراحل فیلتراسیون', value: 'پیش‌فیلتر + HEPA 13 + کربن فعال' },
      { label: 'سطح صدا در حالت خواب', value: '۲۴ دسی‌بل' },
      { label: 'نشانگر', value: 'حلقه نوری تغییررنگ‌دهنده کیفیت هوا' },
    ],
    faqs: [],
  },
  {
    id: 'kz-pantry-organizer',
    title: 'ست ۸ عددی ظروف نظم‌دهنده شیشه‌ای درب چوبی بامبو',
    modelLabel: 'مدل نمونه · شیشه بوروسیلیکات واشر‌دار',
    brandName: 'خانه زیبا',
    categoryId: 'home-essentials',
    categoryLabel: 'ملزومات و نظم‌دهنده منزل',
    image: pantryJarsSvg,
    gallery: [pantryJarsSvg],
    hasVariants: false,
    shortDescription:
      'مجموعه ۸ بانکه شفاف در ۳ سایز کاربردی همراه با واشر سیلیکونی هوابند برای حبوبات، چای و قهوه.',
    fullDescription:
      'با این ست نظم‌دهنده شفاف، فضای کابینت و قفسه‌های آشپزخانه مرتب و یکدست می‌شود و درب‌های چوبی واشر‌دار طراوت مواد خشک را حفظ می‌کنند.',
    variants: [
      {
        id: 'pantry-8pc',
        label: 'شیشه شفاف و بامبو · بسته ۸ عددی',
        colorName: 'شیشه شفاف و چوب طبیعی',
        colorHex: '#b45309',
        optionGroupLabel: 'تعداد و جنس',
        optionValue: '۸ عددی · ۲ تا ۱۸۰۰ml',
        price: 1950000,
        originalPrice: 2300000,
        stock: 22,
        image: pantryJarsSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه بوروسیلیکات شفاف مقاوم' },
      { label: 'جنس درب', value: 'چوب بامبو طبیعی همراه واشر سیلیکونی' },
      { label: 'ترکیب سایزها', value: '۲ عدد بزرگ، ۳ عدد متوسط و ۳ عدد کوچک' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
