import type { HlaDisplayLocus } from '../enum/hla-display-locus.js';
import { HLA_EXPRESSION_BY_SUFFIX, type HlaExpression } from '../enum/hla-expression.js';
import { HlaLocus } from '../enum/hla-locus.js';
import { isNegativeOrMissingSpecificity, parseLocus } from './hla-allele.js';

/**
 * Helpers for the loose allele strings found in report data ("indicadores"): they may carry
 * an expression suffix ("02:01:01:02L"), an NMDP/MAC code ("02:AB"), a sentinel ("NEGATIVO",
 * "-", "NS", "NT") or be blank. None of these helpers throw.
 */

/** Second-position marker meaning "same allele as the first position" in legacy typing data. */
export const HLA_HOMOZYGOUS_MARKER = '-';

/** Markers for a position that was not sequenced / not typed. */
export const HLA_UNTYPED_MARKERS = ['NS', 'NT'] as const;

const UNTYPED_MARKERS_SET: ReadonlySet<string> = new Set(HLA_UNTYPED_MARKERS);

const NUMERIC_FIELDS_REGEX = /^\d+(?::\d+)*$/;
const SUFFIXED_FIELDS_REGEX = /^(\d+(?::\d+)*)([A-Z])$/i;

const isBlank = (value: string | null | undefined): value is null | undefined | '' => value === undefined || value === null || value.trim() === '';

/** Splits "A*02:01" into ["A", "02:01"]; a value without '*' has no locus prefix. */
const splitLocusPrefix = (value: string): [string | null, string] => {
    const index = value.indexOf('*');
    return index < 0 ? [null, value] : [value.slice(0, index), value.slice(index + 1)];
};

const isHlaSentinel = (value: string): boolean => {
    const normalized = value.trim().toUpperCase();
    return (
        normalized === HLA_HOMOZYGOUS_MARKER ||
        normalized === '?' ||
        UNTYPED_MARKERS_SET.has(normalized) ||
        isNegativeOrMissingSpecificity(normalized)
    );
};

export const isHlaUntypedMarker = (value: string | null | undefined): boolean =>
    !isBlank(value) && UNTYPED_MARKERS_SET.has(value.trim().toUpperCase());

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
export const truncateHlaSpecificity = (
    value: string | null | undefined,
    fieldCount?: number | null,
    options: TruncateHlaSpecificityOptions = {},
): string => {
    if (isBlank(value)) {
        return '';
    }

    const trimmed = value.trim();
    if (fieldCount === undefined || fieldCount === null || !Number.isFinite(fieldCount) || fieldCount < 1) {
        return trimmed;
    }

    const [prefix, specificity] = splitLocusPrefix(trimmed);
    const keep = Math.floor(fieldCount);
    let truncated = specificity;

    if (NUMERIC_FIELDS_REGEX.test(specificity)) {
        truncated = specificity.split(':').slice(0, keep).join(':');
    } else if (options.truncateSuffixed === true) {
        const match = SUFFIXED_FIELDS_REGEX.exec(specificity);
        if (match?.[1] !== undefined && match[2] !== undefined) {
            truncated = `${match[1].split(':').slice(0, keep).join(':')}${match[2]}`;
        }
    }

    return prefix === null ? truncated : `${prefix}*${truncated}`;
};

/**
 * Expression status from the IMGT suffix of a loose allele string ("02:01:01:02L" → LOW,
 * "A*01:01N" → NULL). Returns `null` with no suffix, for MAC codes ("02:AN" is not null-expressed),
 * sentinels and blanks.
 */
export const getHlaExpression = (value: string | null | undefined): HlaExpression | null => {
    if (isBlank(value)) {
        return null;
    }

    const [, specificity] = splitLocusPrefix(value.trim());
    const suffix = SUFFIXED_FIELDS_REGEX.exec(specificity)?.[2];
    return suffix === undefined ? null : (HLA_EXPRESSION_BY_SUFFIX[suffix.toUpperCase()] ?? null);
};

const resolveLocus = (value: HlaLocus | string | null | undefined): HlaLocus | null => {
    if (value instanceof HlaLocus) {
        return value;
    }

    if (isBlank(value)) {
        return null;
    }

    const [prefix, rest] = splitLocusPrefix(value.trim());
    const result = parseLocus(prefix ?? rest);
    return result.ok ? result.value : null;
};

/**
 * Display/DSA locus grouping for a locus, a locus name ("DRB4", "B4") or an allele ("DQA1*01:01").
 * DRB3/4/5 → DRB345, DQA1/DQB1 → DQ, DPA1/DPB1 → DP. Returns `null` when the locus is unknown.
 */
export const toHlaDisplayLocus = (value: HlaLocus | string | null | undefined): HlaDisplayLocus | null => resolveLocus(value)?.displayLocus ?? null;

/**
 * Builds "LOCUS*specificity" ("A" + "02:01" → "A*02:01").
 *
 * For the DRB345 slot pass the real locus from `drb345Loci` ("DRB3", "DRB4", "DRB5" or "B3"…) as
 * `drb345Locus`; without a usable one the name falls back to "DRB345*…".
 * Blank specificity → `''`. Sentinels (NEGATIVO, AUSENTE, "-", NS, NT, "?") are returned as-is,
 * without a locus. A specificity that already contains '*' is returned trimmed.
 */
export const formatHlaAlleleName = (locus: HlaLocus | string, specificity: string | null | undefined, drb345Locus?: string | null): string => {
    if (isBlank(specificity)) {
        return '';
    }

    const spec = specificity.trim();
    if (spec.includes('*')) {
        return spec;
    }

    if (isHlaSentinel(spec)) {
        return spec;
    }

    const resolved = resolveLocus(locus);
    if (resolved === null) {
        return `${String(locus).trim().toUpperCase()}*${spec}`;
    }

    if (resolved.isDrb345) {
        const real = resolveLocus(drb345Locus);
        const name = real?.isDrb345 === true ? real : resolved;
        return `${name.value}*${spec}`;
    }

    return `${resolved.value}*${spec}`;
};

/** True when the value is an actual typed allele: not blank, not "-", NS/NT, NEGATIVO/AUSENTE or "?". */
export const isTypedHlaSpecificity = (value: string | null | undefined): boolean => !isBlank(value) && !isHlaSentinel(value);

/**
 * Homozygosity for the two positions of a locus: both positions typed with the same allele
 * (compared trimmed, case-insensitive), or the second position holding the legacy "-" marker
 * after a typed first position. A single typed allele is NOT homozygous: the second position
 * was simply not typed.
 */
export const isHlaHomozygous = (first: string | null | undefined, second: string | null | undefined): boolean => {
    if (isBlank(first) || isBlank(second) || isHlaSentinel(first)) {
        return false;
    }

    const normalizedSecond = second.trim().toUpperCase();
    if (normalizedSecond === HLA_HOMOZYGOUS_MARKER) {
        return true;
    }

    return isTypedHlaSpecificity(second) && first.trim().toUpperCase() === normalizedSecond;
};
