import type { Application } from '../src/features/app-directory/types/application';
import { getReleasePosts } from '../src/features/blog/functions/get-release-posts';
import {
  BLOG_CONTENT_TYPE_LABELS,
  getBlogProductLabel,
} from '../src/features/blog/types/blog-post';
import { canonicalUrl, SITE_NAME, SITE_URL } from '../src/routing/routes';
import type { RouteMeta } from '../src/routing/types';
import type { BlogPostSummary } from './blog-content';

const SITE_ID = `${SITE_URL}/#website`;

const APPLICATION_CATEGORIES = {
  data: 'DataVisualizationApplication',
  education: 'EducationalApplication',
  entertainment: 'EntertainmentApplication',
  tool: 'DeveloperApplication',
};

function serviceEntity(application: Application) {
  const service = {
    description: application.description,
    inLanguage: 'ja',
    name: application.name,
    url: `https://${application.host}/`,
  };

  if (application.kind === 'api') {
    return { ...service, '@type': 'DataCatalog' };
  }

  return {
    ...service,
    '@type': 'WebApplication',
    applicationCategory: APPLICATION_CATEGORIES[application.category],
    browserRequirements: 'Requires JavaScript',
    operatingSystem: 'Any',
  };
}

function itemList(items: readonly object[]) {
  return {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item,
    })),
  };
}

export function routeStructuredData(
  route: RouteMeta,
  applications: readonly Application[],
  posts: readonly BlogPostSummary[],
): readonly object[] {
  const page = {
    description: route.description,
    inLanguage: 'ja',
    name: route.title,
    url: canonicalUrl(route.path),
  };

  switch (route.id) {
    case 'home':
      return [
        { '@type': 'WebSite', '@id': SITE_ID, inLanguage: 'ja', name: SITE_NAME, url: page.url },
        {
          ...page,
          '@type': 'CollectionPage',
          isPartOf: { '@id': SITE_ID },
          mainEntity: itemList(applications.map(serviceEntity)),
        },
      ];
    case 'apps':
      return [
        {
          ...page,
          '@type': 'CollectionPage',
          mainEntity: itemList(applications.map(serviceEntity)),
        },
      ];
    case 'articles':
    case 'changelog': {
      const visiblePosts = route.id === 'changelog' ? getReleasePosts(posts) : posts;

      return [
        {
          ...page,
          '@type': 'CollectionPage',
          mainEntity: itemList(
            visiblePosts.map((post) => ({
              '@type': 'Article',
              headline: post.title,
              url: canonicalUrl(post.path),
            })),
          ),
        },
      ];
    }
    default:
      return [];
  }
}

export function articleStructuredData(post: BlogPostSummary) {
  const url = canonicalUrl(post.path);

  return {
    '@type': 'Article',
    about: { '@type': 'Thing', name: getBlogProductLabel(post.product) },
    articleSection: BLOG_CONTENT_TYPE_LABELS[post.contentType],
    author: { '@type': 'Person', name: post.author },
    datePublished: post.publishedOn,
    description: post.description,
    headline: post.title,
    inLanguage: 'ja',
    mainEntityOfPage: url,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: `${SITE_URL}/` },
    url,
  };
}

export function productStructuredData(application: Application, path: string) {
  return {
    '@type': 'WebPage',
    description: application.description,
    inLanguage: 'ja',
    mainEntity: serviceEntity(application),
    name: application.name,
    url: canonicalUrl(path),
  };
}

export function renderStructuredData(nodes: readonly object[]): string {
  if (nodes.length === 0) return '';

  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
  return `<script type="application/ld+json">${json.replaceAll('<', '\\u003c')}</script>`;
}
