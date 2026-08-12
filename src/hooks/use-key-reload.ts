import { useEffect } from "react";

/**
 * Custom hook to trigger a smooth animated exit transition and page reload
 * when the user presses the "-" (hyphen) key outside of text inputs.
 */
export function useKeyReload() {
  useEffect(() => {
    let isReloading = false;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Detect only hyphen / minus key
      if (e.key !== "-" && e.code !== "Minus") return;

      // Ignore key repeat when key is held down
      if (e.repeat) return;

      // Ignore if a reload animation is already in progress
      if (isReloading) return;

      // Do not trigger if focus is on an input, textarea, select, or editable element
      const target = e.target as HTMLElement | null;
      if (target) {
        const tagName = target.tagName ? target.tagName.toLowerCase() : "";
        if (
          tagName === "input" ||
          tagName === "textarea" ||
          tagName === "select" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      // Prevent default hyphen behavior
      e.preventDefault();
      isReloading = true;

      // Trigger CSS exit animation on body
      document.body.classList.add("page-reloading");

      // Execute full page reload once animation completes (~500ms)
      setTimeout(() => {
        window.location.reload();
      }, 500);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
}
