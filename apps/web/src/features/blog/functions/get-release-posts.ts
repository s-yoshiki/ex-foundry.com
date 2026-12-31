import type { BlogPost } from '../types/blog-post';

export function getReleasePosts(posts: readonly BlogPost[]): readonly BlogPost[] {
  return posts
    .filter((post) => post.contentType === 'release')
    .sort((left, right) => right.date.localeCompare(left.date));
}
