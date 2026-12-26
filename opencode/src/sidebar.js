/* How wide the sidebar on the left is, or 0 while it is shut. The app doesn't tell, and draws what is in it all the same. But it
   tells how wide the side panel on the right would be: what is left of the window beside the sidebar and the chat. The chat is as
   wide as ever when the sidebar opens or shuts, so then that number jumps by the width of the sidebar. */
const GAPS = 24, // at both ends of the window and between the chat and the side panel
  CHAT = 600, // how wide the chat is beside the side panel until somebody drags it
  NARROW = [480, 800], // how wide the side panel is where there isn't enough room for all
  LITTLE = [450, 320], // the chat and the side panel in a small window. In a still smaller one both are that much narrower
  DRAGGED = 400, // the chat there, once somebody dragged it
  USUAL = 240,
  LEAST = 136, // the sidebar can't be dragged narrower than this, or wider than that
  MOST = 640;

/* A side panel that narrow gave way so that the chat keeps its least width, and the chat is anything from there to its usual
   width. That is less than a sidebar is wide, so it still tells whether there is one */
const gave = side => NARROW.includes(Math.round(side));

/* how wide the chat can be beside a side panel of that width */
const chats = side => {
  if (gave(side)) return [];
  if (side > NARROW[0]) return [CHAT];
  const part = side / LITTLE[1];
  return part < 1 ? [LITTLE[0] * part, DRAGGED * part] : [LITTLE[0]];
};

export function createSidebar() {
  let was = null,
    wide = null;
  const fits = n => n !== null && n >= LEAST && n <= MOST;
  /* bar: how wide the sidebar is, when the pointer found it out */
  /* drawn: whether the app has a sidebar at all, side: how wide the side panel is or would be, like: what else that hangs on */
  return ({ window, side, drawn, like, bar = null }) => {
    if (!drawn || window <= 3 * USUAL) {
      was = null;
      return 0;
    }
    if (bar !== null) {
      wide = bar < LEAST / 2 ? 0 : fits(Math.round(bar)) ? Math.round(bar) : (wide ?? USUAL);
      was = { window, side, like, sure: true };
      return wide;
    }
    if (was?.window === window && was.side === side && was.like === like) {
      was.sure = true;
      return wide;
    }
    /* Right after the window got another size the app still tells the old width of the side panel. Then it can leave the chat less
       than it ever gets, and what changes next is no sidebar that opens or shuts */
    if (window - GAPS - side < DRAGGED * Math.min(1, side / LITTLE[1]) - 1) return wide ?? USUAL;
    const same = was?.window === window && was.like === like,
      jump = same && was.sure ? Math.round(was.side - side) : 0,
      /* how wide the sidebar can be, if nobody dragged a chat in a larger window */
      rests = chats(side).map(chat => Math.round(window - GAPS - side - chat)),
      least = window - GAPS - side - CHAT,
      likely = (gave(side) ? [wide, 0, USUAL] : [0, USUAL, wide]).find(n =>
        gave(side) ? n !== null && n >= least && n <= least + CHAT - LITTLE[0] : rests.includes(n),
      ),
      /* the chat keeps its least width before the side panel gives way, and there may be no room left for a sidebar */
      full = side >= LITTLE[1] && window - GAPS - side - DRAGGED < (wide || USUAL),
      rest = full ? 0 : (likely ?? rests[0] ?? null);
    if (rest === 0) wide = 0;
    else if (gave(side) && likely) wide = likely;
    else if (wide === null) wide = fits(rest) ? rest : USUAL;
    else if (jump && jump === -wide) wide = 0;
    else if (!wide && fits(jump)) wide = jump;
    else if (rest === USUAL) wide = USUAL;
    was = { window, side, like, sure: !was || same };
    return wide;
  };
}
