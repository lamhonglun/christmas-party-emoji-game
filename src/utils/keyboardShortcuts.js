/**
 * Host keyboard bindings for the game stage.
 * Space pause/resume, 1 hint 1, 2 hint 2, Enter reveal,
 * Right Arrow next, Left Arrow previous.
 */
export function bindGameKeys(handlers) {
  function onKeyDown(event) {
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) {
      return;
    }

    switch (event.code) {
      case 'Space':
        event.preventDefault();
        handlers.toggleTimer?.();
        break;
      case 'Digit1':
      case 'Numpad1':
        event.preventDefault();
        handlers.hint1?.();
        break;
      case 'Digit2':
      case 'Numpad2':
        event.preventDefault();
        handlers.hint2?.();
        break;
      case 'Enter':
      case 'NumpadEnter':
        event.preventDefault();
        handlers.reveal?.();
        break;
      case 'ArrowRight':
        event.preventDefault();
        handlers.next?.();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        handlers.prev?.();
        break;
      default:
        break;
    }
  }

  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}
