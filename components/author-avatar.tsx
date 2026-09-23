'use client';

// client component because server components can't dot into `Avatar.*` from a client module
import { Avatar } from 'components/ui/avatar';

const getInitials = (name: string) => {
  const [first, last] = name.split(' ');
  return first && last ? `${first.charAt(0)}${last.charAt(0)}` : first.charAt(0);
};

export const AuthorAvatar = ({ name, src }: { name: string; src?: string }) => (
  <Avatar.Root size="xs">
    <Avatar.Fallback>{getInitials(name)}</Avatar.Fallback>
    <Avatar.Image src={src} alt={name} />
  </Avatar.Root>
);
