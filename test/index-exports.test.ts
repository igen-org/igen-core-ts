import { describe, expect, it } from 'vitest';
import * as core from '../src/index.js';

describe('index exports', () => {
    it('exposes main public symbols', () => {
        expect(core.HlaAllele).toBeDefined();
        expect(core.HlaHaplotype).toBeDefined();
        expect(core.HlaLocus).toBeDefined();
        expect(core.ApiError).toBeDefined();
        expect(core.LoggerService).toBeDefined();
        expect(core.Singleton).toBeDefined();
    });

    it('exposes report helpers', () => {
        expect(core.truncateHlaSpecificity).toBeTypeOf('function');
        expect(core.getHlaExpression).toBeTypeOf('function');
        expect(core.toHlaDisplayLocus).toBeTypeOf('function');
        expect(core.formatHlaAlleleName).toBeTypeOf('function');
        expect(core.isHlaHomozygous).toBeTypeOf('function');
        expect(core.isHlaUntypedMarker).toBeTypeOf('function');
        expect(core.isTypedHlaSpecificity).toBeTypeOf('function');
        expect(core.isHlaReportLocus).toBeTypeOf('function');
        expect(core.HLA_REPORT_LOCI).toHaveLength(9);
        expect(core.HlaDisplayLocus.DQ).toBe('DQ');
        expect(core.HlaExpression.NULL).toBe('NULL');
        expect(core.HLA_EXPRESSION_BY_SUFFIX.L).toBe('LOW');
        expect(core.HLA_HOMOZYGOUS_MARKER).toBe('-');
        expect(core.HLA_UNTYPED_MARKERS).toEqual(['NS', 'NT']);
    });
});
