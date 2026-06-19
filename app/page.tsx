"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Upload,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const features = [
  {
    icon: Sparkles,
    title: "AI自動積算",
    desc: "工事種別・施工面積を入力するだけ。Claudeが数十品目の資材リストと単価を即座に算出。熟練積算士3日分の作業を3分に。",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: TrendingUp,
    title: "市場価格リアルタイム照合",
    desc: "過去の積算データと現在相場を照合。「なんとなくの勘」による赤字工事を防ぎ、適正利益率を確保します。",
    color: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    icon: Mail,
    title: "相見積め自動化",
    desc: "登録した下請け業者へAIが自動でメール送信。回答を一元管理して比較表を自動作成。電話FAXでのやりとりが消える。",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: ShieldCheck,
    title: "コンプライアンス自動監査",
    desc: "2024年問題（残業規制）・インボイス制度・建設業法改正に準拠しているか自動チェック。法的リスクを事前に排除。",
    color: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

const steps = [
  { num: "01", title: "案件を作成する", desc: "案件名と工事の概要を入力。30秒で完了。", icon: Building2 },
  { num: "02", title: "工事情報を入力", desc: "工事種別と施工面積を選ぶだけ。難しい入力は一切なし。", icon: Upload },
  { num: "03", title: "AIが積算結果を出力", desc: "30秒で資材リスト・単価・工事費合計が完成。すぐに使える。", icon: Sparkles },
];

const faqs = [
  {
    q: "専門知識がなくても使えますか？",
    a: "はい。「工事種別」と「施工面積」を選ぶだけでAIが積算します。専門用語の入力は不要です。出てきた資材リストを確認・調整してご利用ください。",
  },
  {
    q: "積算精度はどれくらいですか？",
    a: "標準工事において材料費は市場価格の±15%以内を目標としています。ただしAIの出力はあくまで参考値です。最終的な数量は現地確認・図面確認のうえ修正してください。",
  },
  {
    q: "無料プランでどこまで使えますか？",
    a: "AI積算を3回まで無料で使えます。案件管理・業者登録は件数制限なしで利用可能です。",
  },
  {
    q: "支払い方法は？",
    a: "クレジットカード（Visa / Mastercard / American Express / JCB）に対応しています。月額課金で、いつでもキャンセル可能です。",
  },
  {
    q: "PDF図面での自動積算はできますか？",
    a: "現在はテキスト入力ベースの積算を提供しています。PDF図面からの自動読み取りは開発中で、近日実装予定です（Basicプランで優先提供）。",
  },
  {
    q: "データのセキュリティは？",
    a: "Googleのインフラ（Firebase）を利用しており、データはSSL暗号化のうえ保存されます。他のユーザーがあなたのデータを閲覧することはできません。",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b last:border-0">
      <button
        className="flex items-center justify-between w-full py-4 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-sm">{q}</span>
        <ChevronDown className={`h-4 w-4 text-gray-400 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-4 text-sm text-gray-500 leading-relaxed">{a}</p>}
    </div>
  );
}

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
            <a href="#faq" className="hover:text-gray-900 transition-colors">よくある質問</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">ログイン</Button>
            </Link>
            <Link href="/dashboard">
              <Button size="sm">無料で試す</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Badge className="mb-5 text-blue-700 border-blue-200 bg-blue-100 font-medium">
            <Zap className="h-3 w-3 mr-1.5" />
            2024年問題・インボイス制度に完全対応
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5 leading-tight text-gray-900">
            積算3日分を、<br />
            <span className="text-blue-600">AIが3分で終わらせる</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-2xl mx-auto leading-relaxed">
            建設会社の積算担当者が3日かける見積作業を、AIが瞬時に完了。
            資材リスト・市場価格・コンプライアンスまで一括自動化。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Link href="/dashboard">
              <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-blue-200">
                無料でAI積算を試す
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-500" />クレカ不要</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-500" />3回まで無料</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-green-500" />30秒で完了</span>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-center text-2xl font-bold mb-10 text-gray-900">BuildFlow AI の導入前後</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
              <div className="text-2xl mb-3">😰 導入前</div>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "図面を見て手作業で資材リストを作成（3日〜）",
                  "単価表・発注帳・エクセルを行き来",
                  "下請け業者に電話・FAXで相見積依頼",
                  "回答がバラバラに届いて集計が大変",
                  "法改正のたびに確認作業が発生",
                  "積算ミスで赤字になることも...",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="text-red-400 shrink-0 mt-0.5">✕</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
              <div className="text-2xl mb-3">🚀 導入後</div>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  "工事種別と面積を入力するだけ（30秒）",
                  "資材リストと市場単価をAIが自動算出",
                  "業者への相見積依頼をAIが自動送信",
                  "回答を一元管理・比較表を自動生成",
                  "法令コンプライアンスを自動チェック",
                  "利益率を確保した見積書がすぐ完成",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="text-green-500 shrink-0 mt-0.5">✓</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats banner */}
      <section className="py-12 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { value: "90%", label: "積算時間を削減" },
              { value: "3分", label: "で見積書完成" },
              { value: "¥0", label: "初期費用・導入費" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl md:text-5xl font-bold mb-1">{s.value}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3 text-gray-900">たった3ステップ</h2>
            <p className="text-gray-500">専門知識は不要。誰でもすぐに使えます</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 text-white font-bold text-lg mb-4">
                  {s.num}
                </div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3 text-gray-900">全機能一覧</h2>
            <p className="text-gray-500">積算業務のすべてをカバー</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex gap-5 p-6 rounded-2xl border bg-white hover:shadow-md transition-shadow">
                <div className={`shrink-0 w-12 h-12 rounded-xl ${f.color} flex items-center justify-center`}>
                  <f.icon className={`h-6 w-6 ${f.iconColor}`} />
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

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-12 text-gray-900">ご利用の声</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "積算に3日かかっていた作業が半日になりました。残業が激減して現場スタッフも喜んでいます。",
                name: "田中 工務店 代表",
                role: "内装リフォーム業・従業員12名",
              },
              {
                quote: "相見積めの手間が劇的に減り、交渉に集中できるようになった。下請けさんとの関係も改善しています。",
                name: "山田 電設 工事部長",
                role: "電気設備工事業・従業員28名",
              },
            ].map((t) => (
              <div key={t.name} className="bg-slate-50 rounded-2xl p-8 border">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-400">★</span>)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">「{t.quote}」</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-3 text-gray-900">料金プラン</h2>
            <p className="text-gray-500">まずは無料で試してください</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-2xl p-8 border shadow-sm">
              <div className="text-sm text-gray-400 mb-1">Free</div>
              <div className="text-4xl font-bold mb-1">¥0</div>
              <div className="text-sm text-gray-400 mb-6">いつまでも無料</div>
              <ul className="space-y-3 mb-8">
                {["AI積算 3回/月", "案件管理（件数無制限）", "業者登録（件数無制限）", "メールサポート"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-gray-400 shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full">無料で始める</Button>
              </Link>
            </div>
            {/* Basic */}
            <div className="bg-blue-600 rounded-2xl p-8 text-white shadow-xl shadow-blue-200 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full">人気No.1</span>
              </div>
              <div className="text-sm text-blue-200 mb-1">Basic</div>
              <div className="text-4xl font-bold mb-1">¥29,800</div>
              <div className="text-sm text-blue-200 mb-6">/月（税込）</div>
              <ul className="space-y-3 mb-8">
                {[
                  "AI積算 無制限",
                  "案件管理 無制限",
                  "業者登録 無制限",
                  "相見積め自動送信",
                  "コンプライアンス監査",
                  "PDF図面対応（近日）",
                  "優先サポート",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-blue-300 shrink-0" />{f}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard/upgrade">
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold">
                  14日間無料で試す
                </Button>
              </Link>
              <p className="text-xs text-blue-300 mt-2 text-center">いつでもキャンセル可能</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-10 text-gray-900">よくある質問</h2>
          <div className="divide-y border rounded-2xl px-6 bg-white shadow-sm">
            {faqs.map((f) => <FAQItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-b from-blue-600 to-blue-700 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <Clock className="h-10 w-10 mx-auto mb-4 text-blue-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">今日から積算が変わる</h2>
          <p className="text-blue-200 text-lg mb-8">
            3回まで無料。クレジットカード不要。<br />今すぐ試して、その速さを体感してください。
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-base px-10 h-12 font-bold shadow-lg">
              無料でAI積算を試す
              <ChevronRight className="h-5 w-5 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            <span className="font-semibold">BuildFlow AI</span>
          </div>
          <div className="text-sm text-gray-400">© 2026 BuildFlow AI. All rights reserved.</div>
          <div className="flex gap-4 text-sm text-gray-400">
            <a href="https://x.com/Yoko_ai_dev" target="_blank" rel="noopener noreferrer" className="hover:text-gray-700">X (Twitter)</a>
            <a href="#" className="hover:text-gray-700">プライバシーポリシー</a>
            <a href="mailto:rokuharatandai810@gmail.com" className="hover:text-gray-700">お問い合わせ</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
