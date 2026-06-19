"use client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Crown, Zap } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const features = [
  "AI積算 無制限",
  "案件管理 無制限",
  "下請け業者登録 無制限",
  "相見積め機能（Phase 5）",
  "PDF図面アップロード（Phase 4）",
  "コンプライアンス監査（Phase 6）",
  "CSVエクスポート",
  "優先サポート",
];

export default function UpgradePage() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const params = useSearchParams();
  const canceled = params.get("canceled");

  const handleCheckout = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, email: user.email }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      alert("エラーが発生しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6 py-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 mb-4">
          <Crown className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Basicプランにアップグレード</h1>
        <p className="text-gray-500">建設積算業務を完全に自動化しましょう</p>
      </div>

      {canceled && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-sm text-yellow-700 text-center">
          支払いがキャンセルされました。いつでも再度お試しください。
        </div>
      )}

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center shadow-xl">
        <div className="text-5xl font-bold mb-1">¥29,800</div>
        <div className="text-blue-200 mb-6">月額（税込）</div>

        <ul className="space-y-3 text-left mb-8">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-3 text-sm">
              <CheckCircle2 className="h-4 w-4 text-blue-300 shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <Button
          className="w-full bg-white text-blue-600 hover:bg-blue-50 h-12 text-base font-bold"
          onClick={handleCheckout}
          disabled={loading}
        >
          {loading ? "リダイレクト中..." : "今すぐ始める（14日間無料）"}
        </Button>
        <p className="text-xs text-blue-300 mt-3">クレジットカード必須・いつでもキャンセル可能</p>
      </div>

      <div className="text-center">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">無料プランを続ける</Button>
        </Link>
      </div>
    </div>
  );
}
