import { Box } from 'styled-system/jsx';

import { PhotoCards, type Photo } from 'components/photo-cards';

type Props = {
  content: string;
};

// In a post, `<photo-cards>` around plain `<img src="" alt="">` tags renders them with the PhotoCards component
const photoCardsPattern = /<photo-cards>([\s\S]*?)<\/photo-cards>/;

const getPhotos = (html: string): Photo[] =>
  Array.from(html.matchAll(/<img src="([^"]*)" alt="([^"]*)"/g), ([, src, alt]) => ({ src, alt }));

const PostBody = ({ content }: Props) => {
  // the pattern has one group, so every odd part is the inside of a `<photo-cards>` tag
  const parts = content.split(photoCardsPattern);

  return (
    <Box mt="10" className="markdown">
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <PhotoCards key={index} photos={getPhotos(part)} />
        ) : (
          <div key={index} dangerouslySetInnerHTML={{ __html: part }} />
        )
      )}
    </Box>
  );
};

export default PostBody;
