import { DEFAULT_SIM_OPTIONS } from './src/physics/sim';
import { DEFAULT_ENGINE_OPTIONS } from './src/physics/types';

// The wall-clock budget is a runtime liveness guard for the phone's UI thread,
// not physics. Under a test runner its 12 ms default truncates predictions by
// however fast the machine happens to be, which made the suite flap between 7
// and 10 failures on identical code. Disable it here only; tests that check
// truncation pass an explicit budget and keep that behaviour.
DEFAULT_SIM_OPTIONS.budgetMs = Number.POSITIVE_INFINITY;
DEFAULT_ENGINE_OPTIONS.simBudgetMs = Number.POSITIVE_INFINITY;
