import { ErrorBoundary } from '../components/error-boundary';
import { PageHero } from '../components/page-hero';
import { ApplicationList } from '../features/app-directory/components/application-list';
import { findRoute } from '../routing/routes';
import { useDocumentMeta } from '../routing/use-document-meta';

export function AppsPage() {
  useDocumentMeta(findRoute('apps'));

  return (
    <section aria-labelledby="apps-heading" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
      <PageHero
        description="EX FOUNDRYで公開しているWebアプリとAPIです。名前や用途で検索して、目的のサービスを開けます。"
        eyebrow="APPS"
        title="Webアプリ・公開API一覧"
        titleId="apps-heading"
      />

      <ErrorBoundary
        fallback={
          <p className="mt-12 rounded-xl border border-dashed p-8 text-center leading-relaxed text-muted-foreground">
            アプリケーション一覧を表示できませんでした。ページを再読み込みしてください。
          </p>
        }
      >
        <div className="mt-12">
          <ApplicationList />
        </div>
      </ErrorBoundary>
    </section>
  );
}
