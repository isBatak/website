import { Meta } from '@storybook/react/types-6-0';

import { Button } from '../components/ui/button';

export default {
  title: 'Button',
} as Meta;

export const Primary = () => <Button size="lg">BUTTON</Button>;
