/** Loci of a report typing, in display order. DRB3/4/5 share the `DRB345` slot. */
export const HLA_REPORT_LOCI = ['A', 'B', 'C', 'DRB1', 'DRB345', 'DQA1', 'DQB1', 'DPA1', 'DPB1'] as const;

export type HlaReportLocus = (typeof HLA_REPORT_LOCI)[number];

const REPORT_LOCI_SET: ReadonlySet<string> = new Set(HLA_REPORT_LOCI);

export const isHlaReportLocus = (value: string): value is HlaReportLocus => REPORT_LOCI_SET.has(value);
