import { within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderRoute } from './entry-server';
import { getApplications } from './features/app-directory/functions/get-applications';

function renderRouteIntoDocument(path: string, options?: { articleHtml?: string }) {
  document.body.innerHTML = `<div id="root">${renderRoute(path, options)}</div>`;
  return within(document.body);
}

describe('renderRoute', () => {
  it('renders the site chrome on every route', () => {
    const view = renderRouteIntoDocument('/about');

    expect(view.getByRole('banner')).toBeInTheDocument();
    expect(view.getByRole('navigation', { name: 'サイト内' })).toBeInTheDocument();
    expect(view.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('includes the public service links in the home page HTML', () => {
    const view = renderRouteIntoDocument('/');
    const services = within(view.getByRole('region', { name: '公開サービス' }));

    expect(view.getByRole('heading', { level: 1, name: 'EX FOUNDRY' })).toBeInTheDocument();
    for (const application of getApplications()) {
      const action = application.kind === 'api' ? 'マニフェストを開く' : 'サイトを開く';
      expect(
        services.getByRole('link', { name: `${application.name} の${action}` }),
      ).toHaveAttribute('href', `https://${application.host}/`);
      expect(services.getByRole('link', { name: application.name })).toHaveAttribute(
        'href',
        `/products/${application.slug}/`,
      );
    }
  });

  it('lists the newest releases first on the hub', () => {
    const view = renderRouteIntoDocument('/');
    const releases = within(view.getByRole('region', { name: '最新のリリース' }));
    const dates = releases.getAllByRole('time').map((time) => time.getAttribute('datetime') ?? '');

    expect(dates).toHaveLength(3);
    expect(dates).toEqual(dates.toSorted((left, right) => right.localeCompare(left)));
  });

  it('includes one guide for each published product in the initial home HTML', () => {
    const view = renderRouteIntoDocument('/');
    const guides = within(view.getByRole('region', { name: 'EX FOUNDRY の使い方ガイド' }));

    expect(guides.getAllByRole('link')).toHaveLength(getApplications().length);
    expect(guides.getByRole('link', { name: /JSONをCSVに変換/ })).toHaveAttribute(
      'href',
      '/entry/1101/',
    );
    expect(guides.getByRole('link', { name: /7人を3班に分ける/ })).toHaveAttribute(
      'href',
      '/entry/1201/',
    );
    expect(guides.getByRole('link', { name: /打率と出塁率を比較/ })).toHaveAttribute(
      'href',
      '/entry/1301/',
    );
    expect(guides.getByRole('link', { name: /マインスイーパー入門/ })).toHaveAttribute(
      'href',
      '/entry/1401/',
    );
    expect(guides.getByRole('link', { name: /資格試験の問題を解く/ })).toHaveAttribute(
      'href',
      '/entry/1601/',
    );
    expect(guides.getByRole('link', { name: /公開APIで試験カタログと問題を探す/ })).toHaveAttribute(
      'href',
      '/entry/1701/',
    );
  });

  it('renders a product page for a known slug', () => {
    const view = renderRouteIntoDocument('/products/kusoge');

    expect(view.getByRole('heading', { name: 'クソゲーの森' })).toBeInTheDocument();
  });

  it('renders the not-found fallback for an unknown product slug', () => {
    const view = renderRouteIntoDocument('/products/does-not-exist');

    expect(view.getByRole('heading', { name: 'プロダクトが見つかりません' })).toBeInTheDocument();
  });

  it('embeds the pre-rendered article body instead of the client-side loading placeholder', () => {
    const view = renderRouteIntoDocument('/entry/1201', { articleHtml: '<p>本文テスト</p>' });

    expect(view.getByText('本文テスト')).toBeInTheDocument();
    expect(view.queryByText('記事本文を読み込んでいます…')).not.toBeInTheDocument();
  });

  it('falls back to the not-found page for an unmatched path', () => {
    const view = renderRouteIntoDocument('/nope');

    expect(view.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument();
  });

  it('renders the contact channels', () => {
    const view = renderRouteIntoDocument('/contact');

    expect(view.getByRole('heading', { name: 'お問い合わせ' })).toBeInTheDocument();
    expect(view.getByText('GitHub Issuesで記事を知らせる')).toBeInTheDocument();
  });

  it('renders the editorial policy steps', () => {
    const view = renderRouteIntoDocument('/editorial-policy');

    expect(view.getByRole('heading', { name: '編集方針' })).toBeInTheDocument();
    expect(view.getByText('記事を公開するまで')).toBeInTheDocument();
  });

  it('renders the article index with its type filters', () => {
    const view = renderRouteIntoDocument('/articles');

    expect(view.getByRole('heading', { name: 'プロダクト情報' })).toBeInTheDocument();
    expect(view.getByRole('navigation', { name: '記事の分類' })).toBeInTheDocument();
  });

  it('renders the changelog with only release posts', () => {
    const view = renderRouteIntoDocument('/changelog');

    expect(view.getByRole('heading', { name: '更新履歴' })).toBeInTheDocument();
  });
});
