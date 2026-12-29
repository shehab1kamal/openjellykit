import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/footer', {
  promise: (tagline: string) =>
    `${tagline}. No uploads, no accounts, no ads, no cookies, no third-party trackers: the work happens in this browser tab and the results stay with you.`,
  allCategories: 'كل الأقسام',
  categories: 'الأقسام',
  aboutThisSite: 'عن الموقع',
  site: 'الموقع',
  allTools: 'كل الأدوات',
  about: 'عن الموقع',
  privacy: 'الخصوصية',
  methodology: 'Methodology',
  verify: 'Verify privacy',
  independentBefore: 'Independent project — not affiliated with',
  terms: 'شروط الاستخدام',
  contact: 'تواصل',
  licenses: 'التراخيص',
  sourceCode: 'Source code',
  openSource:
    'Free and open source under the MIT License. If it has been useful to you, a star helps other people find it.',
  starOnGitHub: 'Star on GitHub',
  // Said to a screen reader after the name of a link that leaves the site.
  opensInNewTab: '(opens in a new tab)',
  settings: 'الإعدادات',
  favorites: 'المفضلة',
  recentlyUsed: 'المستخدمة حديثاً',
});
