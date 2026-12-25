/* Which of the app's places are on the screen. Nobody says when one goes away; it only isn't drawn anymore. But one that is
   there isn't drawn either while there is nothing new. So one counts as gone when something new came up, the whole window was
   drawn again since, and that place was not. */
const LATE = 400; // ms it may take
export function createSlots(now = Date.now) {
  const there = new Map(); // name -> null when it has drawn what is new, else [since when it hasn't, how often the window has]
  return {
    /* there is something new to draw */
    news() {
      for (const [name, late] of there) if (!late) there.set(name, [now(), 0]);
    },
    /* this place was drawn */
    drew: name => void there.set(name, null),
    /* the whole window was */
    all() {
      for (const [name, late] of there) if (late && ++late[1] > 1 && now() - late[0] > LATE) there.delete(name);
    },
    has: name => there.has(name),
  };
}
