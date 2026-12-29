import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/home-search', {
  matchingTools: 'أدوات مطابقة',
  searchTools: (toolCount: number) => `ابحث في ${toolCount} أداة`,
  whatDoYouNeedTo: 'ابحث عن أداة، أو أفلت ملفاً',
  clearSearch: 'مسح البحث',
  searchCouldNotLoad: 'Search could not load. Check your connection and try again.',
});
