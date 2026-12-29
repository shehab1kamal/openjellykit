/**
 * The one place category metadata lives.
 *
 * The ids are a fixed contract: tool folders and routes all key off
 * them. Do not rename, add or remove ids. This file is pure data with no imports
 * so build scripts can load it directly.
 */

export const CATEGORY_IDS = [
  'pdf',
  'image',
  'media',
  'code',
  'data',
  'text',
  'design',
  'calc',
  'security',
  'business',
  'social',
  'files',
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export type Category = {
  id: CategoryId;
  /** Full name, e.g. "PDF & Documents". */
  name: string;
  /** Compact label for navigation. */
  short: string;
  /**
   * What the category's tools are called in a page title, e.g. "PDF Tools". It goes between a
   * tool's title and the site name when the title alone is too short for search results.
   */
  label: string;
  /** The category page's own title, before the site name. */
  pageTitle: string;
  /** One line shown in listings. */
  blurb: string;
  /** A paragraph for the category page and its meta description: 100 to 160 characters. */
  description: string;
  /** Hue (0-360, OKLCH) used for the category's accent mark. */
  hue: number;
};

export const categories: readonly Category[] = [
  {
    id: 'pdf',
    name: 'PDF والمستندات',
    short: 'PDF',
    label: 'أدوات PDF',
    pageTitle: 'أدوات PDF: دمج وتقسيم وضغط وتحويل',
    blurb: 'دمج المستندات وتقسيمها وترتيبها وضغطها وتحويلها.',
    description:
      'اعمل على ملفات PDF ومستندات المكتب دون إرسالها إلى أي مكان: ادمج الملفات، واستخرج الصفحات، وغيّر الصيغ، ورتّب الممسوح ضوئياً داخل هذه النافذة.',
    hue: 18,
  },
  {
    id: 'image',
    name: 'الصور',
    short: 'صور',
    label: 'أدوات الصور',
    pageTitle: 'أدوات الصور: تصغير وتحويل وضغط وتحرير',
    blurb: 'تصغير الصور وتحويلها وضغطها وتحريرها.',
    description:
      'غيّر مقاس الصور واقتطعها وحوّلها واضغطها. تُفكّ الصور وتُعاد معالجتها على جهازك، فلا تخرج الأصلية من عندك.',
    hue: 325,
  },
  {
    id: 'media',
    name: 'الصوت والفيديو',
    short: 'صوت وفيديو',
    label: 'أدوات الصوت والفيديو',
    pageTitle: 'أدوات الصوت والفيديو: قص وتحويل واستخراج',
    blurb: 'قص المقاطع وتحويلها واستخراج المسارات منها.',
    description:
      'اقتطع المقاطع وغيّر الصيغ واستخرج المسارات من الصوت والفيديو. يفكّ المتصفح الوسائط بنفسه، فلا طابور رفع تنتظره.',
    hue: 285,
  },
  {
    id: 'code',
    name: 'المطوّرون',
    short: 'برمجة',
    label: 'أدوات المطوّرين',
    pageTitle: 'أدوات المطوّرين: تنسيق وترميز وفك ترميز واختبار',
    blurb: 'تنسيق وترميز وفك ترميز واختبار وفحص.',
    description:
      'منسّقات ومرمّزات وأدوات فك ترميز واختبار وفحص لمن يكتبون البرمجيات، آمنة على المفاتيح وبيانات الإنتاج لأن شيئاً لا يُرسل.',
    hue: 255,
  },
  {
    id: 'data',
    name: 'البيانات والجداول',
    short: 'بيانات',
    label: 'أدوات البيانات',
    pageTitle: 'أدوات البيانات: تحويل وتنظيف CSV وJSON وYAML وXML',
    blurb: 'تحويل وتنظيف CSV وJSON وYAML وXML والجداول.',
    description:
      'حوّل بين الصيغ الجدولية والمهيكلة، ونظّف البيانات أو رتّبها أو أعد تشكيلها. التحليل يجري على جهازك، فتبقى سجلات العملاء خاصة.',
    hue: 215,
  },
  {
    id: 'text',
    name: 'النصوص والكتابة',
    short: 'نصوص',
    label: 'أدوات النصوص',
    pageTitle: 'أدوات النصوص: عدّ ومقارنة وتنظيف وتحويل',
    blurb: 'عدّ النصوص ومقارنتها وتنظيفها وتحويلها.',
    description:
      'اعدد الكلمات، وقارن المسوّدات، وغيّر حالة الأحرف، ورتّب نصاً غير منظم. مفيدة للكتّاب والمحرّرين ولكل من يلصق نصاً بين التطبيقات.',
    hue: 190,
  },
  {
    id: 'design',
    name: 'التصميم والألوان',
    short: 'تصميم',
    label: 'أدوات التصميم',
    pageTitle: 'أدوات التصميم: ألوان وتدرّجات ولوحات وCSS',
    blurb: 'ألوان وتدرّجات ولوحات وأدوات CSS.',
    description:
      'حوّل الألوان وابنِ التدرّجات واللوحات وأنشئ CSS جاهزاً للصق في مشروعك. تتحدّث المعاينة أثناء تحريك أدوات التحكم.',
    hue: 160,
  },
  {
    id: 'calc',
    name: 'الحاسبات والمحوّلات',
    short: 'حاسبات',
    label: 'الحاسبات',
    pageTitle: 'حاسبات ومحوّلات للوحدات والتواريخ والحساب',
    blurb: 'وحدات وتواريخ ونِسب وحساب يومي.',
    description:
      'إجابات سريعة للوحدات والتواريخ والنِسب والحساب اليومي. تحفظ كل حاسبة مدخلاتها في عنوان الصفحة، فيمكن مشاركة النتيجة كرابط.',
    hue: 130,
  },
  {
    id: 'security',
    name: 'الأمان والخصوصية',
    short: 'أمان',
    label: 'أدوات الأمان',
    pageTitle: 'أدوات الأمان: كلمات مرور وبصمات ومفاتيح ومشاركة',
    blurb: 'كلمات مرور وبصمات ومفاتيح ومشاركة آمنة.',
    description:
      'أنشئ كلمات المرور واحسب البصمات وافحص بيانات الدخول. تُولَّد الأسرار من مصدر العشوائية المشفّر في المتصفح ولا تغادر هذه الصفحة.',
    hue: 95,
  },
  {
    id: 'business',
    name: 'الأعمال والمال',
    short: 'أعمال',
    label: 'أدوات الأعمال',
    pageTitle: 'أدوات الأعمال: قروض وفواتير وهوامش وتخطيط',
    blurb: 'قروض وفواتير وهوامش وتخطيط.',
    description:
      'حاسبات ومنشئات مستندات لإدارة عمل أو ميزانية منزل: الأقساط والهوامش والفواتير وغيرها، وأرقامها تبقى على جهازك.',
    hue: 70,
  },
  {
    id: 'social',
    name: 'التواصل والتسويق',
    short: 'تواصل',
    label: 'أدوات التواصل الاجتماعي',
    pageTitle: 'أدوات التواصل الاجتماعي: صور منشورات ورموز QR وروابط',
    blurb: 'صور منشورات ورموز QR وروابط ومعاينات.',
    description:
      'جهّز الصور بالمقاس المناسب لكل شبكة، واصنع رموز QR وابنِ المواد الصغيرة التي تحتاجها الحملات، دون تسليم عملك لطرف ثالث.',
    hue: 45,
  },
  {
    id: 'files',
    name: 'الملفات والأرشيفات',
    short: 'ملفات',
    label: 'أدوات الملفات',
    pageTitle: 'أدوات الملفات: ضغط وفك ضغط وإعادة تسمية وفحص',
    blurb: 'ضغط وفك ضغط وإعادة تسمية وفحص الملفات.',
    description:
      'أنشئ الأرشيفات وافتحها، وافحص محتويات الملفات، وتعامل مع دفعات منها. كل شيء يُقرأ من القرص إلى الذاكرة ويُكتب مرة أخرى كتنزيل.',
    hue: 350,
  },
];

const byId = new Map<string, Category>(categories.map((category) => [category.id, category]));

/**
 * Hue per category id. Server pages pass this to client components that only
 * need the colour, so those components do not import this whole file.
 */
export const categoryHues: Readonly<Record<string, number>> = Object.fromEntries(
  categories.map((category) => [category.id, category.hue]),
);

export function isCategoryId(value: string): value is CategoryId {
  return byId.has(value);
}

export function getCategory(id: CategoryId): Category {
  const category = byId.get(id);
  if (!category) throw new Error(`Unknown category "${id}"`);
  return category;
}
