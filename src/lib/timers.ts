/** Opaque timer handle; its concrete type depends on who created the timer. */
export type TimerHandle = unknown;

/**
 * Timer functions used by the protocol classes.
 * The adapter passes its own (this.setTimeout etc.), so js-controller clears all timers on unload.
 */
export interface Timers {
    setTimeout(callback: () => void, ms: number): TimerHandle;
    clearTimeout(handle: TimerHandle): void;
    setInterval(callback: () => void, ms: number): TimerHandle;
    clearInterval(handle: TimerHandle): void;
}

/** Plain Node.js timers, used when the classes run without an adapter (e.g. in unit tests). */
export const nodeTimers: Timers = {
    setTimeout: (callback, ms) => globalThis.setTimeout(callback, ms),
    clearTimeout: (handle) => globalThis.clearTimeout(handle as NodeJS.Timeout),
    setInterval: (callback, ms) => globalThis.setInterval(callback, ms),
    clearInterval: (handle) => globalThis.clearInterval(handle as NodeJS.Timeout),
};
