import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/tool-page', {
  requiresAModernWeb: 'يحتاج متصفحاً حديثاً مع تفعيل JavaScript.',
  breadcrumb: 'مسار التنقل',
  home: 'الرئيسية',
  runsOnYourDevice: 'يعمل على جهازك',
  sendsYourRequests: 'يرسل الطلبات التي تجريها',
  runsCodeIsolated: 'يشغّل شفرتك في إطار معزول',
  keepsYourWork: 'يحفظ عملك في هذا المتصفح',
  worksInTheBackground: 'يعمل في الخلفية',
  loadsAnEngineOnFirst: 'يحمّل المحرك عند أول استخدام',
  aboutTool: (title: string) => `عن ${title}`,
  howItWorks: 'كيف يعمل',
  questions: 'أسئلة',
  everythingYouEnterHere:
    'كل ما تدخله هنا يُعالج داخل هذه النافذة. لا يُرفع شيء ولا يُسجَّل ولا يُشارك.',
  privacyNetwork:
    'ترسل هذه الأداة الطلبات التي تجريها إلى العنوان الذي تكتبه، مباشرة من هذا المتصفح. وما عدا ذلك لا يُرفع ولا يُسجَّل ولا يُشارك.',
  privacyPersists:
    'ما تصنعه هنا يبقى في هذا المتصفح حتى تحذفه؛ ويمكن للإعدادات محوه.',
  howPrivacyWorksHere: 'كيف تعمل الخصوصية هنا',
  relatedTools: 'أدوات ذات صلة',
  allInCategory: (category: string) => `كل أدوات ${category}`,
});
