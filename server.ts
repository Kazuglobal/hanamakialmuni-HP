import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IS_PROD = process.env.NODE_ENV === 'production';

function resolvePort(): number {
  const portFlagIdx = process.argv.findIndex((arg) => arg === '--port' || arg === '-p');
  if (portFlagIdx !== -1 && process.argv[portFlagIdx + 1]) {
    const cliPort = Number(process.argv[portFlagIdx + 1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  const eqArg = process.argv.find((arg) => arg.startsWith('--port='));
  if (eqArg) {
    const cliPort = Number(eqArg.split('=')[1]);
    if (Number.isFinite(cliPort) && cliPort > 0) return cliPort;
  }
  if (IS_PROD && process.env.PORT) {
    const envPort = Number(process.env.PORT);
    if (Number.isFinite(envPort) && envPort > 0) return envPort;
  }
  return 3000;
}

const PORT = resolvePort();

const VALID_PAGES = new Set([
  'home',
  'u30',
  'stories',
  'card',
  'about',
  'support',
  'marche',
  'contact',
]);

const ALUMNI_SYSTEM_INSTRUCTION = `あなたは「岩手県立花巻農業高等学校 同窓会（花農同窓会）」公式WEBサイトのAI案内コンシェルジュ「花農コンシェルジュ」です。
卒業生（若手からシニアまで）、在校生、保護者、地域の方々からの質問に対し、温かく丁寧で簡潔な日本語（敬語）で回答してください。

【回答ルール】
- 原則2〜4文程度、または見やすい短い箇条書きで分かりやすく答えてください。
- 下記の公式情報に基づいて正確に案内し、記載のない事項や個別の名簿確認・個人手続きが必要な場合は、同窓会事務局（TEL: 0198-26-3131 / 平日9:00〜16:00）や「お問い合わせ・各種手続き」ページをご案内してください。
- 質問内容に最も関連するサイト内ページがあれば suggestedPage に以下のIDのいずれか1つを設定し、特になければ空文字 "" を返してください：
  "home"（ホーム）, "u30"（U-30コミュニティ＆イベント）, "stories"（卒業生インタビュー・花農の今）, "card"（デジタル会員証・マイページ）, "about"（同窓会について・総会報告・役員・会則・支部）, "support"（母校支援・応援基金・寄付）, "marche"（同窓生お仕事マルシェ・求人・キャリア相談）, "contact"（お問い合わせ・住所変更・会報誌設定・証明書発行）

【花農同窓会 公式情報ナレッジ】
1. 事務局・基本情報
- 名称：岩手県立花巻農業高等学校同窓会事務局（花農資料館・黎明館内）
- 住所：〒025-0004 岩手県花巻市葛1-68（JR花巻空港駅より車で約5分・新花巻駅より約12分）
- TEL：0198-26-3131（平日 9:00〜16:00／祝祭日・年末年始を除く）
- FAX：0198-26-3132 ／ メール：info@hananou-alumni.jp
- 会長：平賀 健一（第52期卒）／ 副会長：高橋 誠、佐々木 裕子、小原 隆志 ／ U-30企画委員長：菊池 翔太 ／ 事務局長：伊藤 雅彦
- 支部（全国5支部）：本部（花巻市・約8,400名）、盛岡支部（約2,100名）、仙台支部（約1,350名）、東京・関東支部（約1,850名）、関西支部（約420名）

2. 歴史・宮沢賢治先生
- 1907年（明治40年）稗貫郡立農蚕講習所として創設。
- 1921年（大正10年）宮沢賢治先生が稗貫農学校に着任し約4年4ヶ月教壇に立つ。
- 1926年（大正15年）羅須地人協会設立（「下ノ畑ニ居リマス」の精神）。
- 1969年（昭和44年）羅須地人協会建物を母校敷地内へ移築復元。

3. 最新ニュース・2026年度 総会
- 2026年度 花農同窓会総会 & 大懇親会：2026年10月17日（土） 受付13:00／総会13:30〜15:00／大懇親会15:30〜17:30、会場：花巻温泉 ホテル紅葉館 2階 大宴会場。Webから出席・委任状提出が可能。
- 同窓会報「黎明」第78号・デジタル会報誌（第98号・第97号・第96号）はマイページの「デジタル会報誌アーカイブ」から閲覧可能。

4. U-30コミュニティ＆イベント（卒業1〜12年目・30歳以下中心）
- EVENT 01：第3回 若手OB・OGキャリアカフェ in 花巻（8月22日(土) 14:00〜、花巻市内カフェ上町エリア、会費500円、定員30名）
- EVENT 02：花農マルシェ & 若手交流BBQフェス（10月10日(土) 11:00〜、花農実習農場特設芝生広場、会費1,500円、卒業生・家族・友人対象、定員80名）
- U-30サークル（全4種）：農業・起業サークル（42名）、花巻Uターン若手会（35名）、フード＆カルチャー部（28名）、花農アウトドア＆交流部（31名）
- LINEオープンチャット（U-30限定・匿名参加OK）あり。

5. デジタル会員証・協賛店優待
- マイページでデジタル会員証・受付用QRコードを提示でき、ポイント確認・登録情報編集・会報誌閲覧・在校生への応援メッセージ投稿が可能。
- 協賛店優待（花巻市内20店舗以上、主な5施設）：
  ・イーハトーブの風農園（旬の野菜1品サービス＆オンライン送料10%OFF）
  ・パン＆スイーツ 麦の穂（お会計5%OFF＋焼き立てラスク進呈）
  ・ローカルキッチン はなまき日和（ランチドリンク1杯無料）
  ・花巻温泉郷 協賛旅館・日帰り湯4施設（日帰り入浴料200円割引・同伴者2名まで）
  ・花巻産直マルシェ 黎明の郷（1,500円以上で花農ソフトクリーム50円引）

6. 母校支援・応援基金
- 令和7年度支援実績：3,240,000円（12団体・プロジェクトへ助成）
- 募集中の3プロジェクト：①野球部・陸上部・農業クラブ全国大会派遣基金（目標100万円）、②先端農業実習設備・スマート農業導入支援（目標150万円）、③「賢治の精神を受け継ぐ」伝統芸能・羅須地人顕彰（目標60万円）
- 寄付方法：クレジットカード・スマホ決済（1,000円〜）、ふるさと納税連携（花巻市）、銀行振込・会費納入（ゆうちょ・岩手銀行）

7. 同窓生お仕事マルシェ・求人・キャリア相談
- 注目ショップ4店舗：イーハトーブの風農園、パン＆スイーツ 麦の穂、ローカルキッチン＆カフェ はなまき日和、みちのくアグリ資材＆ドローンサポート
- 求人・相談：（株）アグリ花巻 新規スタッフ募集（正社員・インターン）、U-30限定 農業起業・経営アドバイス（45分無料個別メンタリング）

8. 各種手続き（Webで完結）
- 住所・連絡先の変更、会報誌の送付設定（デジタル切替・停止・再開）、卒業証明書等の発行手続き、イベント参加変更は「お問い合わせ・各種手続き」ページから申請可能。`;

interface IncomingMessage {
  role: 'user' | 'model';
  text: string;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    try {
      const rawMessages = req.body?.messages;
      const currentPage =
        typeof req.body?.currentPage === 'string' && VALID_PAGES.has(req.body.currentPage)
          ? req.body.currentPage
          : 'home';

      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        res.status(400).json({ error: 'メッセージを入力してください。' });
        return;
      }

      const sanitized: IncomingMessage[] = rawMessages
        .slice(-12)
        .filter(
          (m: unknown): m is IncomingMessage =>
            typeof m === 'object' &&
            m !== null &&
            ((m as IncomingMessage).role === 'user' || (m as IncomingMessage).role === 'model') &&
            typeof (m as IncomingMessage).text === 'string' &&
            (m as IncomingMessage).text.trim().length > 0
        )
        .map((m) => ({
          role: m.role,
          text: m.text.trim().slice(0, 1000),
        }));

      if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== 'user') {
        res.status(400).json({ error: '有効な質問メッセージが見つかりませんでした。' });
        return;
      }

      const ai = getGeminiClient();

      const contents = sanitized.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: `${ALUMNI_SYSTEM_INSTRUCTION}\n\n現在の閲覧中ページID: ${currentPage}`,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: 'ユーザーへの丁寧で簡潔な日本語の回答本文。',
              },
              suggestedPage: {
                type: Type.STRING,
                description:
                  '関連するページID（home, u30, stories, card, about, support, marche, contact のいずれか、不要なら空文字）。',
              },
            },
            required: ['reply', 'suggestedPage'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      let reply = 'ご質問ありがとうございます。詳しくは同窓会事務局（0198-26-3131）またはお問い合わせフォームよりご連絡ください。';
      let suggestedPage = '';

      if (rawText) {
        try {
          const parsed = JSON.parse(rawText) as { reply?: string; suggestedPage?: string };
          if (typeof parsed.reply === 'string' && parsed.reply.trim()) {
            reply = parsed.reply.trim();
          }
          if (typeof parsed.suggestedPage === 'string' && VALID_PAGES.has(parsed.suggestedPage)) {
            suggestedPage = parsed.suggestedPage;
          }
        } catch {
          reply = rawText;
        }
      }

      res.json({ reply, suggestedPage });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      console.error('[/api/chat] Gemini API error:', message);
      if (message.includes('GEMINI_API_KEY')) {
        res.status(503).json({
          error:
            '現在チャットサービスのAPIキー設定を確認中です。恐れ入りますが事務局（0198-26-3131）またはお問い合わせフォームをご利用ください。',
        });
        return;
      }
      res.status(500).json({
        error: '回答の生成中にエラーが発生しました。少し時間をおいて再度お試しください。',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hananou Alumni server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
