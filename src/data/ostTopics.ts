import { OstTopic } from './ostTypes';
import { TOPICS_1_TO_4 } from './topics/topics1to4';
import { TOPICS_5_TO_8 } from './topics/topics5to8';
import { TOPICS_9_TO_11 } from './topics/topics9to11';

export type { VisualData, OstQuestion, OstTopic } from './ostTypes';

export const OST_TOPICS: OstTopic[] = [
  ...TOPICS_1_TO_4,
  ...TOPICS_5_TO_8,
  ...TOPICS_9_TO_11
];
