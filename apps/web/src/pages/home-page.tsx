import { ArrowDown } from 'lucide-react';
import { useId } from 'react';
import { ApplicationList } from '../features/app-directory/components/application-list';
import { LatestReleases } from '../features/blog/components/latest-releases';
import { ProductGuides } from '../features/blog/components/product-guides';
import { findRoute, SITE_NAME } from '../routing/routes';
import { useDocumentMeta } from '../routing/use-document-meta';

export function HomePage() {
  const titleId = useId();
  useDocumentMeta(findRoute('home'));

  return (
    <div className="mx-auto max-w-7xl px-4 pt-5 pb-14 sm:px-6 sm:pt-8 sm:pb-20">
      <section
        aria-labelledby={titleId}
        className="relative isolate overflow-hidden rounded-3xl bg-[#110b1d] text-white"
      >
        <img
          alt=""
          className="absolute inset-y-0 right-0 -z-20 size-full object-cover opacity-45 sm:w-3/5 sm:mask-[linear-gradient(to_right,transparent,black_22%)] sm:opacity-100"
          fetchPriority="high"
          height={665}
          src="/images/home/foundry-hub.webp"
          width={1180}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-[#110b1d] via-[#110b1d]/85 to-transparent sm:via-[#110b1d]/35"
        />
        <div className="relative px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl" id={titleId}>
            {SITE_NAME}
          </h1>
          <p className="mt-4 text-lg font-semibold sm:text-2xl">Webサービスの総合入口</p>
          <p className="mt-3 max-w-91 text-sm leading-relaxed text-violet-100 sm:text-base">
            開発ツール、ゲーム、データ、資格試験の演習。EX FOUNDRY の公開サービスを探して使えます。
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-[#110b1d] transition-colors hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="#services"
            >
              サービスを探す
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/40 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="#guides"
            >
              使い方ガイド
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="mt-10 grid items-start gap-10 sm:mt-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ApplicationList heading="公開サービス" route="home" sectionId="services" />
        <div className="grid min-w-0 gap-8">
          <ProductGuides />
          <LatestReleases />
        </div>
      </div>
    </div>
  );
}
