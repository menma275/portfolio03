"use client";

import { WebHaptics, type HapticInput, type TriggerOptions } from "web-haptics";

let instance: WebHaptics | null = null;

function getHaptics(): WebHaptics | null {
  if (typeof window === "undefined") return null;
  if (!instance) {
    instance = new WebHaptics();
  }
  return instance;
}

export function triggerHaptic(
  input: HapticInput = [5],
  options?: TriggerOptions,
): void {
  void getHaptics()?.trigger(input, options);
}
