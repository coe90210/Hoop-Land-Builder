# Hoop Land Builder

A roster, team and league editor for [Hoop Land](https://store.steampowered.com/app/2453660/Hoop_Land/) custom leagues. It runs in your browser, with nothing to download or install.

### [Open Hoop Land Builder](https://coe90210.github.io/hoop-land-builder/)

![Teams grouped by division](docs/teams.png)

## Quick start

1. Open [Hoop Land Builder](https://coe90210.github.io/hoop-land-builder/).
2. Export a custom league from Hoop Land.
3. Drop the `.txt` or `.json` file onto the opening screen, or paste a link to it.
4. Make your changes.
5. Click **Export**, then **Export As**, and save the file.
6. Import that file in Hoop Land as a custom league and start a new season.

Keep your original export as a backup. A season you have already started won't pick up changes.

## What you can do

| Section | What's there |
|---|---|
| **Teams** | Add teams, paste a list of teams, and drag a team into another division |
| **Players** | Search everyone, plus free agents and the draft class |
| **Coaches** | Star ratings, playstyles and coaching skills |
| **Power rankings** | Compare teams and drag a slider to change their dominance |
| **League settings** | League and division names, simulation pace, rules and sliders |

Inside a team there are tabs for its roster, dominance, coach, front office facilities, and name, colors and icon.

![Generating a roster](docs/generator.png)

### Generate a roster

Open a team and click **Generate**. Choose the size, age range, skin and hair mix, and either a skill range from 1 to 10 or a dominance level. You see every player first and can reroll one or all of them.

### Paste players

One player per line. Only the name is required, and details can be in any order:

```text
Marcus Hill, PG, 8
Leo Grant, C, 6, 6'10, 240lb, #44, age 17
Dante Cruz, SF, 9, 5*
```

`1` to `10` is skill, `11` and up is age, `6'4` is height, `#23` is the jersey number and `4.5*` is potential.

### Paste teams

City, name, abbreviation, two colors and dominance (0 to 100):

```text
Bakersfield, Drillers, BAK, #10316B, #F7AC37, 80
Merced, Bears
```

### Keyboard

- **Enter** and **Shift+Enter** move down and up a roster column
- **Ctrl+Z** and **Ctrl+Shift+Z** undo and redo
- **Esc** closes a popup or the player editor

## How the ratings work

- **Skill 1–10** is half a player's average skill and half how well those skills fit his position.
- **Dominance** compares a team's starters and top three bench players with the rest of the league. 50 is average.
- **Coach stars** come from the coach's three skills added together.

These are estimates worked out from exported files, not Hoop Land's own formulas. A stronger team should win more often, but single games can still go either way.

## Good to know

- Your league stays in your browser. It is only read from the internet if you paste a link, and team icons load from the links in your file.
- Work is autosaved in the browser you are using. Export to keep a real copy.
- Links work from Dropbox, GitHub, Pastebin and direct file links. Sites such as Google Drive block other pages from reading their files, so download the file first.
- **Export As** opens a save window in Chrome and Edge. Other browsers save to your downloads folder.
- Some settings are stored as plain numbers in the export. A few labels, such as coach styles and facility names, are best guesses. Corrections are welcome.
- Hair style IDs match the game, but the small portraits use a generic haircut.

## Using it offline

The whole tool is one file. Download [`index.html`](index.html) and double-click it.

## Building from source

The code is in `src/`. After editing it, run this with Python 3.8 or newer:

```bash
python build.py
```

That rebuilds `index.html` with the font and background included.

## Credits

- Export format details were cross-checked with [HooplandDraftGen](https://github.com/PC988/HooplandDraftGen) and [HoopLandSaveEdit](https://github.com/luamanLOL/HoopLandSaveEdit).
- Font: [Source Sans 3](https://github.com/adobe-fonts/source-sans). Icons: [Lucide](https://lucide.dev).

## License

[MIT](LICENSE). The font and icons have their own licenses, listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

This is an unofficial fan project. It is not made or endorsed by Koality Game, the developer of Hoop Land.
