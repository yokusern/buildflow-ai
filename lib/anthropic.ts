import Anthropic from "@anthropic-ai/sdk";

let _client: Anthropic | null = null;

export function getAnthropicClient() {
  if (!_client) {
    _client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return _client;
}

export type MaterialItem = {
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  total: number;
  category: string;
};

export type EstimateResult = {
  materials: MaterialItem[];
  laborCost: number;
  totalAmount: number;
  notes: string;
};

export async function generateEstimate(params: {
  projectName: string;
  workType: string;
  area: number;
  structure: string;
  notes: string;
}): Promise<EstimateResult> {
  const client = getAnthropicClient();

  const prompt = `あなたは日本の建設業界の積算の専門家です。以下の案件情報をもとに、詳細な資材リストと積算結果をJSONで出力してください。

案件情報:
- 案件名: ${params.projectName}
- 工事種別: ${params.workType}
- 施工面積: ${params.area}㎡
- 構造: ${params.structure}
- 備考: ${params.notes || "なし"}

出力形式（必ずこのJSON形式で出力）:
{
  "materials": [
    {
      "category": "カテゴリ名（例：内装材料、電気工事、給排水など）",
      "name": "資材名",
      "quantity": 数量（数値）,
      "unit": "単位（㎡、本、個、式など）",
      "unitPrice": 単価（円、整数）,
      "total": 合計金額（円、整数）
    }
  ],
  "laborCost": 労務費合計（円、整数）,
  "totalAmount": 工事費合計（円、整数）,
  "notes": "積算上の注意事項や前提条件（1-3文）"
}

注意事項:
- 実際の市場価格に基づいた現実的な単価を使用すること
- 面積あたりの標準的な資材量を適用すること
- 最低8項目以上の資材を含めること
- 労務費は材料費の約40-60%を目安にすること
- 必ずJSONのみを出力し、説明文は含めないこと`;

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 2000,
    messages: [{ role: "user", content: prompt }],
  });

  const content = response.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type");

  const jsonMatch = content.text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("JSON not found in response");

  return JSON.parse(jsonMatch[0]) as EstimateResult;
}
