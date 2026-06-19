"use client";
import { getProject, updateProject, type Project, type ProjectStatus } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Building2, ClipboardList, FileText, Upload } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const statusOptions: { value: ProjectStatus; label: string }[] = [
  { value: "draft", label: "下書き" },
  { value: "in_progress", label: "進行中" },
  { value: "completed", label: "完了" },
  { value: "archived", label: "アーカイブ" },
];

const statusColor: Record<ProjectStatus, string> = {
  draft: "bg-slate-100 text-slate-600",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
  archived: "bg-gray-100 text-gray-500",
};

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    getProject(params.id).then((p) => {
      setProject(p);
      setLoading(false);
    });
  }, [params.id]);

  const handleStatusChange = async (status: ProjectStatus) => {
    if (!project) return;
    setUpdatingStatus(true);
    await updateProject(project.id, { status });
    setProject((prev) => prev ? { ...prev, status } : null);
    setUpdatingStatus(false);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
        <div className="h-8 w-64 bg-slate-100 rounded" />
        <div className="h-32 bg-slate-100 rounded-xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-gray-500">案件が見つかりません</p>
        <Link href="/dashboard/projects">
          <Button className="mt-4">案件一覧に戻る</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link href="/dashboard/projects">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[project.status]}`}>
              {statusOptions.find((s) => s.value === project.status)?.label}
            </span>
          </div>
          {project.description && (
            <p className="text-gray-500 text-sm">{project.description}</p>
          )}
          <p className="text-xs text-gray-400 mt-1">
            作成日: {project.createdAt.toLocaleDateString("ja-JP")}
          </p>
        </div>

        {/* Status selector */}
        <div className="shrink-0">
          <select
            value={project.status}
            onChange={(e) => handleStatusChange(e.target.value as ProjectStatus)}
            disabled={updatingStatus}
            className="text-sm border rounded-lg px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* PDF Upload placeholder */}
      <div className="border-2 border-dashed border-blue-200 bg-blue-50/30 rounded-2xl p-10 text-center">
        <Upload className="h-10 w-10 text-blue-300 mx-auto mb-3" />
        <p className="font-medium text-blue-700 mb-1">PDF図面をアップロード</p>
        <p className="text-sm text-blue-400 mb-4">AIが自動で資材を積算します（Phase 4で実装予定）</p>
        <Button variant="outline" disabled className="border-blue-300 text-blue-400">
          アップロード（準備中）
        </Button>
      </div>

      {/* Materials placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <ClipboardList className="h-4 w-4" />
            資材リスト
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-4">
            PDF図面をアップロードするとAIが資材を自動抽出します
          </p>
        </CardContent>
      </Card>

      {/* Estimates placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4" />
            見積書
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-4">
            積算完了後に見積書を自動生成できます
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
