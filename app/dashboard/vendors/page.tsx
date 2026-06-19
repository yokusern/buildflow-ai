"use client";
import { useAuth } from "@/hooks/useAuth";
import { createVendor, deleteVendor, getVendors, type Vendor } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Phone, Plus, Trash2, User, Users } from "lucide-react";
import { useEffect, useState } from "react";

function AddVendorDialog({ open, onClose, onAdded }: {
  open: boolean; onClose: () => void; onAdded: () => void;
}) {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", contactPerson: "", phone: "" });
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!user || !form.name || !form.email) return;
    setSaving(true);
    await createVendor(user.uid, form);
    setSaving(false);
    setForm({ name: "", email: "", contactPerson: "", phone: "" });
    onAdded();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>下請け業者を追加</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          {[
            { id: "name", label: "会社名 *", placeholder: "○○建設株式会社", key: "name" as const },
            { id: "email", label: "メールアドレス *", placeholder: "info@example.com", key: "email" as const },
            { id: "contact", label: "担当者名（任意）", placeholder: "山田 太郎", key: "contactPerson" as const },
            { id: "phone", label: "電話番号（任意）", placeholder: "03-0000-0000", key: "phone" as const },
          ].map((f) => (
            <div key={f.id}>
              <Label htmlFor={f.id}>{f.label}</Label>
              <Input id={f.id} value={form[f.key]} onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                placeholder={f.placeholder} className="mt-1" />
            </div>
          ))}
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={onClose}>キャンセル</Button>
            <Button onClick={handleSubmit} disabled={!form.name || !form.email || saving}>
              {saving ? "追加中..." : "追加"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function VendorsPage() {
  const { user } = useAuth();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    if (!user) return;
    const v = await getVendors(user.uid);
    setVendors(v);
    setLoading(false);
  };

  useEffect(() => { load(); }, [user]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`「${name}」を削除しますか？`)) return;
    await deleteVendor(id);
    setVendors((v) => v.filter((x) => x.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">下請け業者</h1>
          <p className="text-sm text-gray-500 mt-1">相見積め依頼の送信先として使用します</p>
        </div>
        <Button onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 mr-2" />業者を追加
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-20 rounded-xl bg-slate-100 animate-pulse" />)}
        </div>
      ) : vendors.length === 0 ? (
        <div className="text-center py-20">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">業者がまだ登録されていません</p>
          <Button onClick={() => setAdding(true)}><Plus className="h-4 w-4 mr-2" />最初の業者を追加</Button>
        </div>
      ) : (
        <div className="space-y-3">
          {vendors.map((v) => (
            <div key={v.id} className="flex items-center justify-between p-4 rounded-xl border bg-white">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">{v.name}</p>
                  <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                    <span className="text-sm text-gray-400 flex items-center gap-1">
                      <Mail className="h-3 w-3" />{v.email}
                    </span>
                    {v.contactPerson && (
                      <span className="text-sm text-gray-400 flex items-center gap-1">
                        <User className="h-3 w-3" />{v.contactPerson}
                      </span>
                    )}
                    {v.phone && (
                      <span className="text-sm text-gray-400 flex items-center gap-1">
                        <Phone className="h-3 w-3" />{v.phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(v.id, v.name)}
                className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <AddVendorDialog open={adding} onClose={() => setAdding(false)} onAdded={load} />
    </div>
  );
}
