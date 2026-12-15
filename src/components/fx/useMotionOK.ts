/** True on devices with a mouse and no reduced-motion preference. */
export function motionOK(needsFinePointer = false) {
  if (typeof window === "undefined") return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (needsFinePointer && !matchMedia("(pointer: fine)").matches) return false;
  return true;
}
