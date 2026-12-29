import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/header', {
  home: (name: string) => `${name} home`,
  yourTools: 'أدواتك',
  favorites: 'المفضلة',
  recent: 'الأخيرة',
  // The link to the repository. Its name is always the whole phrase; what is drawn of it grows
  // with the screen: the mark alone, then "Star", then "Star on GitHub".
  starOnGitHub: 'Star on GitHub',
  star: 'Star',
  onGitHub: 'on GitHub',
  starTitle: (name: string) => `Star ${name} on GitHub (opens in a new tab)`,
  categories: 'الأقسام',
  switchBetweenLightAndDark: 'بدّل بين الوضع الفاتح والغامق',
  switchTheme: 'تبديل المظهر',
  ctrl: 'Ctrl',
  searchPlaceholder: 'ابحث عن أداة…',
  searchLabel: 'ابحث في الأدوات',
  paletteSearchPlaceholder: 'ابحث: دمج PDF، JSON، تصغير صورة…',
  closeSearch: 'إغلاق البحث',
  esc: 'esc',
  searchCouldNotLoad: 'تعذّر تحميل البحث. تحقّق من الاتصال وحاول مرة أخرى.',
});
