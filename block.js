// Blocked IDs — single source of truth.
// Assigned onto window (not top-level const) so an old cached app.js from
// before block.js was split out can still declare its own BLOCKED_MOVIES
// without throwing "Identifier 'BLOCKED_MOVIES' has already been declared"
// (which would stop app.js before RW / isBlocked / SB are defined).
// DF_BLOCKED_* is the current, unshadowable source used by new scripts;
// BLOCKED_* stays as a legacy alias for cached page scripts.
(function () {
  const movies = new Set([1163258, 969492, 634649, 957452, 299534, 1457866, 1288445, 940009, 1457866, 1532610]);
  const shows  = new Set([81329, 94722, 112470, 259288]);
  window.DF_BLOCKED_MOVIES = movies;
  window.DF_BLOCKED_SHOWS  = shows;
  window.BLOCKED_MOVIES = movies;
  window.BLOCKED_SHOWS  = shows;

  const path = location.pathname.toLowerCase();
  const id = Number(new URLSearchParams(location.search).get("id"));
  if (!id) return;
  const isShow = path.includes("players");
  if ((isShow && shows.has(id)) || (!isShow && path.includes("player") && movies.has(id))) {
    location.replace("/");
  }
})();
