/* What the mod keeps with Claude for a session. Writing one draws only the places again that read it: counters are enough,
   because all that is drawn is held in register.js. */
declare module 'claude-code' {
  interface PluginState {
    'pixel-mascots': {
      /** the mascots beside the message box have something new to hear */
      stage: number;
      /** the panel has something new to show */
      panel: number;
    };
  }
}
