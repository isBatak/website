/* eslint-disable @next/next/no-img-element */
import { format, parseISO } from 'date-fns';
import { readFile } from 'fs/promises';
import { ImageResponse } from 'next/og';
import { join } from 'path';

import { getAllPosts, getPostBySlug } from 'lib/api';

export const alt = 'Blog post by Ivica Batinić';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllPosts(['slug']).map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug, ['title', 'date', 'author']);

  const picture = await readFile(join(process.cwd(), 'public', post.author.picture));
  const pictureSrc = `data:image/jpeg;base64,${picture.toString('base64')}`;
  const createdAt = format(parseISO(post.date), 'LLLL dd, yyyy');

  return new ImageResponse(
    <div
      style={{
        backgroundImage: 'radial-gradient(circle at 600px 500px, #F7B733 0%, #FC4A1A 100%)',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
        fontStyle: 'normal',
        fontWeight: '700',
        color: 'white',
      }}
    >
      <p
        style={{
          position: 'absolute',
          width: '1002px',
          height: '240px',
          left: '100px',
          top: '100px',
          fontSize: '64px',
          lineHeight: '77px',
          textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        }}
      >
        {post.title}
      </p>
      <img
        width="80"
        height="80"
        src={pictureSrc}
        alt=""
        style={{
          position: 'absolute',
          width: '80px',
          height: '80px',
          left: '100px',
          top: '435px',
          boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
          borderRadius: '50px',
        }}
      />
      <p
        style={{
          position: 'absolute',
          width: '902px',
          height: '43px',
          left: '198px',
          top: '438px',
          fontSize: '36px',
          lineHeight: '44px',
          textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
        }}
      >
        {post.author.name}, {createdAt}
      </p>
    </div>,
    size
  );
}
