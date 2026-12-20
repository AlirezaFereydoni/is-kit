import { expectType } from 'tsd';
import {
  and,
  constraint,
  isNumberPrimitive,
  safeParse,
  type Check
} from '../../src';

// =============================================
// describe: Check recipes that replace deprecated numeric guards
// =============================================
// it: infers a Check over unknown input with number evidence
const isPositiveCheck = and(
  isNumberPrimitive,
  constraint((n: number) => Number.isFinite(n) && n > 0)
);
const isNegativeCheck = and(
  isNumberPrimitive,
  constraint((n: number) => Number.isFinite(n) && n < 0)
);
const isZeroCheck = and(
  isNumberPrimitive,
  constraint((n: number) => n === 0)
);
const isIntegerCheck = and(
  isNumberPrimitive,
  constraint((n: number) => Number.isInteger(n))
);
const isSafeIntegerCheck = and(
  isNumberPrimitive,
  constraint((n: number) => Number.isSafeInteger(n))
);
const isInfiniteNumberCheck = and(
  isNumberPrimitive,
  constraint((n: number) => n === Infinity || n === -Infinity)
);
expectType<Check<unknown, number>>(isPositiveCheck);
expectType<Check<unknown, number>>(isNegativeCheck);
expectType<Check<unknown, number>>(isZeroCheck);
expectType<Check<unknown, number>>(isIntegerCheck);
expectType<Check<unknown, number>>(isSafeIntegerCheck);
expectType<Check<unknown, number>>(isInfiniteNumberCheck);

// it: infers a Check within the number domain for finiteness
const isFiniteNumberCheck = constraint((n: number) => Number.isFinite(n));
expectType<Check<number, number>>(isFiniteNumberCheck);

// it: keeps number in both branches of a number | string input
declare const numberOrString: number | string;
if (isPositiveCheck(numberOrString)) {
  expectType<number | string>(numberOrString);
} else {
  expectType<number | string>(numberOrString);
}
if (isIntegerCheck(numberOrString)) {
  expectType<number | string>(numberOrString);
} else {
  expectType<number | string>(numberOrString);
}

// it: exposes number evidence through safeParse
const parsedPositive = safeParse(isPositiveCheck, numberOrString);
if (parsedPositive.valid) {
  expectType<number>(parsedPositive.value);
}
declare const knownNumber: number;
const parsedFinite = safeParse(isFiniteNumberCheck, knownNumber);
if (parsedFinite.valid) {
  expectType<number>(parsedFinite.value);
}
