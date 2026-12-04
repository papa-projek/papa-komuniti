"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Post = { id: number; name: string | null; text: string };

export default function KnowledgeBoard() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [err, setErr] = useState("");

  const load = () => api<Post[]>("/api/knowledge").then(setPosts).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  async function share() {
    if (!text.trim()) return;
    try {
      await api("/api/knowledge", { method: "POST", body: JSON.stringify({ name, text }) });
      setText("");
      setErr("");
      load();
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  return (
    <>
      <div className="item">
        <h4>Kongsi ilmu anda</h4>
        <p>Tip, templat prompt atau pengajaran daripada gig multi-agent.</p>
        <div className="kt">
          <input placeholder="Nama (pilihan)" value={name} maxLength={100} onChange={(e) => setName(e.target.value)} />
          <textarea placeholder="Apa yang anda pelajari?" value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} />
          <button className="btn" style={{ marginTop: 10 }} onClick={share}>Kongsi</button>
          {err && <p style={{ marginTop: 8 }}>{err}</p>}
        </div>
      </div>
      {posts.length === 0 ? <p>Belum ada perkongsian. Jadilah yang pertama.</p> :
        posts.map((p) => (
          <div className="item" key={p.id}><h4>{p.name || "Ahli komuniti"}</h4><p>{p.text}</p></div>
        ))}
    </>
  );
}
