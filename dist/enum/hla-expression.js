/** Expression status given by the IMGT/HLA allele suffix. */
export const HlaExpression = {
    NULL: 'NULL',
    LOW: 'LOW',
    SECRETED: 'SECRETED',
    CYTOPLASM: 'CYTOPLASM',
    ABERRANT: 'ABERRANT',
    QUESTIONABLE: 'QUESTIONABLE',
};
/** IMGT/HLA expression suffix letter → expression status. */
export const HLA_EXPRESSION_BY_SUFFIX = {
    N: HlaExpression.NULL,
    L: HlaExpression.LOW,
    S: HlaExpression.SECRETED,
    C: HlaExpression.CYTOPLASM,
    A: HlaExpression.ABERRANT,
    Q: HlaExpression.QUESTIONABLE,
};
//# sourceMappingURL=hla-expression.js.map