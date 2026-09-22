import { RadioGroup as ArkRadioGroup } from '@ark-ui/react/radio-group';
import { createSlotRecipeContext } from 'styled-system/jsx';
import { radioGroup } from 'styled-system/recipes';

const { withProvider, withContext } = createSlotRecipeContext(radioGroup);

export const RadioGroup = {
  Root: withProvider(ArkRadioGroup.Root, 'root'),
  Item: withContext(ArkRadioGroup.Item, 'item'),
  ItemText: withContext(ArkRadioGroup.ItemText, 'itemText'),
  ItemControl: withContext(ArkRadioGroup.ItemControl, 'itemControl'),
  ItemHiddenInput: ArkRadioGroup.ItemHiddenInput,
};
