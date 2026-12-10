/** Loci of a report typing, in display order. DRB3/4/5 share the `DRB345` slot. */
export const HLA_REPORT_LOCI = ['A', 'B', 'C', 'DRB1', 'DRB345', 'DQA1', 'DQB1', 'DPA1', 'DPB1'];
const REPORT_LOCI_SET = new Set(HLA_REPORT_LOCI);
export const isHlaReportLocus = (value) => REPORT_LOCI_SET.has(value);
//# sourceMappingURL=hla-report-locus.js.map