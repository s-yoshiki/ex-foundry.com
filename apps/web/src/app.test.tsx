import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { AboutPage } from './pages/about-page';
import { AppsPage } from './pages/apps-page';
import { ContactPage } from './pages/contact-page';
import { EditorialPolicyPage } from './pages/editorial-policy-page';
import { HomePage } from './pages/home-page';
import { NotFoundPage } from './pages/not-found-page';
import { MemoryNavigationProvider } from './routing/adapters/memory/memory-navigation';

function renderApp(page: ReactNode, initialUrl = '/') {
  const navigations: string[] = [];

  render(
    <MemoryNavigationProvider initialUrl={initialUrl} onNavigate={(url) => navigations.push(url)}>
      <App>{page}</App>
    </MemoryNavigationProvider>,
  );

  return navigations;
}

describe('App shell', () => {
  it('exposes the expected document landmarks', () => {
    renderApp(<HomePage />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('offers a skip link that targets the main landmark', () => {
    renderApp(<HomePage />);

    const main = screen.getByRole('main');
    expect(screen.getByRole('link', { name: '本文へスキップ' })).toHaveAttribute(
      'href',
      `#${main.id}`,
    );
  });

  it('renders a single level-one heading on every page', () => {
    renderApp(<AboutPage />, '/about');

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('marks the active navigation entry', () => {
    renderApp(<AboutPage />, '/about');

    const nav = screen.getByRole('navigation', { name: 'サイト内' });

    expect(within(nav).getByRole('link', { name: 'このサイトについて' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'アプリ一覧' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('navigates through the port when a nav link is clicked', async () => {
    const user = userEvent.setup();
    const navigations = renderApp(<HomePage />);

    const nav = screen.getByRole('navigation', { name: 'サイト内' });
    await user.click(within(nav).getByRole('link', { name: 'このサイトについて' }));

    expect(navigations).toEqual(['/about/']);
  });
});

describe('pages', () => {
  it('filters services on the hub and keeps article search separate', async () => {
    const user = userEvent.setup();
    const navigations = renderApp(<HomePage />, '/?q=NPB');
    const directory = within(screen.getByRole('region', { name: '公開サービス' }));
    const search = directory.getByRole('searchbox', { name: 'アプリケーションを検索' });

    expect(search).toHaveValue('NPB');
    expect(screen.getAllByRole('searchbox', { name: '記事を検索' })[0]).toHaveValue('');
    expect(directory.queryByRole('link', { name: 'DevToys for web' })).not.toBeInTheDocument();

    await user.clear(search);
    await user.click(directory.getByRole('radio', { name: /ツール/u }));

    expect(navigations.at(-1)).toBe('/?category=tool');
    expect(directory.getByRole('link', { name: 'DevToys for web' })).toBeInTheDocument();
    expect(directory.queryByRole('link', { name: 'NPB Analysis' })).not.toBeInTheDocument();
  });

  it('sets the document title from the route manifest', () => {
    renderApp(<AboutPage />, '/about');

    expect(document.title).toBe('EX FOUNDRYについて - EX FOUNDRY');
  });

  it('renders the application directory on the apps page', () => {
    renderApp(<AppsPage />, '/apps');

    expect(screen.getByRole('region', { name: 'アプリケーション' })).toBeInTheDocument();
  });

  it('renders the about content on the about page', () => {
    renderApp(<AboutPage />, '/about');

    expect(screen.getByRole('region', { name: 'EX FOUNDRYについて' })).toBeInTheDocument();
  });

  it('renders the editorial policy and contact pages', () => {
    renderApp(<EditorialPolicyPage />, '/editorial-policy');
    expect(screen.getByRole('heading', { name: '編集方針' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '記事を公開するまで' })).toBeInTheDocument();

    renderApp(<ContactPage />, '/contact');
    expect(screen.getByRole('heading', { name: 'お問い合わせ' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub Issuesで記事を知らせる/u })).toHaveAttribute(
      'href',
      'https://github.com/s-yoshiki/ex-foundry.com/issues/new',
    );
  });

  it('offers a way back from the not found page', () => {
    renderApp(<NotFoundPage />, '/nope');

    expect(screen.getByRole('heading', { name: 'ページが見つかりません' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'トップページへ戻る' })).toHaveAttribute('href', '/');
  });
});
