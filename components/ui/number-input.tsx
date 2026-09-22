import { NumberInput as ArkNumberInput } from '@ark-ui/react/number-input';
import { createSlotRecipeContext } from 'styled-system/jsx';
import { numberInput } from 'styled-system/recipes';

const { withProvider, withContext } = createSlotRecipeContext(numberInput);

export const NumberInput = {
  Root: withProvider(ArkNumberInput.Root, 'root'),
  Control: withContext(ArkNumberInput.Control, 'control'),
  Input: withContext(ArkNumberInput.Input, 'input'),
  IncrementTrigger: withContext(ArkNumberInput.IncrementTrigger, 'incrementTrigger'),
  DecrementTrigger: withContext(ArkNumberInput.DecrementTrigger, 'decrementTrigger'),
};
