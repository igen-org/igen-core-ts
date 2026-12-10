import type { ValueOf } from '@igen/shared';

/**
 * Locus grouping used for report display and DSA: DRB3/4/5 collapse into DRB345,
 * DQA1/DQB1 into DQ and DPA1/DPB1 into DP. DRB1 stays on its own (unlike `HlaLocusGroup.DR`).
 */
export const HlaDisplayLocus = {
    A: 'A',
    B: 'B',
    C: 'C',
    DRB1: 'DRB1',
    DRB345: 'DRB345',
    DQ: 'DQ',
    DP: 'DP',
} as const;

export type HlaDisplayLocus = ValueOf<typeof HlaDisplayLocus>;
