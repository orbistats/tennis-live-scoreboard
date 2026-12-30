// Maps Orbistats tennis Livescore messages: totals are sets, "Game" holds current points.
export function applyMessages(store, messages = []) {
  for (const m of messages) {
    const d = m.data, order = m.version ?? m.id;
    if (d?.sport !== 'Tennis' || d.dataType !== 'Livescore' || !d.orbistatsId) continue;
    const old = store.get(d.orbistatsId);
    if (old && order <= old.order) continue;
    if (d.live === false) { store.delete(d.orbistatsId); continue; }
    const s = d.score && typeof d.score === 'object' ? d.score : null;
    const periods = s?.periods ?? [];
    const game = periods.find(p => p.name === 'Game');
    store.set(d.orbistatsId, {
      order, id: d.orbistatsId, league: d.league ?? 'Tennis',
      home: d.homeParticipantName ?? old?.home, away: d.awayParticipantName ?? old?.away,
      homeSets: s?.totalHomeScore ?? old?.homeSets ?? null,
      awaySets: s?.totalAwayScore ?? old?.awaySets ?? null,
      sets: s ? periods.filter(p => /^\d+$/.test(p.name)).map(p => ({ name: p.name, home: p.homeScore, away: p.awayScore })) : old?.sets ?? [],
      points: s ? (game ? { home: game.homeScore, away: game.awayScore } : null) : old?.points ?? null,
      stats: s?.totalStatistics ?? old?.stats ?? []
    });
  }
  return store;
}
