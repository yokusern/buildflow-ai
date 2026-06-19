"use client";
import { useAuth } from "@/hooks/useAuth";
import { getProject, getUserDoc, incrementEstimateCount, updateProject, type Project, type ProjectStatus, type UserPlan } from "@/lib/firestore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EstimateGenerator } from "@/components/EstimateGenerator";
import { ArrowLeft, FileText } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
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
  const router = useRouter();
  const { user } = useAuth();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState<UserPlan>("free");
  const [estimateCount, setEstimateCount] = useState(0);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    getProject(params.id).then((p) => { setProject(p); setLoading(false); });
  }, [params.id]);

  useEffect(() => {
    if (!user) return;
    getUserDoc(user.uid).then((u) => {
      setPlan(u.plan);
      setEstimateCount(u.estimateCount ?? 0);
    });
  }, [user]);

  const handleStatusChange = async (status: ProjectStatus) => {
    if (!project) return;
    setUpdatingStatus(true);
    await updateProject(project.id, { status });
    setProject((p) => p ? { ...p, status } : null);
    setUpdatingStatus(false);
  };

  const handleEstimateUsed = async () => {
    if (!user) return;
    await incrementEstimateCount(user.uid);
    setEstimateCount((c) => c + 1);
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
        <Link href="/dashboard/projects"><Button className="mt-4">案件一覧に戻る</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link href="/dashboard/projects">
          <Button variant="ghost" size="icon"><ArrowLeft className="h-5 w-5" /></Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor[project.status]}`}>
              {statusOptions.find((s) => s.value === project.status)?.label}
            </span>
          </div>
          {project.description && <p className="text-gray-500 text-sm">{project.description}</p>}
          <p className="text-xs text-gray-400 mt-1">作成日: {project.createdAt.toLocaleDateString("ja-JP")}</p>
        </div>
        <select
          value={project.status}
          onChange={(e) => handleStatusChange(e.target.value as ProjectStatus)}
          disabled={updatingStatus}
          className="text-sm border rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {statusOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* AI Estimation */}
      <EstimateGenerator
        projectName={project.name}
        plan={plan}
        estimateCount={estimateCount}
        onUsed={handleEstimateUsed}
        onUpgrade={() => router.push("/dashboard/upgrade")}
      />

      {/* Estimates history placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-4 w-4" />
            見積書履歴
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-4">
            AI積算を実行すると、ここに履歴が保存されます（Phase 4）
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
