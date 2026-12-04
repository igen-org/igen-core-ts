import { type Result } from '@igen/shared';
import { type HlaExpression } from '../enum/hla-expression.js';
import { HlaLocus } from '../enum/hla-locus.js';
/** @internal True for NEGATIVO/NEGATIVE/NEG/AUSENTE/MISSING/AUS (case-insensitive). */
export declare const isNegativeOrMissingSpecificity: (specificity: string) => boolean;
/** @internal Parses a locus token, accepting the B3/B4/B5 aliases. */
export declare const parseLocus: (locus: string) => Result<HlaLocus, Error>;
export interface HlaAlleleLike {
    readonly locus: HlaLocus;
    readonly specificity: string;
    readonly fieldCount: number;
    readonly macCode: string | null;
    readonly displayFieldCount: number;
    readonly suffix: string | null;
    readonly allele: string;
    readonly hasMacCode: boolean;
    readonly hasSuffix: boolean;
    readonly isDrb345: boolean;
    readonly isNegative: boolean;
    readonly isMissing: boolean;
    readonly isClassI: boolean;
    readonly isClassII: boolean;
    readonly allelicGroup: string;
    readonly isNull: boolean;
    readonly isLow: boolean;
    readonly isQuestionable: boolean;
    readonly expression: HlaExpression | null;
    readonly isLowResolution: boolean;
    readonly isMidResolution: boolean;
    readonly isHighResolution: boolean;
    clone(): HlaAllele;
    toString(): string;
    display(forceTruncate?: boolean, keepSuffix?: boolean): string;
    displaySpecificity(forceTruncate?: boolean, keepSuffix?: boolean): string;
    contains(other: HlaAllele | string): boolean;
    withDisplayFieldCount(value: number): HlaAllele;
    withoutSuffix(): HlaAllele;
    asResolution(nField: number, keepSuffix?: boolean): Result<HlaAllele, Error>;
}
export declare class HlaAllele implements HlaAlleleLike {
    readonly locus: HlaLocus;
    readonly specificity: string;
    readonly fieldCount: number;
    readonly macCode: string | null;
    readonly displayFieldCount: number;
    readonly suffix: string | null;
    constructor(locus: HlaLocus, specificity: string, fieldCount: number, macCode: string | null, displayFieldCount?: number, suffix?: string | null);
    static fromString(allele: string): Result<HlaAllele, Error>;
    static getLocusStr(allele: string): Result<string, Error>;
    static getLocus(allele: string): Result<HlaLocus, Error>;
    static getSpecificity(allele: string): Result<string, Error>;
    static getFieldCount(specificity: string): number;
    static getMacCode(specificity: string): string | null;
    static getSuffix(specificity: string): string | null;
    static isValidAllele(allele: string): boolean;
    clone(): HlaAllele;
    toString(): string;
    display(forceTruncate?: boolean, keepSuffix?: boolean): string;
    displaySpecificity(forceTruncate?: boolean, keepSuffix?: boolean): string;
    private reduceSpecificity;
    contains(other: HlaAllele | string): boolean;
    withDisplayFieldCount(value: number): HlaAllele;
    withoutSuffix(): HlaAllele;
    asResolution(nField: number, keepSuffix?: boolean): Result<HlaAllele, Error>;
    get allele(): string;
    get hasMacCode(): boolean;
    get hasSuffix(): boolean;
    get isDrb345(): boolean;
    get isNegative(): boolean;
    get isMissing(): boolean;
    get isClassI(): boolean;
    get isClassII(): boolean;
    get allelicGroup(): string;
    get isNull(): boolean;
    get isLow(): boolean;
    get isQuestionable(): boolean;
    /** Expression status from the IMGT suffix (N, L, S, C, A, Q); `null` when there is no suffix. */
    get expression(): HlaExpression | null;
    get isLowResolution(): boolean;
    get isMidResolution(): boolean;
    get isHighResolution(): boolean;
}
export type HlaAlleleConstructor = typeof HlaAllele;
//# sourceMappingURL=hla-allele.d.ts.map