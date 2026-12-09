export const OPEN_INTERNSHIP_EVENT = 'inno:open-internship';

/** Dispatches a global event to open the college internship lead modal. */
export function openInternshipPopup() {
  window.dispatchEvent(new CustomEvent(OPEN_INTERNSHIP_EVENT));
}
