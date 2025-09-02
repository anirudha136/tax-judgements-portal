import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn } from "../utils/auth";
import { type Judgement } from "../types";
import { loadJudgements, saveJudgements, exportJudgements, importJudgements } from "../utils/storage";
import { nanoid } from "nanoid";

export default function Admin() {
  const nav = useNavigate();
  useEffect(() => {
    if (!isLoggedIn()) nav("/login");
  }, []);

  const [list, setList] = useState<Judgement[]>(() => loadJudgements());
  const [editing, setEditing] = useState<Partial<Judgement> | null>(null);

  useEffect(() => {
    setList(loadJudgements());
  }, []);

  const resetForm = () => setEditing(null);

  const handleSave = (ev?: React.FormEvent) => {
    ev?.preventDefault();
    if (!editing) return;
    const j: Judgement = {
      id: editing.id ?? nanoid(),
      title: editing.title ?? "",
      link: editing.link,
      summary: editing.summary ?? "",
      questionOfLaw: editing.questionOfLaw,
      implications: editing.implications,
      tags: (editing.tags ?? []).map(t => t.trim()).filter(Boolean),
      provision: editing.provision,
      date: editing.date ?? new Date().toISOString(),
    };
    const updated = list.some(x => x.id === j.id) ? list.map(x => x.id === j.id ? j : x) : [j, ...list];
    saveJudgements(updated);
    setList(updated);
    resetForm();
  };

  const handleEdit = (id: string) => {
    const j = list.find(x => x.id === id)!;
    setEditing(j);
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this judgement?")) return;
    const updated = list.filter(x=>x.id !== id);
    saveJudgements(updated);
    setList(updated);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    await importJudgements(e.target.files[0]);
    const updated = loadJudgements();
    setList(updated);
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div style={{ display: "flex", gap: 16 }}>
        <form onSubmit={handleSave} style={{ flex: 1, display: "grid", gap: 8 }}>
          <input placeholder="Title" value={editing?.title ?? ""} onChange={e=>setEditing({...editing, title: e.target.value})} required/>
          <input placeholder="Link (optional)" value={editing?.link ?? ""} onChange={e=>setEditing({...editing, link: e.target.value})}/>
          <textarea placeholder="Summary" rows={4} value={editing?.summary ?? ""} onChange={e=>setEditing({...editing, summary: e.target.value})}/>
          <input placeholder="Question of law" value={editing?.questionOfLaw ?? ""} onChange={e=>setEditing({...editing, questionOfLaw: e.target.value})}/>
          <textarea placeholder="Implications" rows={2} value={editing?.implications ?? ""} onChange={e=>setEditing({...editing, implications: e.target.value})}/>
          <input placeholder="Tags comma separated" value={(editing?.tags || []).join(", ")} onChange={e=>setEditing({...editing, tags: e.target.value.split(",").map(s=>s.trim())})}/>
          <input placeholder="Provision" value={editing?.provision ?? ""} onChange={e=>setEditing({...editing, provision: e.target.value})}/>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit">Save</button>
            <button type="button" onClick={resetForm}>Clear</button>
            <button type="button" onClick={() => exportJudgements()}>Export JSON</button>
            <label style={{ cursor: "pointer" }}>
              <input type="file" accept="application/json" onChange={handleImport} style={{ display: "none" }} />
              <span style={{ padding: "6px 8px", border: "1px solid #ddd", borderRadius: 6 }}>Import JSON</span>
            </label>
          </div>
        </form>

        <div style={{ flex: 1 }}>
          <h3>All entries</h3>
          <div style={{ display: "grid", gap: 8 }}>
            {list.map(j => (
              <div key={j.id} style={{ border: "1px solid #eee", padding: 8, borderRadius: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <strong>{j.title}</strong>
                    <div style={{ fontSize: 12, color: "#666" }}>{new Date(j.date).toLocaleString()}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={()=>handleEdit(j.id)}>Edit</button>
                    <button onClick={()=>handleDelete(j.id)}>Delete</button>
                  </div>
                </div>
                <div style={{ marginTop: 6 }}>
                  <div style={{ fontSize: 13 }}>{j.summary}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}