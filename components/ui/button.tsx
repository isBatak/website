import NextLink from 'next/link';
import { ComponentProps } from 'react';
import { cx, css } from 'styled-system/css';
import { styled } from 'styled-system/jsx';
import { button } from 'styled-system/recipes';

export const Button = styled('button', button);

export const LinkButton = styled(NextLink, button);

const iconButton = css({ px: '0' });

export const IconButton = ({ className, ...props }: ComponentProps<typeof Button>) => (
  <Button className={cx(iconButton, className)} {...props} />
);
