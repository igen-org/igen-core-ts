import type { ValueOf } from '@igen/shared';
/** Expression status given by the IMGT/HLA allele suffix. */
export declare const HlaExpression: {
    readonly NULL: "NULL";
    readonly LOW: "LOW";
    readonly SECRETED: "SECRETED";
    readonly CYTOPLASM: "CYTOPLASM";
    readonly ABERRANT: "ABERRANT";
    readonly QUESTIONABLE: "QUESTIONABLE";
};
export type HlaExpression = ValueOf<typeof HlaExpression>;
/** IMGT/HLA expression suffix letter → expression status. */
export declare const HLA_EXPRESSION_BY_SUFFIX: Readonly<Record<string, HlaExpression>>;
//# sourceMappingURL=hla-expression.d.ts.map