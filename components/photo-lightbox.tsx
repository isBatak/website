'use client';

import { Dialog } from '@ark-ui/react/dialog';
import { Portal } from '@ark-ui/react/portal';
import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { LuChevronLeft, LuChevronRight, LuX } from 'react-icons/lu';
import { css } from 'styled-system/css';

import type { Photo } from 'components/photo-cards';

type Props = {
  children: ReactNode;
};

const groupSelector = '.photo-gallery, .photo-gallery-tall, [data-photo-group]';

const page = css({
  '& img[data-lightbox]': {
    cursor: 'zoom-in',
    _focusVisible: { outline: '3px solid', outlineColor: 'brand.400', outlineOffset: '-3px' },
  },
});

const backdrop = css({ position: 'fixed', inset: '0', zIndex: 'modal', bg: 'black/90' });

const positioner = css({ position: 'fixed', inset: '0', zIndex: 'modal' });

const content = css({
  display: 'flex',
  flexDirection: 'column',
  h: '100dvh',
  color: 'white',
  outline: 'none',
});

const bar = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '4',
  flexShrink: '0',
  p: '3',
});

const caption = css({ flex: '1', textAlign: 'center', fontSize: 'sm', fontWeight: 'normal' });

// a size container, so the photo can fit the space between the two bars
const stage = css({
  display: 'flex',
  flex: '1',
  minH: '0',
  overflow: 'auto',
  containerType: 'size',
});

const zoomButton = css({
  flexShrink: '0',
  m: 'auto',
  cursor: 'zoom-in',
  '&[data-zoomed]': { cursor: 'zoom-out' },
  _focusVisible: { outline: '3px solid', outlineColor: 'brand.400', outlineOffset: '-3px' },
});

const image = css({
  display: 'block',
  w: 'auto',
  h: 'auto',
  maxW: '100cqw',
  maxH: '100cqh',
  '[data-zoomed] > &': { maxW: 'none', maxH: 'none' },
});

const iconButton = css({
  display: 'grid',
  placeItems: 'center',
  flexShrink: '0',
  boxSize: '11',
  borderRadius: 'full',
  bg: 'white/15',
  cursor: 'pointer',
  '@media (hover: hover)': { '&:hover': { bg: 'white/30' } },
  _focusVisible: { outline: '3px solid', outlineColor: 'brand.400', outlineOffset: '2px' },
});

/**
 * Opens a photo inside it on the whole screen. Anything with `data-lightbox` is a trigger,
 * and the arrows go through the photos of the gallery the trigger is in.
 */
export const PhotoLightbox = ({ children }: Props) => {
  const [open, setOpen] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [index, setIndex] = useState(0);
  const [zoomWidth, setZoomWidth] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const photo = photos[index];

  const openFrom = (target: EventTarget) => {
    const trigger = (target as Element).closest<HTMLElement>('[data-lightbox]');
    if (!trigger) return false;

    const clicked = trigger.matches('img') ? trigger : trigger.querySelector('img');
    const group = trigger.closest(groupSelector);
    const images = group ? Array.from(group.querySelectorAll('img')) : [clicked as HTMLImageElement];

    triggerRef.current = trigger;
    setPhotos(images.map((img) => ({ src: img.getAttribute('src') ?? '', alt: img.alt })));
    setIndex(images.indexOf(clicked as HTMLImageElement));
    setZoomWidth(null);
    setOpen(true);
    return true;
  };

  const handlePageKeyDown = (event: KeyboardEvent) => {
    // real buttons already turn these keys into a click
    if (!(event.target as Element).matches('img[data-lightbox]')) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (openFrom(event.target)) event.preventDefault();
  };

  const move = (step: number) => {
    setIndex((index + step + photos.length) % photos.length);
    setZoomWidth(null);
  };

  const handleDialogKeyDown = (event: KeyboardEvent) => {
    // a zoomed photo needs the arrow keys for scrolling
    if (photos.length < 2 || zoomWidth) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };

  const toggleZoom = (event: MouseEvent<HTMLButtonElement>) => {
    if (zoomWidth) {
      setZoomWidth(null);
      return;
    }

    const img = event.currentTarget.querySelector('img');
    const stageElement = stageRef.current;
    if (!img || !stageElement) return;

    const rect = img.getBoundingClientRect();
    // the keyboard has no pointer position, so zoom to the middle
    const x = event.detail ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event.detail ? (event.clientY - rect.top) / rect.height : 0.5;

    // full size, but always visibly bigger and never so big that you get lost
    const width = Math.max(rect.width * 1.5, Math.min(img.naturalWidth, rect.width * 2.5));
    const height = (width * rect.height) / rect.width;

    flushSync(() => setZoomWidth(width));
    stageElement.scrollLeft = x * width - stageElement.clientWidth / 2;
    stageElement.scrollTop = y * height - stageElement.clientHeight / 2;
  };

  return (
    <>
      <div className={page} onClick={(event) => openFrom(event.target)} onKeyDown={handlePageKeyDown}>
        {children}
      </div>

      <Dialog.Root
        open={open}
        onOpenChange={(details) => setOpen(details.open)}
        finalFocusEl={() => triggerRef.current}
        lazyMount
        unmountOnExit
      >
        <Portal>
          <Dialog.Backdrop className={backdrop} />
          <Dialog.Positioner className={positioner}>
            {photo && (
              <Dialog.Content className={content} onKeyDown={handleDialogKeyDown}>
                <div className={bar}>
                  <span>{photos.length > 1 && `${index + 1} / ${photos.length}`}</span>
                  <Dialog.CloseTrigger className={iconButton} aria-label="Close">
                    <LuX aria-hidden />
                  </Dialog.CloseTrigger>
                </div>

                <div
                  ref={stageRef}
                  className={stage}
                  onClick={(event) => event.target === event.currentTarget && setOpen(false)}
                >
                  <button
                    key={photo.src}
                    type="button"
                    className={zoomButton}
                    data-zoomed={zoomWidth ? '' : undefined}
                    aria-label={zoomWidth ? 'Zoom out' : 'Zoom in'}
                    onClick={toggleZoom}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className={image}
                      style={zoomWidth ? { width: zoomWidth } : undefined}
                    />
                  </button>
                </div>

                <div className={bar}>
                  {photos.length > 1 && (
                    <button type="button" className={iconButton} aria-label="Previous photo" onClick={() => move(-1)}>
                      <LuChevronLeft aria-hidden />
                    </button>
                  )}
                  <Dialog.Title className={caption} aria-live="polite">
                    {photo.alt}
                  </Dialog.Title>
                  {photos.length > 1 && (
                    <button type="button" className={iconButton} aria-label="Next photo" onClick={() => move(1)}>
                      <LuChevronRight aria-hidden />
                    </button>
                  )}
                </div>
              </Dialog.Content>
            )}
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </>
  );
};
