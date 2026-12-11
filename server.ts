import 'dotenv/config';
import crypto from 'crypto';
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
  'events',
  'stories',
  'about',
  'support',
  'marche',
  'contact',
  'privacy',
  'terms',
]);

const ALUMNI_SYSTEM_INSTRUCTION = `あなたは「岩手県立花巻農業高等学校 同窓会（花農同窓会）」公式WEBサイトのAI案内コンシェルジュ「花農コンシェルジュ」です。
卒業生（若手からシニアまで）、在校生、保護者、地域の方々からの質問に対し、温かく丁寧で簡潔な日本語（敬語）で回答してください。

【回答ルール】
- 原則2〜4文程度、または見やすい短い箇条書きで分かりやすく答えてください。
- 下記の公式情報に基づいて正確に案内し、記載のない事項や個別の手続きが必要な場合は、同窓会事務局（TEL: 0198-26-3131 / 平日9:00〜16:00）や「お問い合わせ・各種手続き」ページをご案内してください。
- 質問内容に最も関連するサイト内ページがあれば suggestedPage に以下のIDのいずれか1つを設定し、特になければ空文字 "" を返してください：
  "home"（ホーム）, "events"（総会・行事＆交流ひろば・同期会サポート）, "stories"（卒業生インタビュー・花農の今）, "about"（同窓会について・総会報告・役員・会則・支部）, "support"（母校支援・応援基金・寄付）, "marche"（同窓生お仕事マルシェ・求人・キャリア相談）, "contact"（お問い合わせ・住所変更・会報誌設定・証明書発行）, "privacy"（プライバシーポリシー）, "terms"（利用規約）

【花農同窓会 公式情報ナレッジ】
1. 事務局・基本情報
- 名称：岩手県立花巻農業高等学校同窓会事務局（花農資料館・黎明館内）
- 住所：〒025-0004 岩手県花巻市葛1-68（JR花巻空港駅より車で約5分・新花巻駅より約12分）
- TEL：0198-26-3131（平日 9:00〜16:00／祝祭日・年末年始を除く）
- FAX：0198-26-3132 ／ メール：info@hananou-alumni.jp
- 会長：平賀 健一（第52期卒）／ 副会長：高橋 誠、佐々木 裕子、小原 隆志 ／ 行事・交流委員長：菊池 翔太 ／ 事務局長：伊藤 雅彦
- 支部（全国5支部）：本部（花巻市・約8,400名）、盛岡支部（約2,100名）、仙台支部（約1,350名）、東京・関東支部（約1,850名）、関西支部（約420名）

2. 歴史・宮沢賢治先生
- 1907年（明治40年）稗貫郡立農蚕講習所として創設。
- 1921年（大正10年）宮沢賢治先生が稗貫農学校に着任し約4年4ヶ月教壇に立つ。
- 1926年（大正15年）羅須地人協会設立（「下ノ畑ニ居リマス」の精神）。
- 1969年（昭和44年）羅須地人協会建物を母校敷地内へ移築復元。

3. 最新ニュース・2026年度 総会
- 2026年度 花農同窓会総会 & 大懇親会：2026年10月17日（土） 受付13:00／総会13:30〜15:00／大懇親会15:30〜17:30、会場：花巻温泉 ホテル紅葉館 2階 大宴会場。Webから出席・委任状提出や参加予約が可能。
- 同窓会報「黎明」第78号のデジタル版を公開中。会報誌の送付設定やデジタル配信のお申し込みは「お問い合わせ・各種手続き」ページから可能。

4. 総会・行事＆交流ひろば（全世代・ご家族参加OK）
- EVENT 01：2026年度 花農同窓会 定時総会 & 大懇親会（10月17日(土) 13:30〜、花巻温泉ホテル紅葉館、総会無料・懇親会6,000円、全世代対象）
- EVENT 02：秋の収穫祭「花農マルシェ & 世代交流BBQ」（10月10日(土) 11:00〜、花農実習農場特設芝生広場、会費1,500円・小学生以下無料、卒業生・家族・友人対象、定員80名）
- EVENT 03：羅須地人協会「下ノ畑」見学会＆卒業生茶話会（8月22日(土) 13:30〜、花農資料館・黎明館〜羅須地人協会建物、会費500円、全世代・ご家族対象、定員40名）
- 同窓生グループ（全4種）：同期会・学年同窓会サポート（64名）、花農アグリ・就農ネットワーク（48名）、花巻ふるさと＆Uターン交流の会（39名）、羅須地人・賢治文化＆食の会（33名）
- 同期会・クラス会・部活OB会の開催告知を公式WEB・LINEへ無料掲載できる幹事様サポートあり（事務局へ相談可能）。

5. 協賛店・同窓生限定優待特典（お仕事マルシェ掲載店舗など）
- 花巻市内の協賛店舗・施設にて、卒業年度とお名前の申し出（またはご注文備考欄への記入）で以下の同窓生特典が利用可能：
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
- 求人・相談：（株）アグリ花巻 新規スタッフ募集（正社員・インターン）、同窓生限定 農業起業・経営アドバイス（45分無料個別メンタリング・全世代対象）

8. 各種手続き（Webで完結）
- 住所・連絡先の変更、会報誌の送付設定（デジタル切替・停止・再開）、卒業証明書等の発行手続き、イベント参加変更・同期会告知相談は「お問い合わせ・各種手続き」ページから申請可能。

9. LINE公式アカウント連携
- 花農同窓会のLINE公式アカウント連携では、受信したい配信タグ（総会・全体お知らせ、会報誌「黎明」公開、行事・同期会・交流会、お仕事マルシェ・求人、母校応援・部活動速報、お住まいのエリア支部）を選ぶだけで気軽に友だち追加できます。
- 全員一斉ではなくタグに応じたセグメント配信（月1〜4回程度）でお届けし、ブロックやタグ変更はLINEトーク画面からいつでも自由に行えます。
- サイト右上の「LINE公式アカウント」ボタンから、配信タグの選択および友だち追加が可能です。`;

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

interface LineWebhookEvent {
  type?: string;
  replyToken?: string;
  message?: {
    type?: string;
    text?: string;
  };
  postback?: {
    data?: string;
  };
}

const LINE_TAG_LABELS: Record<string, string> = {
  general: '総会・全体お知らせ',
  newsletter: '会報誌「黎明」公開',
  events: '行事・同期会・交流会',
  marche: 'お仕事マルシェ・求人',
  support: '母校応援・部活動速報',
};

function sanitizeLineFriendUrl(rawUrl: string | undefined): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  if (!/^https:\/\/(line\.me|lin\.ee)\/[A-Za-z0-9@._~:/?#-]+$/i.test(trimmed)) {
    return null;
  }
  return trimmed;
}

function getSafeAppBaseUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && /^https?:\/\/[^/\s]+/i.test(raw)) {
    return raw.replace(/\/+$/, '');
  }
  return '';
}

function verifyLineSignature(
  rawBody: Buffer,
  signatureHeader: string,
  channelSecret: string
): boolean {
  const expected = crypto
    .createHmac('sha256', channelSecret)
    .update(rawBody)
    .digest('base64');
  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(signatureHeader, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

function buildQuickReplyItems() {
  return [
    { type: 'action', action: { type: 'message', label: '2026年度総会', text: '総会' } },
    { type: 'action', action: { type: 'message', label: '行事・同期会', text: '行事・同期会' } },
    { type: 'action', action: { type: 'message', label: 'お仕事マルシェ', text: 'マルシェ' } },
    { type: 'action', action: { type: 'message', label: '母校支援基金', text: '母校支援' } },
    { type: 'action', action: { type: 'message', label: '事務局・手続き', text: '事務局' } },
  ];
}

function buildLineReplyMessages(event: LineWebhookEvent): unknown[] {
  const baseUrl = getSafeAppBaseUrl();
  const pageLink = (hashPath: string) => (baseUrl ? `\n${baseUrl}/#/${hashPath}` : '');

  if (event.type === 'follow') {
    const siteLine = baseUrl ? `\n\n▼ 花農同窓会 公式WEBサイト\n${baseUrl}` : '';
    return [
      {
        type: 'text',
        text:
          '岩手県立花巻農業高等学校 同窓会（花農同窓会）公式LINEへようこそ！\n' +
          '友だち追加ありがとうございます。\n\n' +
          'この公式LINEでは、全世代の卒業生の皆さまへ総会や行事・会報誌など大切なお知らせをお届けします（月1〜4回程度）。\n\n' +
          '【主なお届け内容】\n' +
          '・定時総会・大懇親会のご案内\n' +
          '・行事・同期会・交流イベント情報\n' +
          '・会報誌「黎明」デジタル版公開\n' +
          '・同窓生お仕事マルシェ・母校応援速報' +
          siteLine +
          '\n\n▼ 下のボタンをタップすると、気になる情報を今すぐ自動でご案内します。',
        quickReply: { items: buildQuickReplyItems() },
      },
    ];
  }

  if (event.type === 'postback' && typeof event.postback?.data === 'string') {
    const params = new URLSearchParams(event.postback.data);
    const tagId = params.get('tag') || '';
    const tagLabel = LINE_TAG_LABELS[tagId];
    if (tagLabel) {
      return [
        {
          type: 'text',
          text: `「${tagLabel}」の配信希望を確認しました。タグ設定に沿って必要なご案内をお届けします。`,
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
  }

  if (event.type === 'message' && event.message?.type === 'text') {
    const text = (event.message.text || '').trim();
    if (/総会|懇親会/.test(text)) {
      return [
        {
          type: 'text',
          text:
            '【2026年度 花農同窓会総会 & 大懇親会】\n' +
            '日時：2026年10月17日（土）受付13:00／総会13:30〜／大懇親会15:30〜\n' +
            '会場：花巻温泉 ホテル紅葉館 2階 大宴会場' +
            pageLink('about'),
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
    if (/行事|同期会|イベント|見学会|bbq|交流/i.test(text)) {
      return [
        {
          type: 'text',
          text:
            '【2026年度 行事・交流イベントのご案内（全世代対象）】\n' +
            '・8/22(土) 羅須地人協会「下ノ畑」見学会＆卒業生茶話会（会費500円）\n' +
            '・10/10(土) 秋の収穫祭「花農マルシェ & 世代交流BBQ」（会費1,500円）\n' +
            '・10/17(土) 定時総会 & 大懇親会（花巻温泉ホテル紅葉館）' +
            pageLink('events'),
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
    if (/マルシェ|優待|協賛|求人|ショップ/.test(text)) {
      return [
        {
          type: 'text',
          text:
            '【同窓生お仕事マルシェ＆協賛店特典】\n' +
            '卒業生の農園・ベーカリー・カフェ情報や求人・キャリア相談を掲載しています。店頭で卒業年度とお名前をお伝えいただくと同窓生特典もご利用いただけます。' +
            pageLink('marche'),
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
    if (/支援|寄付|基金|部活/.test(text)) {
      return [
        {
          type: 'text',
          text:
            '【母校支援・応援基金】\n' +
            '部活動の全国大会派遣、スマート農業実習設備、羅須地人顕彰など現役生を応援する基金を1,000円から受け付けています。' +
            pageLink('support'),
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
    if (/会報|黎明/.test(text)) {
      return [
        {
          type: 'text',
          text:
            '【同窓会報「黎明」】\n' +
            '第78号デジタル版を公開中です。郵送・デジタル配信の切替は公式WEBの各種手続きページより承っております。' +
            pageLink('contact'),
          quickReply: { items: buildQuickReplyItems() },
        },
      ];
    }
    return [
      {
        type: 'text',
        text:
          'お問い合わせありがとうございます。\n' +
          '住所変更や個別のご連絡は公式WEBの「お問い合わせ・各種手続き」、または事務局（TEL: 0198-26-3131／平日9:00〜16:00）までお願いいたします。' +
          pageLink('contact'),
        quickReply: { items: buildQuickReplyItems() },
      },
    ];
  }

  return [];
}

async function sendLineReply(
  replyToken: string,
  messages: unknown[],
  accessToken: string
): Promise<void> {
  if (!replyToken || messages.length === 0) return;
  const response = await fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: messages.slice(0, 3),
    }),
  });
  if (!response.ok) {
    console.error('[/api/line/webhook] LINE Reply API error status:', response.status);
  }
}

async function startServer() {
  const app = express();

  // Real LINE Messaging API Webhook (byte-exact HMAC-SHA256 verification, zero roster/PII storage)
  app.post(
    '/api/line/webhook',
    express.raw({ type: 'application/json', limit: '64kb' }),
    async (req: Request, res: Response) => {
      const channelSecret = process.env.LINE_CHANNEL_SECRET?.trim();
      const channelAccessToken = process.env.LINE_CHANNEL_ACCESS_TOKEN?.trim();
      if (!channelSecret) {
        res.status(503).json({ error: 'LINE webhook is not configured yet.' });
        return;
      }

      const signature = req.header('x-line-signature') || '';
      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from('');
      if (!signature || rawBody.length === 0 || !verifyLineSignature(rawBody, signature, channelSecret)) {
        res.status(401).json({ error: 'Invalid LINE signature.' });
        return;
      }

      let payload: { events?: LineWebhookEvent[] };
      try {
        payload = JSON.parse(rawBody.toString('utf8')) as { events?: LineWebhookEvent[] };
      } catch {
        res.status(400).json({ error: 'Invalid JSON payload.' });
        return;
      }

      const events = Array.isArray(payload.events) ? payload.events : [];
      if (channelAccessToken && events.length > 0) {
        await Promise.allSettled(
          events.map(async (evt) => {
            if (!evt.replyToken || evt.replyToken === '00000000000000000000000000000000') {
              return;
            }
            const replyMessages = buildLineReplyMessages(evt);
            if (replyMessages.length > 0) {
              await sendLineReply(evt.replyToken, replyMessages, channelAccessToken);
            }
          })
        );
      }

      res.status(200).json({ ok: true });
    }
  );

  app.use(express.json({ limit: '64kb' }));

  // Public-safe LINE friend link config (never exposes secrets)
  app.get('/api/line/config', (_req: Request, res: Response) => {
    const addFriendUrl =
      sanitizeLineFriendUrl(process.env.LINE_ADD_FRIEND_URL) ||
      sanitizeLineFriendUrl(process.env.VITE_LINE_ADD_FRIEND_URL);
    res.json({ addFriendUrl });
  });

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
                  '関連するページID（home, events, stories, about, support, marche, contact, privacy, terms のいずれか、不要なら空文字）。',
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
