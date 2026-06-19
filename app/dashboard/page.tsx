"use client";
import { useAuth } from "@/hooks/useAuth";
import { getProjects } from "@/lib/firestore";
import { getVendors } from "@/lib/firestore";
import type { Project } from "@/lib/firestore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building2,
  ChevronRight,
  ClipboardList,
  Plus,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const statusLabel: Record<string, { label: string; color: string }> = {
  draft: { label: "下書き", color: "bg-slate-100 text-slate-600" },
  in_progress: { label: "進行中", color: "bg-blue-100 text-blue-700" },
  completed: { label: "完了", color: "bg-green-100 text-green-700" },
  archived: { label: "アーカイブ", color: "bg-gray-100 text-gray-500" },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [vendorCount, setVendorCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([getProjects(user.uid), getVendors(user.uid)]).then(([p, v]) => {
      setProjects(p);
      setVendorCount(v.length);
      setLoading(false);
    });
  }, [user]);

  const stats = {
    total: projects.length,
    inProgress: projects.filter((p) => p.status === "in_progress").length,
    completed: projects.filter((p) => p.status === "completed").length,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">ダッシュボード</h1>
          <p className="text-gray-500 text-sm mt-1">案件の進捗と全体状況を確認できます</p>
        </div>
        <Link href="/dashboard/projects">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            新規案件
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "総案件数", value: stats.total, icon: ClipboardList, color: "text-blue-600" },
          { label: "進行中", value: stats.inProgress, icon: Building2, color: "text-orange-500" },
          { label: "完了", value: stats.completed, icon: ClipboardList, color: "text-green-600" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-3xl font-bold mt-1">{loading ? "—" : s.value}</p>
                </div>
                <s.icon className={`h-8 w-8 ${s.color} opacity-80`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">最近の案件</h2>
          <Link href="/dashboard/projects">
            <Button variant="ghost" size="sm">
              すべて見る
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-16 rounded-xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="border-2 border-dashed rounded-xl p-10 text-center">
            <ClipboardList className="h-10 w-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 mb-4">まだ案件がありません</p>
            <Link href="/dashboard/projects">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                最初の案件を作成
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {projects.slice(0, 5).map((p) => {
              const st = statusLabel[p.status] ?? statusLabel.draft;
              return (
                <Link key={p.id} href={`/dashboard/projects/${p.id}`}>
                  <div className="flex items-center justify-between p-4 rounded-xl border hover:shadow-sm transition-shadow cursor-pointer bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{p.name}</p>
                        <p className="text-xs text-gray-400">
                          {p.createdAt.toLocaleDateString("ja-JP")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${st.color}`}>
                        {st.label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/dashboard/vendors">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium">下請け業者</p>
                  <p className="text-sm text-gray-500">{loading ? "—" : `${vendorCount}社登録済み`}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Card className="opacity-60">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="font-medium">AI積算</p>
                <p className="text-sm text-gray-500">Phase 4で実装予定</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
