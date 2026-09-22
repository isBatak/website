import { Slider as ArkSlider } from '@ark-ui/react/slider';
import { createSlotRecipeContext } from 'styled-system/jsx';
import { slider } from 'styled-system/recipes';

const { withProvider, withContext } = createSlotRecipeContext(slider);

export const Slider = {
  Root: withProvider(ArkSlider.Root, 'root'),
  Control: withContext(ArkSlider.Control, 'control'),
  Track: withContext(ArkSlider.Track, 'track'),
  Range: withContext(ArkSlider.Range, 'range'),
  Thumb: withContext(ArkSlider.Thumb, 'thumb'),
  HiddenInput: ArkSlider.HiddenInput,
};
