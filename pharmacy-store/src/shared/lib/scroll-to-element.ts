/**
 * Доскроллим до элемента
 * @param element
 * @param yOffset
 * @param behavior
 */
export function scrollToElement(
  element: Element,
  yOffset = 0,
  behavior: ScrollBehavior = 'smooth',
) {
  if (element) {
    const scrollY = window.scrollY || window.pageYOffset;
    const top = element.getBoundingClientRect().top + scrollY + yOffset;
    window.scrollTo({ top, behavior });
  }
}
