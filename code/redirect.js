// /code/<anything> -> CODE_BASE/<anything>. The target is set only here.
var CODE_BASE = "https://github.com/ConversationFit/ConversationFit";

function codeTarget(path, search, hash) {
  var m = /^\/code(?:\/(.*))?$/.exec(path);
  if (!m) return null;
  var rest = m[1] || "";
  return CODE_BASE + (rest ? "/" + rest : "") + (search || "") + (hash || "");
}

if (typeof window !== "undefined") {
  var t = codeTarget(location.pathname, location.search, location.hash);
  if (t) location.replace(t);
}
if (typeof module !== "undefined") module.exports = codeTarget;
