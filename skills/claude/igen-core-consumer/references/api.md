# @igen/core API Reference

Package: `@igen/core`

Root exports:

```typescript
export {
    HlaAllele,
    HlaHaplotype,
    truncateHlaSpecificity,
    getHlaExpression,
    toHlaDisplayLocus,
    formatHlaAlleleName,
    isHlaHomozygous,
    isHlaUntypedMarker,
    isTypedHlaSpecificity,
    HLA_HOMOZYGOUS_MARKER,
    HLA_UNTYPED_MARKERS,
    HlaLocus,
    HlaDisplayLocus,
    HlaExpression,
    HLA_EXPRESSION_BY_SUFFIX,
    HLA_REPORT_LOCI,
    isHlaReportLocus,
    HlaLocusChain,
    HlaLocusClass,
    HlaLocusEnum,
    HlaLocusGroup,
    HlaLocusGroupEnum,
    ApiError,
    LoggerService,
    Singleton,
};

export type {
    AlleleInput,
    HlaAlleleConstructor,
    HlaAlleleLike,
    HlaHaplotypeConstructor,
    HlaHaplotypeLike,
    HlaReportLocus,
    LocusInput,
    TruncateHlaSpecificityOptions,
    LogLevel,
    LoggerAdapter,
    LoggerAdapterFactory,
    LoggerServiceOptions,
};
```

Subpath exports:

- `@igen/core/domain`
- `@igen/core/enum`
- `@igen/core/error`
- `@igen/core/service`
- `@igen/core/singleton`

## Result Handling

Parsing and lookup methods return `Result<T, Error>` from `@igen/shared`.

```typescript
const parsed = HlaAllele.fromString(input);
if (!parsed.ok) {
    return parsed;
}

const allele = parsed.value;
```

Avoid `parsed.value` without an `ok` guard.

## HlaAllele

Create from strings with `HlaAllele.fromString(value)`.

Accepted examples:

- `A*01:01`
- `A*01:01:01`
- `A*01:AB` for MAC-code-style final fields
- `A*01:01N`, `A*01:01L`, `A*01:01Q` for suffixes
- `B3*02:01`, `B4*01:01`, `B5*01:01` as aliases for `DRB3`, `DRB4`, `DRB5`
- `NEGATIVE`, `NEGATIVO`, `MISSING`, `AUSENTE`, `?`
- `NEG`, `AUS` (short forms, e.g. Igenlab's `DRB345*NEG`), accepted bare or on DRB3/DRB4/DRB5/DRB345 (including `B3`/`B4`/`B5`) only

Rejected examples: `A0101` because allele strings must contain `*`; `A*NEG` because short sentinels are DRB345-only.

Bare sentinels (`NEGATIVE`, `NEG`, `MISSING`, `AUS`, ...) parse on the `DRB345` locus; with an explicit locus the given locus is kept. Sentinels never report a MAC code.

Static methods:

- `fromString(allele: string): Result<HlaAllele, Error>`
- `getLocusStr(allele: string): Result<string, Error>`
- `getLocus(allele: string): Result<HlaLocus, Error>`
- `getSpecificity(allele: string): Result<string, Error>`
- `getFieldCount(specificity: string): number`
- `getMacCode(specificity: string): string | null`
- `getSuffix(specificity: string): string | null`
- `isValidAllele(allele: string): boolean`

Instance properties:

- `locus: HlaLocus`
- `specificity: string`
- `fieldCount: number`
- `macCode: string | null`
- `displayFieldCount: number`
- `suffix: string | null`
- `allele: string`
- `hasMacCode: boolean`
- `hasSuffix: boolean`
- `isDrb345: boolean`
- `isNegative: boolean`
- `isMissing: boolean`
- `isClassI: boolean`
- `isClassII: boolean`
- `allelicGroup: string`
- `isNull: boolean`
- `isLow: boolean`
- `isQuestionable: boolean`
- `isLowResolution: boolean`
- `isMidResolution: boolean`
- `isHighResolution: boolean`

Instance methods:

- `clone(): HlaAllele`
- `toString(): string`
- `display(forceTruncate = false, keepSuffix = false): string`
- `displaySpecificity(forceTruncate = false, keepSuffix = false): string`
- `contains(other: HlaAllele | string): boolean`
- `withDisplayFieldCount(value: number): HlaAllele`
- `withoutSuffix(): HlaAllele`
- `asResolution(nField: number, keepSuffix = true): Result<HlaAllele, Error>`

Notes:

- `displaySpecificity()` returns DRB345 aliases as `B3*...`, `B4*...`, or `B5*...` when applicable.
- `contains` returns `false` when either allele has a MAC code.
- `asResolution(nField)` errors when `nField < 1`; when `nField` is greater than the allele field count it returns a clone.
- `asResolution(nField)` keeps the first `nField` fields and re-appends the suffix when `keepSuffix` is `true` (default): `A*01:01:01N` → `A*01:01N`.
- `new HlaAllele(...)` throws on an invalid specificity, and `contains(string)` throws when the string does not parse.

## HlaHaplotype

Create with `HlaHaplotype.create(...)` from a `+`-separated string, an iterable of `HlaAlleleLike`, or another `HlaHaplotype`.

```typescript
const result = HlaHaplotype.create('A*01:01+B*08:01');
if (!result.ok) {
    throw result.error;
}

const haplotype = result.value;
```

Types:

- `AlleleInput = Iterable<HlaAlleleLike> | HlaHaplotype | string`
- `LocusInput = HlaLocus | string`

Methods:

- `static create(alleles: AlleleInput): Result<HlaHaplotype, Error>`
- `get(locus: LocusInput, exact = false): HlaAlleleLike | null`
- `set(locus: LocusInput, allele: HlaAlleleLike): HlaHaplotype`
- `has(locus: LocusInput, exact = false): boolean`
- `swap(haplotype: HlaHaplotype, locus: LocusInput): [HlaHaplotype, HlaHaplotype]`
- `swapAll(haplotype: HlaHaplotype, loci: LocusInput[]): [HlaHaplotype, HlaHaplotype]`
- `clone(): HlaHaplotype`
- `concat(haplotype: HlaHaplotype): HlaHaplotype`
- `toString(): string`
- `[Symbol.iterator](): Iterator<HlaAlleleLike>`

Properties:

- `alleles: HlaAlleleLike[]`

DRB345 behavior:

- `DRB3`, `DRB4`, `DRB5`, and `DRB345` are normalized to the `DRB345` map key.
- `get(HlaLocus.DRB345)` returns whichever DRB345-family allele is stored.
- `get(HlaLocus.DRB4, true)` returns `null` when the stored allele is DRB3 or DRB5.
- `set(locus, allele)` is a no-op and returns the same instance when the normalized locus does not match the allele locus.
- `get`, `set`, and `has` throw (they do not return `Result`) when given an unknown locus string.
- `HlaAllele.fromString('NEGATIVE')` (and `NEGATIVO`, `NEG`, `MISSING`, `AUSENTE`, `AUS`) yields an allele on the `DRB345` locus.

## HLA Enums

`HlaLocusEnum` values:

```typescript
{
    A: 'A',
    B: 'B',
    C: 'C',
    DRB1: 'DRB1',
    DRB3: 'DRB3',
    DRB4: 'DRB4',
    DRB5: 'DRB5',
    DRB345: 'DRB345',
    DQB1: 'DQB1',
    DQA1: 'DQA1',
    DPB1: 'DPB1',
    DPA1: 'DPA1',
}
```

`HlaLocus` singleton properties:

- `HlaLocus.A`, `B`, `C`
- `HlaLocus.DRB1`, `DRB3`, `DRB4`, `DRB5`, `DRB345`
- `HlaLocus.DQB1`, `DQA1`, `DPB1`, `DPA1`
- `HlaLocus.values`

`HlaLocus` properties and methods:

- `value`
- `groups`
- `chainType`
- `fromValue(value: string): Result<HlaLocus, Error>`
- `toString(): string`
- `displayLocus: HlaDisplayLocus` (DRB3/4/5/345 → `DRB345`, DQA1/DQB1 → `DQ`, DPA1/DPB1 → `DP`, others keep their name)
- `isDrb345`
- `isAlpha`
- `isBeta`
- `isClassI`
- `isClassII`

`HlaLocusGroupEnum` values:

```typescript
{
    A: 'A',
    B: 'B',
    C: 'C',
    DR: 'DR',
    DRB345: 'DRB345',
    DQ: 'DQ',
    DP: 'DP',
}
```

`HlaLocusGroup` singleton properties:

- `HlaLocusGroup.A`, `B`, `C`, `DR`, `DRB345`, `DQ`, `DP`
- `HlaLocusGroup.values`

`HlaLocusGroup` properties and methods:

- `value`
- `hasAlpha`
- `hasBeta`
- `classification`
- `fromValue(value: HlaLocusGroupEnum): Result<HlaLocusGroup, Error>`
- `isClassI`
- `isClassII`

Other enum objects:

- `HlaLocusClass = { I: 'I', II: 'II' }`
- `HlaLocusChain = { ALPHA: 'ALPHA', BETA: 'BETA' }`
- `HlaDisplayLocus = { A, B, C, DRB1, DRB345, DQ, DP }`: report/DSA grouping. Unlike `HlaLocusGroup.DR`, DRB1 stays separate from DRB345.
- `HlaExpression = { NULL, LOW, SECRETED, CYTOPLASM, ABERRANT, QUESTIONABLE }` and `HLA_EXPRESSION_BY_SUFFIX = { N, L, S, C, A, Q }` (suffix letter → `HlaExpression`).
- `HLA_REPORT_LOCI = ['A', 'B', 'C', 'DRB1', 'DRB345', 'DQA1', 'DQB1', 'DPA1', 'DPB1'] as const`, `type HlaReportLocus`, `isHlaReportLocus(value: string): value is HlaReportLocus`. Same list and order as `typing.loci` in the laudos API contract.

## Report Helpers

Pure functions for the loose allele strings found in report data ("indicadores"): specificities with
or without a `LOCUS*` prefix, expression suffixes (`02:01:01:02L`), MAC codes (`02:AB`), sentinels
(`NEGATIVO`, `AUSENTE`, `-`, `NS`, `NT`, `?`) and blanks. None of them throws.

- `truncateHlaSpecificity(value: string | null | undefined, fieldCount?: number | null, options?: { truncateSuffixed?: boolean }): string`
  - Keeps the first `fieldCount` fields: `('02:01:01:02', 2)` → `'02:01'`, `('A*02:01:01', 2)` → `'A*02:01'`.
  - Blank/`null`/`undefined` → `''`. `fieldCount` missing or `< 1` → trimmed value unchanged.
  - MAC codes and sentinels are returned unchanged (`'02:AB'`, `'NEGATIVO'`, `'-'`, `'NS'`).
  - Suffixed alleles are kept whole by default (`'02:01:01:02L'`); with `truncateSuffixed: true` → `'02:01L'`.
  - It does not drop `NS`/`NT`; use `isHlaUntypedMarker(v) ? '' : truncateHlaSpecificity(v, n)` for that.
- `getHlaExpression(value): HlaExpression | null`: `'01:01:01N'` → `NULL`, `'02:01:01:02L'` → `LOW`, also S/C/A/Q. `null` without a suffix, for MAC codes (`'02:AN'` is not null-expressed) and sentinels. Prefer it over `endsWith('N')`. `HlaAllele` also has an `expression` getter.
- `toHlaDisplayLocus(value: HlaLocus | string | null | undefined): HlaDisplayLocus | null`: accepts an `HlaLocus`, a locus name (`'DRB4'`, `'B4'`, case-insensitive) or an allele (`'DQA1*01:01'`). Unknown/blank → `null`.
- `formatHlaAlleleName(locus: HlaLocus | string, specificity, drb345Locus?): string`: `('A', '02:01')` → `'A*02:01'`. For the DRB345 slot pass the real gene from `drb345Loci`: `('DRB345', '01:01', 'DRB4')` → `'DRB4*01:01'`; without a usable DRB3/4/5 it falls back to `'DRB345*01:01'`. Blank → `''`; sentinels are returned without a locus; a value that already has `*` is returned as-is.
- `isTypedHlaSpecificity(value): boolean`: not blank and not a sentinel.
- `isHlaUntypedMarker(value): boolean`: `NS`/`NT` (`HLA_UNTYPED_MARKERS`).
- `isHlaHomozygous(first, second): boolean`: true when both positions hold the same typed allele (trimmed, case-insensitive), or the second holds the legacy `HLA_HOMOZYGOUS_MARKER` (`'-'`) after a typed first. **A single allele is not homozygous**: the second position was just not typed.

## ApiError

```typescript
import { ApiError } from '@igen/core';

throw new ApiError('Failed to fetch data', 502, originalError);
```

Constructor:

- `new ApiError(message: string, statusCode = 500, fromException?: unknown)`

Properties:

- `name = 'ApiError'`
- `statusCode: number`
- `cause: unknown`

`toString()` includes the message, status code, and nested causes when present.

## LoggerService

```typescript
import { LoggerService, type LoggerAdapter } from '@igen/core';

const service = new LoggerService({ name: 'feature', level: 'warn' });
const logger = service.getLogger();
```

Types:

- `LogLevel = 'debug' | 'info' | 'warn' | 'error'`
- `LoggerAdapter = { debug(...args), info(...args), warn(...args), error(...args) }`
- `LoggerAdapterFactory = (name: string, level: LogLevel) => LoggerAdapter`
- `LoggerServiceOptions = { name?: string; level?: LogLevel; adapterFactory?: LoggerAdapterFactory }`

Behavior:

- Default name is `app`.
- Default level is `info`.
- The default adapter logs to `console` with `[name]` prefix.
- Instances are cached by logger name. A second `new LoggerService({ name: 'same' })` returns the first instance.
- Inject `adapterFactory` in tests or when routing logs to a framework logger.

## Singleton

Extend `Singleton` when a class should reuse one instance per subclass constructor.

```typescript
import { Singleton } from '@igen/core';

class AppRegistry extends Singleton {
    public readonly values = new Map<string, unknown>();
}

const one = new AppRegistry();
const two = new AppRegistry();
// one === two
```

The protected constructor returns the existing instance for the concrete subclass.
