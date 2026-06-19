"use client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  CheckCircle2,
  ChevronRight,
  Mail,
  ShieldCheck,
  TrendingUp,
  Upload,
  Zap,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Upload,
    title: "AI自動積算",
    desc: "PDF図面をアップロードするだけ。AIが資材名・数量・単位を自動抽出し、積算リストを即座に生成します。",
  },
  {
    icon: TrendingUp,
    title: "市場価格リアルタイム照合",
    desc: "資材の現在相場と自動比較。実行予算を精度高く算出し、利益率の確保をサポートします。",
  },
  {
    icon: Mail,
    title: "相見積め自動化",
    desc: "登録した下請け業者へAIが自動でメール送信。回収した回答を比較表にまとめます。",
  },
  {
    icon: ShieldCheck,
    title: "コンプライアンス監査",
    desc: "2026年最新の労働法・インボイス制度に準拠しているかを自動チェック。監査レポートも即出力。",
  },
];

const plans = [
  {
    name: "Free",
    price: "¥0",
    period: "",
    desc: "まずは試してみたい方に",
    features: ["月3案件まで", "PDF積算（基本）", "見積書生成", "メールサポート"],
    cta: "無料で始める",
    highlight: false,
  },
  {
    name: "Basic",
    price: "¥29,800",
    period: "/月",
    desc: "本格的に業務改善したい方に",
    features: ["月20案件", "AI積算（高精度）", "相見積め機能", "メール50通/月", "コンプライアンス監査"],
    cta: "14日間無料で試す",
    highlight: true,
  },
  {
    name: "Premium",
    price: "¥98,000",
    period: "/月",
    desc: "積算部門を持つ中堅企業向け",
    features: ["案件数無制限", "AI積算（全工種）", "相見積め無制限", "メール無制限", "専任サポート"],
    cta: "問い合わせる",
    highlight: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-lg">BuildFlow AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-500">
            <a href="#features" className="hover:text-gray-900 transition-colors">機能</a>
            <a href="#pricing" className="hover:text-gray-900 transition-colors">料金</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">ログイン</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">無料で始める</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Badge className="mb-6 text-blue-600 border-blue-200 bg-blue-50">
            <Zap className="h-3 w-3 mr-1" />
            建設業2024年問題に対応
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-gray-900">
            建設見積を、
            <br />
            <span className="text-blue-600">AIが自動化する</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            PDF図面をアップロードするだけ。資材の積算・市場価格照合・下請け業者への相見積依頼まで、
            BuildFlow AIが数分で完結させます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="text-base px-8">
                14日間無料で試す
                <ChevronRight className="h-5 w-5 ml-1" />
              </Button>
            </Link>
            <a href="#features">
              <Button size="lg" variant="outline" className="text-base px-8">
                機能を見る
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-400">クレジットカード不要・すぐ使える</p>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-center text-2xl font-bold mb-10 text-gray-800">こんな課題、ありませんか？</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "積算に3日かかる", desc: "図面の読み取り・資材リスト作成・単価照合を全て手作業でこなしている" },
              { title: "相見積めが大変", desc: "複数の下請け業者に個別メールを送り、バラバラに来る回答をExcelで管理している" },
              { title: "法改正に追いつけない", desc: "2024年問題・インボイス制度など、法規制変更のたびに確認作業が発生する" },
            ].map((p) => (
              <div key={p.title} className="bg-white rounded-xl p-6 border shadow-sm">
                <div className="text-2xl mb-3">😓</div>
                <h3 className="font-semibold mb-2 text-gray-800">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">BuildFlow AIの主要機能</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">見積業務のボトルネックを4つの機能で根本から解決します</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex gap-5 p-6 rounded-2xl border hover:shadow-md transition-shadow">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: "90%", label: "積算時間の削減" },
              { value: "3分", label: "見積書生成時間" },
              { value: "¥0", label: "初期費用" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl md:text-5xl font-bold mb-2">{s.value}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">シンプルな料金プラン</h2>
            <p className="text-gray-500 text-lg">全プラン14日間無料トライアル付き</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 flex flex-col ${
                  p.highlight
                    ? "bg-blue-600 text-white shadow-xl shadow-blue-200 -mt-4"
                    : "bg-white border shadow-sm"
                }`}
              >
                <div className="mb-6">
                  <div className={`text-sm font-medium mb-1 ${p.highlight ? "text-blue-200" : "text-gray-500"}`}>{p.name}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{p.price}</span>
                    <span className={`text-sm ${p.highlight ? "text-blue-200" : "text-gray-500"}`}>{p.period}</span>
                  </div>
                  <div className={`text-sm mt-2 ${p.highlight ? "text-blue-100" : "text-gray-500"}`}>{p.desc}</div>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className={`h-4 w-4 shrink-0 ${p.highlight ? "text-blue-200" : "text-blue-600"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <Button
                    className={`w-full ${p.highlight ? "bg-white text-blue-600 hover:bg-blue-50" : ""}`}
                    variant={p.highlight ? "secondary" : "outline"}
                  >
                    {p.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">今すぐ、積算業務を変えよう</h2>
          <p className="text-gray-500 text-lg mb-8">14日間無料トライアル。クレジットカード不要。</p>
          <Link href="/dashboard">
            <Button size="lg" className="text-base px-10">
              無料で始める
              <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <span className="font-semibold">BuildFlow AI</span>
          </div>
          <div className="text-sm text-gray-400">© 2026 BuildFlow AI. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
