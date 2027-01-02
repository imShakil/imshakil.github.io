// Dhaka is UTC+6 all year, with no daylight saving
export const DHAKA_OFFSET = 6;
/** Hours in Dhaka when I'm asleep: from 11 pm up to 7 am */
export const SLEEP_START = 23;
export const SLEEP_END = 7;

export function isReachable(now: Date): boolean {
  const hour = (now.getUTCHours() + DHAKA_OFFSET) % 24;
  return SLEEP_START < SLEEP_END
    ? hour < SLEEP_START || hour >= SLEEP_END
    : hour >= SLEEP_END && hour < SLEEP_START;
}

/** My reachable hours on the visitor's clock, or undefined if they share Dhaka's time */
export function localHours(now: Date): string | undefined {
  if (now.getTimezoneOffset() === -DHAKA_OFFSET * 60) return undefined;
  const at = (dhakaHour: number) => {
    const time = new Date(now);
    time.setUTCHours(dhakaHour - DHAKA_OFFSET, 0, 0, 0);
    return time
      .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      .toLowerCase()
      .replace(':00', '');
  };
  return `${at(SLEEP_END)} to ${at(SLEEP_START)}`;
}
