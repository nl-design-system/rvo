/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 *
 * Copy buttons of component examples, following the Modern Web Guidance "copy-button" guide:
 * Invoker Commands (`command="--copy"` + `commandfor`) with a click fallback for older browsers.
 * The status element next to the button is the visible feedback and the live region.
 */
const timers = new WeakMap<Element, ReturnType<typeof setTimeout>>();
let lastMessage = '';

const report = (button: HTMLElement, ok: boolean): void => {
  const status = button.nextElementSibling;
  if (!status) return;
  clearTimeout(timers.get(button));
  let message = ok ? 'Gekopieerd' : 'Kopiëren is mislukt';
  // VoiceOver skips a message that is the same as the previous one.
  if (message === lastMessage) message += '\u00A0';
  lastMessage = message;
  status.textContent = '';
  requestAnimationFrame(() => (status.textContent = message));
  timers.set(
    button,
    setTimeout(() => (status.textContent = ''), 2000),
  );
};

const copy = async (button: HTMLElement, target: HTMLElement): Promise<void> => {
  const text = target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    report(button, true);
  } catch {
    report(button, false);
  }
};

if ('CommandEvent' in window) {
  // `command` events do not bubble: listen in the capture phase.
  document.addEventListener(
    'command',
    (event) => {
      const { command, source, target } = event as Event & {
        command: string;
        source: HTMLElement;
        target: HTMLElement;
      };
      if (command === '--copy') copy(source, target);
    },
    true,
  );
} else {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = (event.target as Element).closest<HTMLElement>('button[command="--copy"]');
    const target = button && document.getElementById(button.getAttribute('commandfor') ?? '');
    if (button && target) copy(button, target);
  });
}
