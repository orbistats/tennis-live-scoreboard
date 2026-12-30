![Tennis Live Scoreboard by Orbistats](assets/banner.svg)

# Tennis Live Scoreboard

[Features](#features) · [Quickstart](#quickstart) · [Architecture](#architecture) · [Score mapping](#score-mapping) · [Resources](#resources)

A small Node.js scoreboard showing live sets, games, points and match statistics from [Orbistats tennis data](https://orbistats.com/sports/tennis.html). Educational example, not an official SDK.

## Features
- Set-by-set table with current game points
- Match statistics such as aces and double faults
- Cursor polling with duplicate protection
- Server-side key and a demo mode

## Quickstart
Requires Node.js 18+ (20.12+ to load `.env`).
```bash
git clone https://github.com/orbistats/tennis-live-scoreboard.git
cd tennis-live-scoreboard
npm start   # http://localhost:3000, demo mode
npm test
```
For real data, [request access](https://orbistats.com/request-access.html), copy `.env.example` to `.env` and set both values.

## Architecture
```mermaid
flowchart LR
  A[Orbistats feed] -->|X-Customer-Key| B[server.js]
  B --> C[lib/tennis.js]
  C --> D[/api/matches]
  D --> E[Browser]
```

## Score mapping
| Field | Meaning |
| --- | --- |
| `totalHomeScore`, `totalAwayScore` | Sets won (numbers) |
| `periods[]` named `"1"`, `"2"` | Games in each set (strings) |
| `periods[]` named `"Game"` | Current game points |
| `totalStatistics[]` | `Ace`, `Break`, `DoubleFault`, `WinPointsPercentage` |

See the [tennis live scores guide](https://docs.orbistats.com/sports/tennis/live-scores.html) and [score schema](https://docs.orbistats.com/data-dictionary/score-schema.html). Server indicator and tie-break detail are not shown.

## Resources
- [Live Sports Scores API](https://orbistats.com/api/live-scores-api.html)
- [Sports Statistics API](https://orbistats.com/api/sports-statistics-api.html)
- [Sports Odds API](https://orbistats.com/api/odds-api.html)
- [Orbistats API Documentation](https://docs.orbistats.com/) · [Pricing](https://orbistats.com/pricing.html)

## License
Code: MIT. Feed data follows [Orbistats data licensing](https://orbistats.com/data-licensing.html).
