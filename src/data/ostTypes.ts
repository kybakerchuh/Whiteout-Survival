export type VisualData =
  | {
      type: 'box_plot';
      title: string;
      min: number;
      max: number;
      step: number;
      series: Array<{
        label: string;
        min: number;
        q1: number;
        median: number;
        q3: number;
        max: number;
      }>;
    }
  | {
      type: 'dot_plot';
      title: string;
      min: number;
      max: number;
      series: Array<{
        label: string;
        counts: Record<number, number>;
      }>;
    }
  | {
      type: 'table';
      title: string;
      headers: string[];
      rows: Array<Array<string | number>>;
    }
  | {
      type: 'coord_graph';
      title: string;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      points?: Array<{ x: number; y: number; label?: string }>;
      lines?: Array<{ m: number; b: number; color?: string; dashed?: boolean }>;
      parabola?: { a: number; b: number; c: number };
      shadedHalfPlane?: { m: number; b: number; dir: 'above' | 'below' };
    };

export interface OstQuestion {
  id: string;
  topicId: string;
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  hint: string;
  explanation: string;
  visual?: VisualData;
}

export interface OstTopic {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  playbookStrategy: string[];
  enemyTheme: string;
  questions: OstQuestion[];
}
