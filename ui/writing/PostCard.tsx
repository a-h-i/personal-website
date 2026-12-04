import Link from 'next/link';
import { formatDate, Post } from '@/lib/writing';

/** A post as a card; the title is the link and stretches over the card. */
export default function PostCard({
  post,
  level = 3,
}: {
  post: Post;
  level?: 2 | 3;
}) {
  const Heading = `h${level}` as const;
  return (
    <article className='group bg-surface border-line rounded-card relative border p-5 transition hover:border-white/20'>
      <p className='text-muted text-xs'>
        <time dateTime={post.date.toISOString()}>{formatDate(post.date)}</time>
        {post.series && ` · ${post.series.name}, part ${post.series.part}`}
      </p>
      <Heading className='text-heading mt-2 text-base font-semibold'>
        <Link
          href={`/writing/${post.slug}`}
          className='after:rounded-card group-hover:underline after:absolute after:inset-0'
        >
          {post.title}
        </Link>
      </Heading>
      <p className='text-ink mt-2 text-sm leading-relaxed'>{post.summary}</p>
    </article>
  );
}
