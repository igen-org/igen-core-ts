export { HlaAllele } from './hla-allele.js';
export type { HlaAlleleConstructor, HlaAlleleLike } from './hla-allele.js';
export { HlaHaplotype } from './hla-haplotype.js';
export type { AlleleInput, HlaHaplotypeConstructor, HlaHaplotypeLike, LocusInput } from './hla-haplotype.js';
export {
    formatHlaAlleleName,
    getHlaExpression,
    HLA_HOMOZYGOUS_MARKER,
    HLA_UNTYPED_MARKERS,
    isHlaHomozygous,
    isHlaUntypedMarker,
    isTypedHlaSpecificity,
    toHlaDisplayLocus,
    truncateHlaSpecificity,
} from './hla-report.js';
export type { TruncateHlaSpecificityOptions } from './hla-report.js';
