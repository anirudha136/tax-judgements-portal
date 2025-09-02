import { useMemo, useState } from "react";
import { loadJudgements } from "../utils/storage";
import JudgementCard from "../components/JudgementCard";
import FilterBar from "../components/FilterBar";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const judgements = useMemo(() => loadJudgements(), []);
  const allTags = useMemo(() => Array.from(new Set(judgements.flatMap(j => j.tags))).slice(0, 12), [judgements]);

  console.log("Home component rendering, judgements count:", judgements.length);

  const filtered = judgements
    .filter(j => {
      const q = search.trim().toLowerCase();
      if (q) {
        const hay = (j.title + " " + j.summary + " " + (j.provision ?? "")).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (selectedTags.length > 0) {
        return selectedTags.every(t => j.tags.includes(t));
      }
      return true;
    })
    .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div>
      <h1>Recent Judgements</h1>
      <FilterBar search={search} setSearch={setSearch} tags={allTags} selectedTags={selectedTags} setSelectedTags={setSelectedTags} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 12 }}>
        {filtered.map(j => <JudgementCard key={j.id} j={j} />)}
      </div>
      {filtered.length === 0 && <p style={{ marginTop: 24 }}>No judgments found for your search/filters.</p>}
    </div>
  );
}
