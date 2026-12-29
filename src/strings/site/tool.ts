import { defineStrings } from '@/lib/strings';

export const s = defineStrings('site/tool', {
  loadingTool: 'جارٍ تحميل الأداة',
  thisToolDidNotFinish: 'لم تُكمل هذه الأداة التحميل',
  thisToolRanIntoA: 'واجهت هذه الأداة مشكلة',
  tryAgain: 'حاول مرة أخرى',
  reloadPage: 'أعد تحميل الصفحة',
  checkYourConnectionAnd:
    'تحقّق من اتصالك وحاول مرة أخرى. لم يخرج أي شيء أدخلته من هذا الجهاز.',
  reloadingItUsuallyHelps: 'إعادة التحميل تساعد عادة. لم يخرج أي شيء أدخلته من هذا الجهاز.',
  thisToolIsNotAvailable: 'هذه الأداة غير متاحة',
  notRegistered: (id: string) => `لا توجد أداة مسجّلة بالمعرّف ${id}.`,
  addedToFavorites: 'أُضيفت إلى المفضلة',
  removedFromFavorites: 'أُزيلت من المفضلة',
  favorited: 'في المفضلة',
  favorite: 'المفضلة',
  availableOffline: 'متاحة دون اتصال',
  offlineAfterFirstRun: 'تعمل دون اتصال بعد أول تشغيل',
});
