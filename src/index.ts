export {
    formatHlaAlleleName,
    getHlaExpression,
    HLA_HOMOZYGOUS_MARKER,
    HLA_UNTYPED_MARKERS,
    HlaAllele,
    HlaHaplotype,
    isHlaHomozygous,
    isHlaUntypedMarker,
    isTypedHlaSpecificity,
    toHlaDisplayLocus,
    truncateHlaSpecificity,
} from './domain/index.js';
export type {
    AlleleInput,
    HlaAlleleConstructor,
    HlaAlleleLike,
    HlaHaplotypeConstructor,
    HlaHaplotypeLike,
    LocusInput,
    TruncateHlaSpecificityOptions,
} from './domain/index.js';
export {
    HLA_EXPRESSION_BY_SUFFIX,
    HLA_REPORT_LOCI,
    HlaDisplayLocus,
    HlaExpression,
    HlaLocus,
    HlaLocusChain,
    HlaLocusClass,
    HlaLocusEnum,
    HlaLocusGroup,
    HlaLocusGroupEnum,
    isHlaReportLocus,
} from './enum/index.js';
export type { HlaReportLocus } from './enum/index.js';
export { ApiError } from './error/index.js';
export type { LogLevel, LoggerAdapter, LoggerAdapterFactory, LoggerServiceOptions } from './service/index.js';
export { LoggerService } from './service/index.js';
export { Singleton } from './singleton.js';
