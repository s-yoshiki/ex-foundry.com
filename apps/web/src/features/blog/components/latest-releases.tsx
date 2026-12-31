import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { Link } from '../../../routing/link';
import { getBlogPosts } from '../functions/get-blog-posts';
import { getReleasePosts } from '../functions/get-release-posts';
import { getBlogProductLabel } from '../types/blog-post';

const LATEST_RELEASE_COUNT = 3;

export function LatestReleases() {
  const headingId = useId();
  const releases = getReleasePosts(getBlogPosts()).slice(0, LATEST_RELEASE_COUNT);

  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <h2 className="mb-5 text-2xl font-bold tracking-tight" id={headingId}>
        最新のリリース
      </h2>
      <div className="rounded-2xl border bg-card px-5">
        {releases.length === 0 ? (
          <p className="py-5 text-sm text-muted-foreground">リリース記事はまだありません。</p>
        ) : (
          <ol className="divide-y">
            {releases.map((post) => (
              <li className="py-4" key={post.path}>
                <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <time className="font-mono" dateTime={post.publishedOn}>
                    {post.publishedOn}
                  </time>
                  <span>{getBlogProductLabel(post.product)}</span>
                </p>
                <a
                  className="mt-2 block text-sm leading-relaxed font-medium underline-offset-4 hover:text-primary hover:underline focus-visible:underline"
                  href={`${post.path}/`}
                >
                  {post.title}
                </a>
              </li>
            ))}
          </ol>
        )}
        <Link
          className="flex items-center justify-between gap-2 border-t py-4 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
          to="changelog"
        >
          更新履歴をすべて見る
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
