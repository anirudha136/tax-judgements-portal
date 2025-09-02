

export default function FilterBar({
  search, setSearch, tags, selectedTags, setSelectedTags
}: {
  search: string; setSearch: (s: string) => void;
  tags: string[]; selectedTags: string[]; setSelectedTags: (t: string[]) => void;
}) {
  const toggleTag = (t: string) => {
    setSelectedTags(selectedTags.includes(t) ? selectedTags.filter(x=>x!==t) : [...selectedTags, t]);
  };
  return (
    <div style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search (title / summary / provision)" style={{ padding: 8, flex: 1 }} />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {tags.map(t => (
          <button key={t} onClick={() => toggleTag(t)} style={{ padding: "6px 8px", borderRadius: 6, background: selectedTags.includes(t) ? "#111" : "#fff", color: selectedTags.includes(t) ? "#fff" : "#111", border: "1px solid #ddd" }}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
