export const LOGO_SPIN_EVENT = "iconfirm:logo-spin";

export function triggerLogoSpin() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(LOGO_SPIN_EVENT));
}
