export function shouldBlurLink(
  event: Pick<MouseEvent, 'detail'>,
  target: { closest: (selector: string) => Element | null } | null
): Element | null {
  if (event.detail <= 0) return null;
  return target?.closest?.('a[href]') ?? null;
}

export function handlePointerLinkClick(event: MouseEvent): void {
  if (event.detail <= 0) return;
  const target = event.target as Element | null;
  const link = target?.closest?.('a[href]') as HTMLElement | null;
  if (link && typeof link.blur === 'function') {
    link.blur();
  }
}

let isInitialized = false;

export function initPointerLinkBlur(): void {
  if (isInitialized) return;
  if (typeof document === 'undefined') return;

  if (document.documentElement.dataset.linkBlurInitialized === 'true') {
    isInitialized = true;
    return;
  }

  document.addEventListener('click', handlePointerLinkClick);
  document.documentElement.dataset.linkBlurInitialized = 'true';
  isInitialized = true;
}
