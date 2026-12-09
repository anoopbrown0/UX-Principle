import React from 'react';
import { BrowserFrame, type ShowcaseSize } from './BrowserFrame';
import {
  HicksDemo,
  FittsDemo,
  JakobsDemo,
  DohertyDemo,
  TeslersDemo,
  PostelsDemo,
  ProximityDemo,
  SimilarityDemo,
  CommonRegionDemo,
  PragnanzDemo,
  ConnectednessDemo,
} from './Chapter1And2Demos';
import {
  MillersDemo,
  SerialPositionDemo,
  VonRestorffDemo,
  ZeigarnikDemo,
  PeakEndDemo,
  AestheticUsabilityDemo,
  GoalGradientDemo,
  OccamsRazorDemo,
  ParetoDemo,
  ParkinsonsDemo,
} from './Chapter3And4Demos';
import {
  ChoiceOverloadDemo,
  ParadoxActiveUserDemo,
  MentalModelDemo,
  ChunkingDemo,
  WorkingMemoryDemo,
  CognitiveLoadDemo,
  SelectiveAttentionDemo,
  CognitiveBiasDemo,
  FlowDemo,
} from './ExpandedDemos';

const DARK_VIEWPORT_LAWS = new Set([
  'fitts-law',
  'choice-overload',
  'doherty-threshold',
  'law-of-pragnanz',
  'aesthetic-usability-effect',
  'pareto-principle',
]);

interface WebsiteShowcaseProps {
  lawId: string;
  domain: string;
  mode?: 'good' | 'bad';
  size?: ShowcaseSize;
}

export function WebsiteShowcase({
  lawId,
  domain,
  mode = 'good',
  size = 'compact',
}: WebsiteShowcaseProps) {
  const darkViewport = DARK_VIEWPORT_LAWS.has(lawId);

  const renderDemo = () => {
    switch (lawId) {
      case 'hicks-law':
        return <HicksDemo mode={mode} size={size} />;
      case 'fitts-law':
        return <FittsDemo mode={mode} size={size} />;
      case 'jakobs-law':
        return <JakobsDemo mode={mode} size={size} />;
      case 'choice-overload':
        return <ChoiceOverloadDemo mode={mode} size={size} />;
      case 'doherty-threshold':
        return <DohertyDemo mode={mode} size={size} />;
      case 'teslers-law':
        return <TeslersDemo mode={mode} size={size} />;
      case 'postels-law':
        return <PostelsDemo mode={mode} size={size} />;
      case 'paradox-of-the-active-user':
        return <ParadoxActiveUserDemo mode={mode} size={size} />;
      case 'law-of-proximity':
        return <ProximityDemo mode={mode} size={size} />;
      case 'law-of-similarity':
        return <SimilarityDemo mode={mode} size={size} />;
      case 'law-of-common-region':
        return <CommonRegionDemo mode={mode} size={size} />;
      case 'law-of-pragnanz':
        return <PragnanzDemo mode={mode} size={size} />;
      case 'law-of-uniform-connectedness':
        return <ConnectednessDemo mode={mode} size={size} />;
      case 'mental-model':
        return <MentalModelDemo mode={mode} size={size} />;
      case 'millers-law':
        return <MillersDemo mode={mode} size={size} />;
      case 'chunking':
        return <ChunkingDemo mode={mode} size={size} />;
      case 'working-memory':
        return <WorkingMemoryDemo mode={mode} size={size} />;
      case 'cognitive-load':
        return <CognitiveLoadDemo mode={mode} size={size} />;
      case 'selective-attention':
        return <SelectiveAttentionDemo mode={mode} size={size} />;
      case 'serial-position-effect':
        return <SerialPositionDemo mode={mode} size={size} />;
      case 'von-restorff-effect':
        return <VonRestorffDemo mode={mode} size={size} />;
      case 'zeigarnik-effect':
        return <ZeigarnikDemo mode={mode} size={size} />;
      case 'peak-end-rule':
        return <PeakEndDemo mode={mode} size={size} />;
      case 'aesthetic-usability-effect':
        return <AestheticUsabilityDemo mode={mode} size={size} />;
      case 'cognitive-bias':
        return <CognitiveBiasDemo mode={mode} size={size} />;
      case 'flow':
        return <FlowDemo mode={mode} size={size} />;
      case 'goal-gradient-effect':
        return <GoalGradientDemo mode={mode} size={size} />;
      case 'occams-razor':
        return <OccamsRazorDemo mode={mode} size={size} />;
      case 'pareto-principle':
        return <ParetoDemo mode={mode} size={size} />;
      case 'parkinsons-law':
        return <ParkinsonsDemo mode={mode} size={size} />;
      default:
        return null;
    }
  };

  return (
    <BrowserFrame domain={domain} size={size} mode={mode} darkViewport={darkViewport}>
      {renderDemo()}
    </BrowserFrame>
  );
}
