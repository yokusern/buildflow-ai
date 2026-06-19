"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertCircle,
  ArrowRight,
  ClipboardList,
  Loader2,
  Sparkles,
} from "lucide-react";
import type { EstimateResult } from "@/lib/anthropic";
import type { UserPlan } from "@/lib/firestore";

const WORK_TYPES = [
  "内装工事", "外装工事", "電気設備工事", "給排水工事",
  "空調設備工事", "解体工事", "リフォーム工事", "新築工事",
];
const STRUCTURES = ["木造", "RC造（鉄筋コンクリート）", "S造（鉄骨）", "軽量鉄骨造"];

const categoryColors: Record<string, string> = {
  "内装材料": "bg-blue-50",
  "電気工事": "bg-yellow-50",
  "給排水": "bg-cyan-50",
  "外装材料": "bg-orange-50",
  "設備機器": "bg-purple-50",
};

type Props = {
  projectName: string;
  plan: UserPlan;
  estimateCount: number;
  onUsed: () => void;
  onUpgrade: () => void;
};

export function EstimateGenerator({ projectName, plan, estimateCount, onUsed, onUpgrade }: Props) {
  const [form, setForm] = useState({
    workType: "",
    area: "",
    structure: "木造",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [error, setError] = useState("");

  const FREE_LIMIT = 3;
  const isLimitReached = plan === "free" && estimateCount >= FREE_LIMIT;

  const handleGenerate = async () => {
    if (!form.workType || !form.area) {
      setError("工事種別と施工面積は必須です");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName,
          workType: form.workType,
          area: Number(form.area),
          structure: form.structure,
          notes: form.notes,
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "積算に失敗しました");
      }
      const data: EstimateResult = await res.json();
      setResult(data);
      onUsed();
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  if (isLimitReached && !result) {
    return (
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="pt-6 text-center">
          <AlertCircle className="h-10 w-10 text-orange-400 mx-auto mb-3" />
          <h3 className="font-bold text-orange-800 mb-1">無料プランの上限に達しました</h3>
          <p className="text-sm text-orange-600 mb-4">
            無料プランでは月{FREE_LIMIT}回まで利用可能です（現在{estimateCount}回使用）
          </p>
          <Button onClick={onUpgrade} className="bg-orange-500 hover:bg-orange-600">
            Basicプランにアップグレード
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {!result ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-blue-600" />
              AI積算を実行
              {plan === "free" && (
                <span className="text-xs font-normal text-gray-400 ml-auto">
                  残り{FREE_LIMIT - estimateCount}回（無料プラン）
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>工事種別 *</Label>
                <select
                  value={form.workType}
                  onChange={(e) => setForm((f) => ({ ...f, workType: e.target.value }))}
                  className="mt-1 flex h-9 w-full rounded-lg border border-gray-300 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">選択してください</option>
                  {WORK_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <Label>施工面積（㎡）*</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.area}
                  onChange={(e) => setForm((f) => ({ ...f, area: e.target.value }))}
                  placeholder="例: 50"
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label>構造</Label>
              <select
                value={form.structure}
                onChange={(e) => setForm((f) => ({ ...f, structure: e.target.value }))}
                className="mt-1 flex h-9 w-full rounded-lg border border-gray-300 bg-white px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {STRUCTURES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <Label>備考・特記事項</Label>
              <Input
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                placeholder="例：築30年リフォーム、床・壁・天井の全面改修"
                className="mt-1"
              />
            </div>
            {error && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <AlertCircle className="h-4 w-4" />{error}
              </p>
            )}
            <Button
              className="w-full"
              onClick={handleGenerate}
              disabled={loading || !form.workType || !form.area}
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" />AIが積算中...（30秒ほどかかります）</>
              ) : (
                <><Sparkles className="h-4 w-4 mr-2" />AI積算を実行</>
              )}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <p className="text-xs text-blue-600 mb-1">材料費合計</p>
                <p className="text-xl font-bold text-blue-800">
                  ¥{(result.totalAmount - result.laborCost).toLocaleString()}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-green-200">
              <CardContent className="pt-4">
                <p className="text-xs text-green-600 mb-1">労務費</p>
                <p className="text-xl font-bold text-green-800">
                  ¥{result.laborCost.toLocaleString()}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-orange-50 border-orange-200">
              <CardContent className="pt-4">
                <p className="text-xs text-orange-600 mb-1">工事費合計</p>
                <p className="text-xl font-bold text-orange-800">
                  ¥{result.totalAmount.toLocaleString()}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Materials table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <ClipboardList className="h-4 w-4" />
                資材リスト（{result.materials.length}品目）
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-gray-50">
                      <th className="text-left py-3 px-4 font-medium text-gray-500 w-28">カテゴリ</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">資材名</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-500">数量</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-500">単位</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-500">単価</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-500">合計</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.materials.map((m, i) => (
                      <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
                        <td className="py-2.5 px-4">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[m.category] ?? "bg-gray-100"}`}>
                            {m.category}
                          </span>
                        </td>
                        <td className="py-2.5 px-4">{m.name}</td>
                        <td className="py-2.5 px-4 text-right">{m.quantity.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right text-gray-400">{m.unit}</td>
                        <td className="py-2.5 px-4 text-right">¥{m.unitPrice.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right font-medium">¥{m.total.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {result.notes && (
            <Card className="bg-yellow-50 border-yellow-200">
              <CardContent className="pt-4">
                <p className="text-xs font-medium text-yellow-700 mb-1">積算上の注意事項</p>
                <p className="text-sm text-yellow-800">{result.notes}</p>
              </CardContent>
            </Card>
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setResult(null)} className="flex-1">
              再積算
            </Button>
            <Button onClick={() => window.print()} className="flex-1">
              印刷・保存
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
