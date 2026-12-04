import type { HlaDisplayLocus } from '../enum/hla-display-locus.js';
import { type HlaExpression } from '../enum/hla-expression.js';
import { HlaLocus } from '../enum/hla-locus.js';
/**
 * Helpers for the loose allele strings found in report data ("indicadores"): they may carry
 * an expression suffix ("02:01:01:02L"), an NMDP/MAC code ("02:AB"), a sentinel ("NEGATIVO",
 * "-", "NS", "NT") or be blank. None of these helpers throw.
 */
/** Second-position marker meaning "same allele as the first position" in legacy typing data. */
export declare const HLA_HOMOZYGOUS_MARKER = "-";
/** Markers for a position that was not sequenced / not typed. */
export declare const HLA_UNTYPED_MARKERS: readonly ["NS", "NT"];
export declare const isHlaUntypedMarker: (value: string | null | undefined) => boolean;
export interface TruncateHlaSpecificityOptions {
    /**
     * When `true`, an allele with an expression suffix is truncated too and keeps its suffix
     * ("02:01:01:02L" → "02:01L"). Default `false`: suffixed alleles are kept whole, as
     * `HlaAllele.display()` does, because the suffix belongs to the full-resolution name.
     */
    readonly truncateSuffixed?: boolean;
}
/**
 * Keeps the first `fieldCount` fields of an allele specificity (an optional "LOCUS*" prefix is kept).
 *
 * - `null`/`undefined`/blank → `''`; the value is otherwise trimmed.
 * - `fieldCount` `null`/`undefined`, or below 1 → no truncation.
 * - MAC codes ("02:AB"), sentinels ("NEGATIVO", "-", "NS") and anything non-numeric are returned unchanged.
 * - Suffixed alleles: see {@link TruncateHlaSpecificityOptions.truncateSuffixed}.
 */
export declare const truncateHlaSpecificity: (value: string | null | undefined, fieldCount?: number | null, options?: TruncateHlaSpecificityOptions) => string;
/**
 * Expression status from the IMGT suffix of a loose allele string ("02:01:01:02L" → LOW,
 * "A*01:01N" → NULL). Returns `null` with no suffix, for MAC codes ("02:AN" is not null-expressed),
 * sentinels and blanks.
 */
export declare const getHlaExpression: (value: string | null | undefined) => HlaExpression | null;
/**
 * Display/DSA locus grouping for a locus, a locus name ("DRB4", "B4") or an allele ("DQA1*01:01").
 * DRB3/4/5 → DRB345, DQA1/DQB1 → DQ, DPA1/DPB1 → DP. Returns `null` when the locus is unknown.
 */
export declare const toHlaDisplayLocus: (value: HlaLocus | string | null | undefined) => HlaDisplayLocus | null;
/**
 * Builds "LOCUS*specificity" ("A" + "02:01" → "A*02:01").
 *
 * For the DRB345 slot pass the real locus from `drb345Loci` ("DRB3", "DRB4", "DRB5" or "B3"…) as
 * `drb345Locus`; without a usable one the name falls back to "DRB345*…".
 * Blank specificity → `''`. Sentinels (NEGATIVO, AUSENTE, "-", NS, NT, "?") are returned as-is,
 * without a locus. A specificity that already contains '*' is returned trimmed.
 */
export declare const formatHlaAlleleName: (locus: HlaLocus | string, specificity: string | null | undefined, drb345Locus?: string | null) => string;
/** True when the value is an actual typed allele: not blank, not "-", NS/NT, NEGATIVO/AUSENTE or "?". */
export declare const isTypedHlaSpecificity: (value: string | null | undefined) => boolean;
/**
 * Homozygosity for the two positions of a locus: both positions typed with the same allele
 * (compared trimmed, case-insensitive), or the second position holding the legacy "-" marker
 * after a typed first position. A single typed allele is NOT homozygous: the second position
 * was simply not typed.
 */
export declare const isHlaHomozygous: (first: string | null | undefined, second: string | null | undefined) => boolean;
//# sourceMappingURL=hla-report.d.ts.map