import { useState } from 'react';
import { NextSeo } from 'next-seo';
import { IoChevronDown, IoChevronUp } from 'react-icons/io5';
import { css } from 'styled-system/css';
import { Container, Flex, HStack, styled, VStack } from 'styled-system/jsx';

import Post from '../../types/post';
import { Reward } from '../../lib/rewards/Reward';
import { IsBatak } from '../../components/is-batak';
import { IsMelon } from '../../components/is-melon';
import { Layout } from 'components/shared/layouts/MainLayout/MainLayout';
import { NumberInput } from 'components/ui/number-input';
import { RadioGroup } from 'components/ui/radio-group';
import { Slider } from 'components/ui/slider';

const defaults = {
  lifetime: 200,
  angle: 90,
  decay: 0.91,
  spread: 45,
  startVelocity: 35,
  elementCount: 40,
  elementSize: 8,
};

const minMaxStepDict: any = {
  lifetime: [0, 360, 1],
  angle: [0, 360, 1],
  decay: [0, 1, 0.01],
  spread: [0, 360, 1],
  startVelocity: [1, 100, 1],
  elementCount: [1, 256, 1],
  elementSize: [1, 50, 1],
};

type Props = {
  allPosts: Post[];
};

const Rewards = ({ allPosts }: Props) => {
  const [config, setConfig] = useState(defaults);
  const [type, setType] = useState<'confetti' | 'emoji'>('confetti');

  return (
    <Layout>
      <NextSeo title="Personal Blog" />
      <Container maxW="2xl" py="5" display="flex" flexDirection="column" alignItems="center">
        <IsMelon />
        <Reward type={type} zIndex={9999} {...config}>
          {({ rewardMe }) => <IsBatak className={css({ mt: '20' })} onClick={() => rewardMe()} />}
        </Reward>

        <RadioGroup.Root
          colorPalette="brand"
          my="5"
          value={type}
          onValueChange={(details) => setType(details.value as any)}
        >
          <HStack gap="5">
            {['confetti', 'emoji'].map((value) => (
              <RadioGroup.Item key={value} value={value}>
                <RadioGroup.ItemHiddenInput />
                <RadioGroup.ItemControl />
                <RadioGroup.ItemText>{value}</RadioGroup.ItemText>
              </RadioGroup.Item>
            ))}
          </HStack>
        </RadioGroup.Root>

        <VStack justify="stretch" w="full">
          {Object.entries(config).map(([option, value]) => {
            const handler = (newValue: number) => setConfig((oldConfig) => ({ ...oldConfig, [option]: newValue }));
            const minMaxStep = minMaxStepDict[option];

            return (
              <Flex key={option} justify="center" align="center" w="full">
                <styled.p fontSize="sm" mr="5" w="100px">
                  {option}
                </styled.p>
                <Slider.Root
                  colorPalette="brand"
                  size="sm"
                  flex="1"
                  minW="0"
                  value={[value]}
                  min={minMaxStep[0]}
                  max={minMaxStep[1]}
                  step={minMaxStep[2]}
                  onValueChange={(details) => handler(details.value[0])}
                >
                  <Slider.Control>
                    <Slider.Track>
                      <Slider.Range />
                    </Slider.Track>
                    <Slider.Thumb index={0}>
                      <Slider.HiddenInput />
                    </Slider.Thumb>
                  </Slider.Control>
                </Slider.Root>
                <NumberInput.Root
                  size="xs"
                  ml="5"
                  w="70px"
                  min={minMaxStep[0]}
                  max={minMaxStep[1]}
                  step={minMaxStep[2]}
                  value={String(value)}
                  onValueChange={(details) => !Number.isNaN(details.valueAsNumber) && handler(details.valueAsNumber)}
                >
                  <NumberInput.Control>
                    <NumberInput.IncrementTrigger>
                      <IoChevronUp />
                    </NumberInput.IncrementTrigger>
                    <NumberInput.DecrementTrigger>
                      <IoChevronDown />
                    </NumberInput.DecrementTrigger>
                  </NumberInput.Control>
                  <NumberInput.Input />
                </NumberInput.Root>
              </Flex>
            );
          })}
        </VStack>
      </Container>
    </Layout>
  );
};

export default Rewards;
