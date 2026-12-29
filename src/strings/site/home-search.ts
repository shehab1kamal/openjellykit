import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/home-search', {
  matchingTools: 'أدوات مطابقة',
  searchTools: (toolCount: number) => `ابحث في ${toolCount} أداة`,
  whatDoYouNeedTo: 'ابحث عن أداة، أو أفلت ملفاً',
  clearSearch: 'مسح البحث',
  searchCouldNotLoad: 'تعذّر تحميل البحث. تحقّق من اتصالك وحاول مرة أخرى.',
});
