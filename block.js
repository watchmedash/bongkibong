const BLOCKED_MOVIES = new Set([1163258, 969492, 634649, 957452, 299534, 1457866, 1288445, 940009, 1457866, 1532610]);
const BLOCKED_SHOWS  = new Set([81329, 94722, 112470, 259288]);

(function() {
  const path = location.pathname.toLowerCase();
  const id = Number(new URLSearchParams(location.search).get("id"));
  if (!id) return;
  const isShow = path.includes("players");
  if ((isShow && BLOCKED_SHOWS.has(id)) || (!isShow && path.includes("player") && BLOCKED_MOVIES.has(id))) {
    location.replace("/");
  }
})();