/**
 * Words for the root route error boundary (src/app/error.tsx). Kept as a plain
 * object rather than calling `defineStrings` so that `src/app/error.tsx`, which
 * Next.js bundles into every page's shared code, does not pull `@/lib/strings`
 * into the shared chunk.
 */
export const s = {
  didNotFinish: 'لم تُكمل هذه الصفحة التحميل',
  ranIntoProblem: 'واجهت هذه الصفحة مشكلة',
  checkConnection: 'تحقّق من اتصالك وحاول مرة أخرى. لم يخرج أي شيء أدخلته من هذا الجهاز.',
  reloadHelps: 'إعادة التحميل تساعد عادة. لم يخرج أي شيء أدخلته من هذا الجهاز.',
  reloadPage: 'أعد تحميل الصفحة',
  tryAgain: 'حاول مرة أخرى',
} as const;
