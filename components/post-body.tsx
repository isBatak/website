import { Box } from 'styled-system/jsx';

import { PhotoCards, type Photo } from 'components/photo-cards';
import { PhotoCarousel } from 'components/photo-carousel';
import { PhotoLightbox } from 'components/photo-lightbox';

type Props = {
  content: string;
};

// In a post, one of these tags around plain `<img src="" alt="">` tags renders them with the matching component
const components = {
  'photo-cards': PhotoCards,
  'photo-carousel': PhotoCarousel,
};

const componentPattern = /<(photo-cards|photo-carousel)>([\s\S]*?)<\/\1>/;

const getPhotos = (html: string): Photo[] =>
  Array.from(html.matchAll(/<img src="([^"]*)" alt="([^"]*)"/g), ([, src, alt]) => ({ src, alt }));

// Makes the images in the html open in the lightbox, except the ones inside links
const addLightbox = (html: string) =>
  html.replace(/<a\b[\s\S]*?<\/a>|<img /g, (match) =>
    match === '<img ' ? '<img data-lightbox role="button" tabindex="0" aria-haspopup="dialog" ' : match
  );

const PostBody = ({ content }: Props) => {
  // the pattern has two groups, so the parts repeat as: html, tag name, inside of the tag
  const parts = content.split(componentPattern);

  return (
    <PhotoLightbox>
      <Box mt="10" className="markdown">
        {parts.map((part, index) => {
          if (index % 3 === 0) return <div key={index} dangerouslySetInnerHTML={{ __html: addLightbox(part) }} />;
          if (index % 3 === 1) return null;

          const Component = components[parts[index - 1] as keyof typeof components];
          return <Component key={index} photos={getPhotos(part)} />;
        })}
      </Box>
    </PhotoLightbox>
  );
};

export default PostBody;
