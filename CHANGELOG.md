# Changelog — Jeff's Board Game Scoring

All notable changes to this app are tracked here. Version number shown in small
text at the bottom of the home screen in the app itself.

Note: v1.0.0 below is a baseline snapshot of everything built before version
tracking started (2026-08-08) — individual dates for those earlier changes
weren't reliably recorded, so they're bundled together as the starting point.
Every entry from v1.1.0 onward has an accurate date.

## [2.0.1] - 2026-12-25
### Removed
- The built-in Dice Game 30 button on the New game screen. The Elimination
  game type is still available, so the game can be set up by hand.
### Changed
- With no past games to choose from, New game opens straight to the rules.

## [2.0.0] - 2026-12-25
### Added
- New Scoreboard design. The layout follows the number of players: full rows
  (2-4), slim rows (5-6), two columns (7 or more).
- Built-in number pad with +/- and Next player. Number keys work on a computer.
- Standings button and leader line for groups of 5 or more.
- One-tap setup for games you've played before, and Rematch.
- Stats can be filtered by game. Players are ranked after 3 games.
- Works offline after the first visit. The screen stays on while scoring where
  the phone allows it.
### Changed
- A game no longer ends by itself. When the end is reached, choose Finish game
  or Undo round, or keep scoring.
- Each player keeps the same color in every new game.
- Undo Round puts the scores back in the boxes instead of deleting them.
- Backup and sharing moved to Settings.
### Fixed
- Timer sound now starts from the tap, so iPhones don't block it. Added a sound
  test and a "Time's up" flash.

## [1.7.2] - 2026-12-25
### Fixed
- Starting a new game no longer erases one in progress. You can save it to
  history, discard it, or keep playing it.
- Opening a past game while another is in progress now shows the right game.
- A game that ended because of a typo can continue: correct the score, or tap
  "Reopen this game" on the final screen.
- Scores you've typed but not saved survive sorting, cancelling Undo, and
  closing the app.
- Editing a round leaves a late joiner's blank rounds blank.
- Renaming a player updates past games, so stats stay in one place.
- Removing players until one is left ends an elimination game.
- The roster no longer accepts the same name twice.
- "Who Goes First?" skips players who are out.
### Changed
- Late joiners start at 0 by default, and the group can type any starting
  score. In elimination games it asks how many points they have left.
- The browser's own pop-ups are gone; every message now appears in the app.

## [1.7.1] - 2026-10-23
### Changed
- Elimination games now count DOWN: everyone starts at the starting score
  (30 for Dice Game 30), points entered each round are taken off, and a
  player is out at zero or below (or strictly below zero, if chosen). The
  scorecard shows a "Start" row and a "Left" row. Last player left wins.
  Previously the game counted up from 0, which didn't match how Jeff plays.
- Setup wording updated to match (starting score, "zero or below").

## [1.7.0] - 2026-10-23
### Added
- New "Elimination" game type, built to match the rules of Dice Game 30
  (tightarsetraveller.com/dice-game-30s). Scores count up and lowest wins.
  A player is out when their score reaches the limit; out players stay on
  the scorecard, greyed out with a ✕, and are skipped in later rounds.
- One-tap "Use Dice Game 30 settings" button on game setup (limit 30,
  at-or-above, last player left wins, lowest wins).
- Settings: out score; out "at or above" vs "over" the limit (the site words
  this both ways); game ends when one player is left, or when the first
  player is out (the site's main version).
- If the last players go out in the same round, the lowest score wins.
- Fix a Round re-checks who is out, so a corrected score can bring a player
  back in or knock someone out.
### Note
- Starting score is 0 (the site doesn't state one). Elimination games need
  at least 2 players.

## [1.6.0] - 2026-10-09
### Added
- Negative scores: a ± button now sits next to every score box (new
  round and Fix a Round). Tap it to flip a score between positive and
  negative. Reason: the iPhone number pad has no minus key, so negatives
  couldn't be typed before. Typing "-" yourself still works on keyboards
  that have it.

## [1.5.0] - 2026-08-14
### Fixed
- Root cause found for Remove Player, Undo Last Round, End Game Now, and
  Discard Game all appearing to do nothing: every one of them relied on the
  browser's native confirm() popup, which was apparently being silently
  blocked in the reporting user's browser context. Every confirmation
  dialog in the app (7 total, including roster delete and backup replace)
  has been replaced with a custom in-app confirmation screen that doesn't
  depend on that browser API at all.
### Note
- Also fixed a bug introduced while building this fix, before it shipped:
  the new confirmation overlay was being added outside the app's normal
  content area, and closing it wasn't removing it — which would have left
  an invisible screen-covering layer blocking all future taps after using
  any single confirmation. Caught and corrected before release.

## [1.4.4] - 2026-08-14
### Fixed
- Add Player and Remove Player rows were plain `<div>` elements with a
  JavaScript click handler — a pattern that can occasionally fail to
  register taps reliably on iOS Safari. Switched both to real `<button>`
  elements, which iOS guarantees will respond to taps. If this doesn't
  fully resolve it, that's a strong signal something more unusual is going
  on and worth investigating further together.

## [1.4.3] - 2026-08-14
### Changed
- Remove Player and Add Player panels now stay open after each action
  instead of closing immediately, so you can see the row disappear/appear
  in place and add or remove multiple players without reopening the panel
  each time. Previously, removing a player closed the whole panel right
  away, which could look like the tap did nothing if you weren't scrolled
  up to see the scorecard update.

## [1.4.2] - 2026-08-14
### Fixed
- Player names were invisible (dark text on a dark box) in the Remove
  Player and Add Player panels during an active game. Caused by those rows
  inheriting a text color meant for the scorecard's cream background rather
  than their own dark card background. Not a display/device issue — this
  affected every device equally.

## [1.4.1] - 2026-08-14
### Changed
- New home-screen icon: two dice in a muted dusty-blue/mauve palette,
  replacing the earlier tally-mark design. Same filename (icon-180.png),
  so only that image file needs re-uploading — index.html is unchanged.

## [1.4.0] - 2026-08-14
### Removed
- Game templates feature entirely — no more Templates tile, no template
  creation/editing/deletion, no "start from a template" step.
### Changed
- "New Game" now goes straight to game setup in one tap (name, end
  condition, winner rule, players) instead of first asking whether to use a
  template or go custom.
- The game name field no longer shows an example placeholder like
  "e.g. Friday Night Poker" — it's just blank.
- "Resume Previous" (the banner that appears when a game is already in
  progress) remains the way to get back into an unfinished game.

## [1.3.0] - 2026-08-14
### Added
- Home screen version footer now shows the publish date next to the version
  number (e.g. "v1.3.0 · Aug 14, 2026"), so anyone using the app — you or a
  friend — can tell at a glance whether they're on a recent build.

## [1.2.0] - 2026-08-14
### Added
- Player Stats screen (new home tile): leaderboard with games played, wins,
  win %, and longest win streak per player, plus a head-to-head comparison
  picker between any two players.
- Share screen (new home tile): copyable app link, native iOS share sheet
  (AirDrop/Messages/etc.), and a scannable QR code pointing to the app's URL.
- "Play Again" button on any history game — rebuilds a new game with the
  same settings and same players pre-selected (skips anyone no longer in
  your roster, with a heads-up if that happens).
- "− Remove Player" option in Table Tools during an active game, mirroring
  "+ Add Player" — removes someone mid-game with a confirmation.
- Custom home-screen icon (icon-180.png) — requires this file to be
  uploaded to the repo alongside index.html, not just the HTML file alone.

## [1.1.1] - 2026-08-08
### Changed
- Scorecard now defaults to "Sort: Rank" (highest/lowest current standing)
  instead of turn order when you open a game. Still toggleable either way.

## [1.1.0] - 2026-08-08
### Added
- Add a player to an already-started game at any point mid-play. Rounds they
  missed before joining show as blank ("–") rather than zero, and their
  totals only count rounds they actually played in.
- "Fix a Round" dropdown selector at the top of the scorecard — pick a round
  by name (Round 1, Round 2, ...) and its edit panel opens immediately below,
  no scrolling required. Tapping a round number directly in the table below
  still works too; both paths lead to the same editor.

## [1.0.0] - 2026-08-08
Baseline release. Includes everything built up to this point:
- Player roster (unlimited players saved, any number per game)
- Reusable game templates with independent end-condition (manual / fixed
  rounds / first-to-target) and winner-rule (highest / lowest total)
- Round-by-round score entry with live running totals
- Tap-to-edit any past round's score, with automatic winner recalculation
- Undo Last Round
- Full match history with per-game scorecards
- Export/Import backup (JSON) for manual cross-device data transfer, with
  separate Merge and Replace-All options
- Jeff's roster entry always gets a reserved purple color dot
- Rank-sorted vs. turn-order scorecard view toggle
- Table Tools: "Who Goes First?" randomizer and 1:00 / 0:30 turn timer with
  a 3-beep audio alert on completion
- Hosted on GitHub Pages for cross-device access via a single URL
