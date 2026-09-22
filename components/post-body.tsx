import { Box } from 'styled-system/jsx';

type Props = {
  content: string;
};

const PostBody = ({ content }: Props) => {
  return (
    <Box mt="10" className="markdown">
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </Box>
  );
};

export default PostBody;
