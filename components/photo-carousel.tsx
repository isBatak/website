'use client';

import { Carousel } from '@ark-ui/react/carousel';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';
import { css } from 'styled-system/css';

import type { Photo } from 'components/photo-cards';

type Props = {
  photos: Photo[];
};

const root = css({ my: '8' });

const itemGroup = css({
  borderRadius: 'lg',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': { display: 'none' },
  _focusVisible: { outline: '3px solid', outlineColor: 'brand.400', outlineOffset: '2px' },
});

const image = css({ display: 'block', w: '100%', h: 'auto' });

const control = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '3',
  mt: '3',
});

const trigger = css({
  display: 'grid',
  placeItems: 'center',
  boxSize: '9',
  borderRadius: 'full',
  borderWidth: '1px',
  cursor: 'pointer',
  _disabled: { opacity: '0.4', cursor: 'default' },
  _focusVisible: { outline: '3px solid', outlineColor: 'brand.400', outlineOffset: '2px' },
});

const indicators = css({ display: 'flex' });

// the padding makes the small dot easier to tap
const indicator = css({
  p: '1.5',
  cursor: 'pointer',
  _before: {
    content: '""',
    display: 'block',
    boxSize: '2',
    borderRadius: 'full',
    bg: 'gray.400',
    transition: 'background-color 0.2s',
  },
  '&[data-current]::before': { bg: 'brand.400' },
  _focusVisible: { outline: '2px solid', outlineColor: 'brand.400', borderRadius: 'full' },
});

/** Same-sized images, one at a time. Swipe, use the arrows or pick a dot. Click an image to open it in the lightbox. */
export const PhotoCarousel = ({ photos }: Props) => (
  <Carousel.Root slideCount={photos.length} className={root} data-photo-group>
    <Carousel.ItemGroup className={itemGroup}>
      {photos.map((photo, index) => (
        <Carousel.Item key={photo.src} index={index}>
          <Carousel.Context>
            {(api) => (
              <img
                src={photo.src}
                alt={photo.alt}
                className={image}
                data-lightbox
                role="button"
                // slides out of view must not get the focus
                tabIndex={api.page === index ? 0 : -1}
                aria-haspopup="dialog"
              />
            )}
          </Carousel.Context>
        </Carousel.Item>
      ))}
    </Carousel.ItemGroup>

    <Carousel.Control className={control}>
      <Carousel.PrevTrigger className={trigger}>
        <LuChevronLeft aria-hidden />
      </Carousel.PrevTrigger>
      <Carousel.IndicatorGroup className={indicators}>
        {photos.map((photo, index) => (
          <Carousel.Indicator key={photo.src} index={index} className={indicator} />
        ))}
      </Carousel.IndicatorGroup>
      <Carousel.NextTrigger className={trigger}>
        <LuChevronRight aria-hidden />
      </Carousel.NextTrigger>
    </Carousel.Control>
  </Carousel.Root>
);
