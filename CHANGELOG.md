# Changelog — Jeff's Board Game Scoring

All notable changes to this app are tracked here. Version number shown in small
text at the bottom of the home screen in the app itself.

Note: v1.0.0 below is a baseline snapshot of everything built before version
tracking started (2026-08-08) — individual dates for those earlier changes
weren't reliably recorded, so they're bundled together as the starting point.
Every entry from v1.1.0 onward has an accurate date.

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
