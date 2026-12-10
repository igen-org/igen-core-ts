import { describe, expect, it } from 'vitest';
import {
    formatHlaAlleleName,
    getHlaExpression,
    HLA_REPORT_LOCI,
    HlaAllele,
    HlaDisplayLocus,
    HlaExpression,
    HlaLocus,
    isHlaHomozygous,
    isHlaReportLocus,
    isHlaUntypedMarker,
    isTypedHlaSpecificity,
    toHlaDisplayLocus,
    truncateHlaSpecificity,
} from '../src/index.js';

describe('truncateHlaSpecificity', () => {
    it('keeps the first N fields of numeric alleles', () => {
        expect(truncateHlaSpecificity('02:01:01:02', 2)).toBe('02:01');
        expect(truncateHlaSpecificity('02:01:01', 1)).toBe('02');
        expect(truncateHlaSpecificity('02:01', 4)).toBe('02:01');
        expect(truncateHlaSpecificity(' 02:01:01 ', 2)).toBe('02:01');
    });

    it('keeps a locus prefix', () => {
        expect(truncateHlaSpecificity('A*02:01:01', 2)).toBe('A*02:01');
    });

    it('does not truncate without a usable field count', () => {
        expect(truncateHlaSpecificity('02:01:01', undefined)).toBe('02:01:01');
        expect(truncateHlaSpecificity('02:01:01', null)).toBe('02:01:01');
        expect(truncateHlaSpecificity('02:01:01', 0)).toBe('02:01:01');
    });

    it('keeps suffixed alleles whole by default and truncates them on request', () => {
        expect(truncateHlaSpecificity('02:01:01:02L', 2)).toBe('02:01:01:02L');
        expect(truncateHlaSpecificity('02:01:01:02L', 2, { truncateSuffixed: true })).toBe('02:01L');
        expect(truncateHlaSpecificity('01:01:01N', 1, { truncateSuffixed: true })).toBe('01N');
    });

    it('leaves MAC codes and sentinels unchanged and maps blanks to empty', () => {
        expect(truncateHlaSpecificity('02:AB', 1)).toBe('02:AB');
        expect(truncateHlaSpecificity('NEGATIVO', 2)).toBe('NEGATIVO');
        expect(truncateHlaSpecificity('-', 2)).toBe('-');
        expect(truncateHlaSpecificity('NS', 2)).toBe('NS');
        expect(truncateHlaSpecificity('', 2)).toBe('');
        expect(truncateHlaSpecificity('   ', 2)).toBe('');
        expect(truncateHlaSpecificity(null, 2)).toBe('');
        expect(truncateHlaSpecificity(undefined, 2)).toBe('');
    });
});

describe('isHlaUntypedMarker / isTypedHlaSpecificity', () => {
    it('recognises NS/NT', () => {
        expect(isHlaUntypedMarker('NS')).toBe(true);
        expect(isHlaUntypedMarker(' nt ')).toBe(true);
        expect(isHlaUntypedMarker('02:01')).toBe(false);
        expect(isHlaUntypedMarker(null)).toBe(false);
    });

    it('tells typed alleles from sentinels', () => {
        expect(isTypedHlaSpecificity('02:01')).toBe(true);
        expect(isTypedHlaSpecificity('02:AB')).toBe(true);
        for (const value of ['', null, undefined, '-', 'NS', 'NT', 'NEGATIVO', 'AUSENTE', '?']) {
            expect(isTypedHlaSpecificity(value)).toBe(false);
        }
    });
});

describe('getHlaExpression', () => {
    it('classifies IMGT suffixes', () => {
        expect(getHlaExpression('01:01:01N')).toBe(HlaExpression.NULL);
        expect(getHlaExpression('02:01:01:02L')).toBe(HlaExpression.LOW);
        expect(getHlaExpression('A*24:02:01:02l')).toBe(HlaExpression.LOW);
        expect(getHlaExpression('44:02:01:02S')).toBe(HlaExpression.SECRETED);
        expect(getHlaExpression('01:01C')).toBe(HlaExpression.CYTOPLASM);
        expect(getHlaExpression('01:01A')).toBe(HlaExpression.ABERRANT);
        expect(getHlaExpression('01:01Q')).toBe(HlaExpression.QUESTIONABLE);
    });

    it('returns null without a suffix', () => {
        expect(getHlaExpression('02:01')).toBeNull();
        expect(getHlaExpression('02:AN')).toBeNull();
        expect(getHlaExpression('NEGATIVO')).toBeNull();
        expect(getHlaExpression('-')).toBeNull();
        expect(getHlaExpression(null)).toBeNull();
    });

    it('is exposed on HlaAllele', () => {
        const allele = HlaAllele.fromString('A*01:01:01:02N');
        expect(allele.ok && allele.value.expression).toBe(HlaExpression.NULL);
        const plain = HlaAllele.fromString('A*01:01');
        expect(plain.ok && plain.value.expression).toBeNull();
    });
});

describe('display locus', () => {
    it('groups loci for display and DSA', () => {
        expect(HlaLocus.DRB4.displayLocus).toBe(HlaDisplayLocus.DRB345);
        expect(HlaLocus.DRB1.displayLocus).toBe(HlaDisplayLocus.DRB1);
        expect(HlaLocus.DQA1.displayLocus).toBe(HlaDisplayLocus.DQ);
        expect(HlaLocus.DPB1.displayLocus).toBe(HlaDisplayLocus.DP);
        expect(HlaLocus.C.displayLocus).toBe(HlaDisplayLocus.C);
    });

    it('accepts locus names, aliases and allele strings', () => {
        expect(toHlaDisplayLocus('DRB3')).toBe('DRB345');
        expect(toHlaDisplayLocus('B5')).toBe('DRB345');
        expect(toHlaDisplayLocus('DQB1*06:02')).toBe('DQ');
        expect(toHlaDisplayLocus('dpa1')).toBe('DP');
        expect(toHlaDisplayLocus(HlaLocus.A)).toBe('A');
        expect(toHlaDisplayLocus('XYZ')).toBeNull();
        expect(toHlaDisplayLocus('')).toBeNull();
        expect(toHlaDisplayLocus(null)).toBeNull();
    });
});

describe('HLA_REPORT_LOCI', () => {
    it('lists report loci in order', () => {
        expect(HLA_REPORT_LOCI).toEqual(['A', 'B', 'C', 'DRB1', 'DRB345', 'DQA1', 'DQB1', 'DPA1', 'DPB1']);
        expect(isHlaReportLocus('DRB345')).toBe(true);
        expect(isHlaReportLocus('DRB3')).toBe(false);
    });
});

describe('formatHlaAlleleName', () => {
    it('prefixes the locus', () => {
        expect(formatHlaAlleleName('A', '02:01')).toBe('A*02:01');
        expect(formatHlaAlleleName(HlaLocus.DQB1, ' 06:02 ')).toBe('DQB1*06:02');
        expect(formatHlaAlleleName('dpb1', '04:01')).toBe('DPB1*04:01');
    });

    it('uses the real DRB3/4/5 locus for the DRB345 slot', () => {
        expect(formatHlaAlleleName('DRB345', '01:01', 'DRB4')).toBe('DRB4*01:01');
        expect(formatHlaAlleleName('DRB345', '02:02', 'B3')).toBe('DRB3*02:02');
        expect(formatHlaAlleleName('DRB345', '01:01', null)).toBe('DRB345*01:01');
        expect(formatHlaAlleleName('DRB345', '01:01', 'NEGATIVO')).toBe('DRB345*01:01');
        expect(formatHlaAlleleName('A', '02:01', 'DRB4')).toBe('A*02:01');
    });

    it('does not prefix blanks, sentinels or already-named alleles', () => {
        expect(formatHlaAlleleName('A', '')).toBe('');
        expect(formatHlaAlleleName('A', null)).toBe('');
        expect(formatHlaAlleleName('DRB345', 'NEGATIVO', 'NEGATIVO')).toBe('NEGATIVO');
        expect(formatHlaAlleleName('A', '-')).toBe('-');
        expect(formatHlaAlleleName('A', 'NT')).toBe('NT');
        expect(formatHlaAlleleName('A', 'A*02:01')).toBe('A*02:01');
    });
});

describe('isHlaHomozygous', () => {
    it('is true for two equal typed alleles', () => {
        expect(isHlaHomozygous('02:01', '02:01')).toBe(true);
        expect(isHlaHomozygous('02:ab', ' 02:AB ')).toBe(true);
    });

    it('is true for the legacy "-" second-position marker', () => {
        expect(isHlaHomozygous('02:01', '-')).toBe(true);
    });

    it('is false for a single allele (second position not typed)', () => {
        expect(isHlaHomozygous('02:01', '')).toBe(false);
        expect(isHlaHomozygous('02:01', null)).toBe(false);
        expect(isHlaHomozygous('02:01', undefined)).toBe(false);
        expect(isHlaHomozygous('', '02:01')).toBe(false);
    });

    it('is false for different alleles and sentinels', () => {
        expect(isHlaHomozygous('02:01', '03:01')).toBe(false);
        expect(isHlaHomozygous('NEGATIVO', 'NEGATIVO')).toBe(false);
        expect(isHlaHomozygous('NS', 'NS')).toBe(false);
        expect(isHlaHomozygous('-', '-')).toBe(false);
    });
});
