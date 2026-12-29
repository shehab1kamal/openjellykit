import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/pinned', {
  yourTools: 'أدواتك',
  favorites: 'المفضلة',
  recent: 'الأخيرة',
  noFavoritesYet: 'لا مفضلة بعد',
  nothingHereYet: 'لا شيء هنا بعد',
  browseTools: 'تصفّح الأدوات',
  openAnyToolAnd:
    'افتح أي أداة واضغط المفضلة لتبقى على بعد نقرة. تُحفظ المفضلة في هذا المتصفح فقط.',
  toolsYouOpenAre:
    'الأدوات التي تفتحها تُدرج هنا لتعود إليها بسرعة. تُحفظ القائمة في هذا المتصفح فقط.',
  removeFavorite: (title: string) => `أزل ${title} من المفضلة`,
  removeRecent: (title: string) => `أزل ${title} من الأدوات الأخيرة`,
  removeAllFavorites: 'أزل كل المفضلة',
  clearRecentTools: 'امسح الأدوات الأخيرة',
});
