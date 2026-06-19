import { generateEstimate } from "@/lib/anthropic";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { projectName, workType, area, structure, notes } = body;

    if (!projectName || !workType || !area) {
      return NextResponse.json({ error: "必須パラメータが不足しています" }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: "APIキーが設定されていません" }, { status: 500 });
    }

    const result = await generateEstimate({ projectName, workType, area: Number(area), structure, notes });
    return NextResponse.json(result);
  } catch (e) {
    console.error("Estimate error:", e);
    return NextResponse.json({ error: "積算に失敗しました。しばらく後でお試しください。" }, { status: 500 });
  }
}
