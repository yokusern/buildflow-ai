"use client";
import { useAuth } from "@/hooks/useAuth";
import { createProject, deleteProject, getProjects, type Project } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Building2, ChevronRight, MoreVertical, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const statusLabel: Record<string, { label: string; color: string }> = {
  draft: { label: "下書き", color: "bg-slate-100 text-slate-600" },
  in_progress: { label: "進行中", color: "bg-blue-100 text-blue-700" },
  completed: { label: "完了", color: "bg-green-100 text-green-700" },
  archived: { label: "アーカイブ", color: "bg-gray-100 text-gray-500" },
};

function CreateProjectDialog({ open, onClose, onCreated }: {
  open: boolean; onClose: () => void; onCreated: () => void;
}) {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = async () => {
    if (!user || !name.trim()) return;
    setSaving(true);
    await createProject(user.uid, { name: name.trim(), description: description.trim() });
    setSaving(false);
    setName(""); setDescription("");
    onCreated();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>新規案件を作成</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <Label htmlFor="name">案件名 *</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)}
              placeholder="○○マンション内装工事 など" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="desc">説明（任意）</Label>
            <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="案件の詳細を入力..." rows={3} className="mt-1" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose}>キャンセル</Button>
            <Button onClick={handleCreate} disabled={!name.trim() || saving}>
              {saving ? "作成中..." : "作成"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function ProjectsPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const load = async () => {
    if (!user) return;
    const p = await getProjects(user.uid);
    setProjects(p);
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`「${name}」を削除しますか？`)) return;
    await deleteProject(id);
    setProjects((p) => p.filter((x) => x.id !== id));
    setMenuOpen(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">案件一覧</h1>
          <p className="text-sm text-gray-500 mt-1">{projects.length}件の案件</p>
        </div>
        <Button onClick={() => setCreating(true)}>
          <Plus className="h-4 w-4 mr-2" />新規案件
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 rounded-xl bg-slate-100 animate-pulse" />)}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-20">
          <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">案件がまだありません</p>
          <Button onClick={() => setCreating(true)}><Plus className="h-4 w-4 mr-2" />最初の案件を作成</Button>
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => {
            const st = statusLabel[p.status] ?? statusLabel.draft;
            return (
              <div key={p.id} className="flex items-center justify-between p-4 rounded-xl border bg-white hover:shadow-sm transition-shadow">
                <Link href={`/dashboard/projects/${p.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                    <Building2 className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium truncate">{p.name}</p>
                    {p.description && <p className="text-sm text-gray-400 truncate">{p.description}</p>}
                    <p className="text-xs text-gray-400">{p.createdAt.toLocaleDateString("ja-JP")}</p>
                  </div>
                </Link>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${st.color}`}>{st.label}</span>
                  <div className="relative" ref={menuOpen === p.id ? menuRef : null}>
                    <button
                      className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"
                      onClick={() => setMenuOpen(menuOpen === p.id ? null : p.id)}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                    {menuOpen === p.id && (
                      <div className="absolute right-0 top-8 z-10 w-40 bg-white border rounded-xl shadow-lg py-1">
                        <Link href={`/dashboard/projects/${p.id}`}>
                          <button className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50">
                            <ChevronRight className="h-4 w-4" />詳細を見る
                          </button>
                        </Link>
                        <button
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                          onClick={() => handleDelete(p.id, p.name)}
                        >
                          <Trash2 className="h-4 w-4" />削除
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CreateProjectDialog open={creating} onClose={() => setCreating(false)} onCreated={load} />
    </div>
  );
}
