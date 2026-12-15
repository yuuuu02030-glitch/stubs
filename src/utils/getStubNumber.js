export function getStubNumber(stubs, id) {
  const watched = stubs
    .filter((s) => s.status === "watched")
    .sort((a, b) => a.watched_on.localeCompare(b.watched_on));

  return watched.findIndex((s) => s.id === id) + 1;
}
