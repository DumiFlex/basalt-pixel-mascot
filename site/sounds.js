/* The button that lets them make noise. Off until you press it, and remembered like everything else on the page. */
export function sounds(button, mascots) {
  const b = button('', () => mascots.set({ sound: !mascots.settings.sound })),
    mark = () => {
      b.textContent = mascots.settings.sound ? 'Switch sounds off' : 'Switch sounds on';
    };
  mascots.subscribe(mark);
  mark();
  return b;
}
