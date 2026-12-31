import { useId } from 'react';
import { getApplications } from '../../app-directory/functions/get-applications';
import { getBlogPosts } from '../functions/get-blog-posts';

export function ProductGuides() {
  const headingId = useId();
  const posts = getBlogPosts();
  const guides = getApplications().flatMap(({ name, slug }) => {
    const post = posts.find(
      (candidate) => candidate.product === slug && candidate.contentType === 'product',
    );
    return post ? [{ name, post }] : [];
  });

  return (
    <section aria-labelledby={headingId} className="scroll-mt-20" id="guides">
      <h2 className="mb-5 text-2xl font-bold tracking-tight" id={headingId}>
        EX FOUNDRY の使い方ガイド
      </h2>
      {guides.length === 0 ? (
        <p className="text-sm text-muted-foreground">公開中のガイドはありません。</p>
      ) : (
        <ul className="divide-y rounded-2xl border bg-card px-5">
          {guides.map(({ name, post }) => (
            <li className="py-3" key={post.path}>
              <p className="text-xs text-muted-foreground">{name}</p>
              <a
                className="mt-1 block text-sm leading-relaxed font-medium underline-offset-4 hover:text-primary hover:underline focus-visible:underline"
                href={`${post.path}/`}
              >
                {post.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
