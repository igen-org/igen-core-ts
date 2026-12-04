import type { ValueOf } from '@igen/shared';
/**
 * Locus grouping used for report display and DSA: DRB3/4/5 collapse into DRB345,
 * DQA1/DQB1 into DQ and DPA1/DPB1 into DP. DRB1 stays on its own (unlike `HlaLocusGroup.DR`).
 */
export declare const HlaDisplayLocus: {
    readonly A: "A";
    readonly B: "B";
    readonly C: "C";
    readonly DRB1: "DRB1";
    readonly DRB345: "DRB345";
    readonly DQ: "DQ";
    readonly DP: "DP";
};
export type HlaDisplayLocus = ValueOf<typeof HlaDisplayLocus>;
//# sourceMappingURL=hla-display-locus.d.ts.map