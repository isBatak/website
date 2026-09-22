import { Avatar as ArkAvatar } from '@ark-ui/react/avatar';
import { createSlotRecipeContext } from 'styled-system/jsx';
import { avatar } from 'styled-system/recipes';

const { withProvider, withContext } = createSlotRecipeContext(avatar);

export const Avatar = {
  Root: withProvider(ArkAvatar.Root, 'root'),
  Image: withContext(ArkAvatar.Image, 'image'),
  Fallback: withContext(ArkAvatar.Fallback, 'fallback'),
};
