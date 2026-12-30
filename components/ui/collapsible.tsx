import { Collapsible as ArkCollapsible } from '@ark-ui/react/collapsible';
import { createSlotRecipeContext } from 'styled-system/jsx';
import { collapsible } from 'styled-system/recipes';

const { withRootProvider, withContext } = createSlotRecipeContext(collapsible);

export const Collapsible = {
  RootProvider: withRootProvider(ArkCollapsible.RootProvider),
  Trigger: withContext(ArkCollapsible.Trigger, 'trigger'),
  Content: withContext(ArkCollapsible.Content, 'content'),
};

export { useCollapsible } from '@ark-ui/react/collapsible';
