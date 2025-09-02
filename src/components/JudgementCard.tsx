import { type Judgement } from "../types";

export default function JudgementCard({ j }: { j: Judgement }) {
  return (
    <article style={{ 
      border: "1px solid #eee", 
      padding: 16, 
      borderRadius: 8, 
      backgroundColor: "#fff",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      transition: "box-shadow 0.2s ease"
    }}>
      <h3 style={{ margin: "0 0 8px 0", fontSize: "16px", lineHeight: "1.4" }}>{j.title}</h3>
      <div style={{ fontSize: 12, color: "#666", marginBottom: 8 }}>
        {new Date(j.date).toLocaleDateString()} • {j.provision ?? "—"}
      </div>
      <p style={{ margin: "8px 0", fontSize: "14px", lineHeight: "1.5", color: "#333" }}>{j.summary}</p>
      
      {j.questionOfLaw && (
        <div style={{ margin: "8px 0", padding: "8px", backgroundColor: "#f8f9fa", borderRadius: 4 }}>
          <strong style={{ fontSize: "12px", color: "#666" }}>Question of Law:</strong>
          <p style={{ margin: "4px 0 0 0", fontSize: "13px", fontStyle: "italic" }}>{j.questionOfLaw}</p>
        </div>
      )}
      
      {j.implications && (
        <div style={{ margin: "8px 0", padding: "8px", backgroundColor: "#fff3cd", borderRadius: 4 }}>
          <strong style={{ fontSize: "12px", color: "#856404" }}>Implications:</strong>
          <p style={{ margin: "4px 0 0 0", fontSize: "13px" }}>{j.implications}</p>
        </div>
      )}
      
      {j.link && (
        <div style={{ margin: "8px 0" }}>
          <a 
            href={j.link} 
            target="_blank" 
            rel="noreferrer"
            style={{ 
              color: "#007bff", 
              textDecoration: "none", 
              fontSize: "13px",
              fontWeight: "500"
            }}
          >
            View Full Judgement →
          </a>
        </div>
      )}
      
      <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: "4px" }}>
        {j.tags.map((t: string) => (
          <span 
            key={t} 
            style={{ 
              padding: "4px 8px", 
              border: "1px solid #ddd", 
              borderRadius: 12, 
              fontSize: "11px",
              backgroundColor: "#f8f9fa",
              color: "#495057"
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
