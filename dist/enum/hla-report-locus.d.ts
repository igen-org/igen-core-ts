/** Loci of a report typing, in display order. DRB3/4/5 share the `DRB345` slot. */
export declare const HLA_REPORT_LOCI: readonly ["A", "B", "C", "DRB1", "DRB345", "DQA1", "DQB1", "DPA1", "DPB1"];
export type HlaReportLocus = (typeof HLA_REPORT_LOCI)[number];
export declare const isHlaReportLocus: (value: string) => value is HlaReportLocus;
//# sourceMappingURL=hla-report-locus.d.ts.map