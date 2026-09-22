import Link from 'next/link';
import { styled } from 'styled-system/jsx';

type Props = {
  title: string;
  src: string;
  slug?: string;
};

const CoverImage = ({ title, src, slug, ...rest }: Props) => {
  const image = (
    <styled.img src={src} alt={`Cover Image for ${title}`} bg={{ base: 'gray.200', _dark: 'gray.700' }} {...rest} />
  );

  return slug ? (
    <Link href={`/posts/${slug}`} aria-label={title}>
      {image}
    </Link>
  ) : (
    image
  );
};

export default CoverImage;
