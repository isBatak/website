'use client';

import { useState } from 'react';
import { css } from 'styled-system/css';

export type Photo = {
  src: string;
  alt: string;
};

type Props = {
  photos: Photo[];
};

const tilts = ['-5deg', '4deg'];

const stack = css({
  display: 'flex',
  // phones: big cards stacked in a zigzag, wider screens: side by side
  flexDirection: { base: 'column', sm: 'row' },
  justifyContent: 'center',
  alignItems: 'flex-start',
  isolation: 'isolate',
  my: '10',
});

const card = css({
  flexShrink: '0',
  w: { base: '88%', sm: '58%' },
  borderRadius: 'lg',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
  cursor: 'pointer',
  rotate: 'var(--tilt)',
  transition: 'rotate 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), scale 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
  '&:nth-child(even)': { alignSelf: { base: 'flex-end', sm: 'flex-start' } },
  '&:not(:first-child)': { ml: { base: '0', sm: '-14%' }, mt: { base: '-8%', sm: '12%' } },
  '&[data-lightbox]': { zIndex: '1', cursor: 'zoom-in' },
  '@media (hover: hover)': {
    '&:hover': { rotate: '0deg', scale: '1.04' },
  },
  _focusVisible: {
    rotate: '0deg',
    outline: '3px solid',
    outlineColor: 'brand.400',
    outlineOffset: '2px',
  },
  _motionReduce: { transition: 'none' },
});

const image = css({
  display: 'block',
  w: '100%',
  aspectRatio: '4 / 3',
  objectFit: 'cover',
  borderRadius: 'inherit',
});

/** Two photos dropped on the page like cards. Click the back one to bring it forward, the front one to open it in the lightbox. */
export const PhotoCards = ({ photos }: Props) => {
  const [front, setFront] = useState(photos.length - 1);

  return (
    <div className={stack} data-photo-group>
      {photos.map((photo, index) => (
        <button
          key={photo.src}
          type="button"
          className={card}
          style={{ '--tilt': tilts[index % tilts.length] } as React.CSSProperties}
          data-lightbox={front === index ? '' : undefined}
          aria-haspopup={front === index ? 'dialog' : undefined}
          onClick={() => setFront(index)}
        >
          <img src={photo.src} alt={photo.alt} className={image} loading="lazy" />
        </button>
      ))}
    </div>
  );
};
