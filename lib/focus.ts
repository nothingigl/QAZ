export function trapFocus(event: KeyboardEvent, container: Element | null) {
  if (event.key !== "Tab" || !container) return;
  const elements = container.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),select,input,textarea,[tabindex="0"]');
  const first = elements[0], last = elements[elements.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}
