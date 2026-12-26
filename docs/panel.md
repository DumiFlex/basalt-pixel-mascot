# One panel, in every place

The mascots' panel is drawn by different code in different places, but it is the same panel: whoever knows one finds everything in the others. Change one, and change the others with it, or say in the pull request what is left.

## Three kinds of controls

| Kind    | What a click does                       | How it looks                                          |
| ------- | --------------------------------------- | ----------------------------------------------------- |
| Tabs    | Shows something else, and nothing more  | Words with a line under the chosen one                |
| Answers | Sets something, one of a few            | One bar with all answers in it, the chosen one tinted |
| Buttons | A mascot does something, or you buy one | Stands alone, on a ground of its own                  |

A switch is for on and off, a slider for how much. A button that changes its words, like _Play ball_, stands last in its row, so it pushes nobody away.

## The pages

**Care** (snacks, with this one, all together: _Games_, _Cosy_, _Pranks_; _Windows: Show me_), **Outfits** (_Head_, _Neck_, _Hand_, _Costumes_, _Colours_), **Finds** (_Secrets_, _Achievements_), **Settings** (the six below). What is in brackets and slanted is a small tab.

## On the stage

At the top right, from left to right: the coins, _quiet for now_ (the moon), _clicks go through them_ (the pointer), the sound, close. These are the switches you want at hand on every page, so _clicks go through them_ is only here and not in the settings.

## A new version

Under the stage, on every page: _Version 1.4.0 is here_, the button that gets it, _What is new_, and a cross that hides the line until the next version. It is there only while there is something new, takes no room otherwise, and stays under App when it was hidden. The parcel a mascot brings leads here. What the button does is up to the place: DeepSeek Harness opens its Plugins page, OpenCode installs it (terminal) or opens its settings (app), Claude shows the two commands, Windows downloads the file.

## The settings

Always these six, in this order, and the rows in this order. A place leaves out what it doesn't have.

| Tab       | What it answers                      | Rows                                                                                                                                                                                                                                                                                                                            |
| --------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mascots   | Who is here, and how do they look?   | Show mascots, Who is here, Size, Dress for the season, Your own mascots. _DeepSeek Harness: From other plugins_                                                                                                                                                                                                                 |
| Places    | Where may they be?                   | Where they may go, How much they wander, Home side, Everybody back home. _DeepSeek Harness: places of other plugins, under the map_, _Windows: Screens, Programs_                                                                                                                                                               |
| Behaviour | What do they do by themselves?       | Secrets happen, Things lying around, Tidied up after, Fall asleep after, Get peckish now and then, Speech bubbles, Look at the pointer, Keep me company while I type, Shake the window, Helpers for subagents. _Windows: Play with windows, Dance to music, Gus may take your pointer, Early to bed at night, Mind the battery_ |
| Sound     | When are they loud, and when quiet?  | Volume, Stereo or single, Quiet mode, Quiet hours, Hold still while I type                                                                                                                                                                                                                                                      |
| Progress  | What is open, and how do I get more? | Open everything now, Earn snacks, Start over                                                                                                                                                                                                                                                                                    |
| App       | How does this program behave?        | The version that runs, and the newer one when there is one, Tell me about new versions. What is about the program and not about the mascots (_open this panel in_, _start with Windows_, _hide from recordings_, _button in the title bar_, _drawn as_), then Reset settings, Credits                                           |

**Show mascots** is the first of all. Off means off: nobody is drawn or heard and no clock runs, also after a restart, and the last mascot you send out switches it off too. The panel then has this one switch and says how to get back to it, so there is no need to remove the plugin.

Something new goes where its question is, also when only one place has it. **App** is not for leftovers: what a mascot does belongs under Behaviour, even if only Gus does it on Windows. In its tab it stands after what every place has, and what can't be undone stands last.

The words are those of [plugin/src/words.js](../plugin/src/words.js).

## Things from other plugins

What another plugin brings ([how](other-plugins.md)) stands with everything of its kind, after ours or where its price puts it, and carries a badge with the name of the plugin. Each plugin has one switch, last under Mascots.
