import { SupportProject } from '../types';

export interface NewsItem {
  id: string;
  tag: string;
  tagBg: string;
  tagText: string;
  title: string;
  date: string;
  body: string;
  location?: string;
  schedule?: string;
  agenda?: string[];
  hasRsvp?: boolean;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    tag: '重要',
    tagBg: '#F05A4F',
    tagText: '#FFFFFF',
    title: '【10/17 SAT】2026年度 花農同窓会総会 & 大懇親会',
    date: '2026.07.15',
    location: '花巻温泉 ホテル紅葉館 2階 大宴会場',
    schedule: '2026年10月17日（土） 受付 13:00 ／ 総会 13:30〜15:00 ／ 大懇親会 15:30〜17:30',
    agenda: [
      '第1号議案：令和7年度 事業報告および収支決算承認の件',
      '第2号議案：令和8年度 事業計画および収支予算案の件',
      '第3号議案：母校創立120周年記念事業・羅須地人協会保存計画の件',
      '第4号議案：世代間交流の推進および支部連携強化に関する件',
    ],
    body: '2026年度 岩手県立花巻農業高等学校同窓会定時総会および大懇親会を開催いたします。各支部の役員をはじめ、若い世代から大先輩まで幅広い卒業生が一堂に会し、母校の未来と地域農業の発展について語り合う大切な会議と交流の場です。当日は母校生徒による農産物展示販売や同窓生交流コーナーも併設いたします。',
    hasRsvp: true,
  },
  {
    id: 'news-2',
    tag: 'イベント',
    tagBg: '#F2B830',
    tagText: '#FFFFFF',
    title: '【08/22】羅須地人協会「下ノ畑」見学会＆卒業生茶話会を開催します',
    date: '2026.07.02',
    location: '花農資料館・黎明館〜羅須地人協会建物',
    schedule: '2026年8月22日（土） 13:30〜16:00（開場 13:00）',
    agenda: [
      '学芸員・同窓会役員による「羅須地人協会建物」特別解説ツアー',
      '母校実習農場・新校舎の近況見学と現役生紹介',
      '花巻の地元菓子を囲む全世代・卒業生茶話会（同期・ご家族参加歓迎）',
    ],
    body: '宮沢賢治先生の教えを今に伝える羅須地人協会建物と花農資料館・黎明館をめぐる、全世代対象の特別見学会＆茶話会を開催いたします。懐かしい母校の現在を歩いて見学したあと、地元のお茶とお菓子を囲みながら卒業年度を越えて語り合います。ご家族やお一人での参加も大歓迎です。',
    hasRsvp: true,
  },
  {
    id: 'news-3',
    tag: '母校',
    tagBg: '#39A7A7',
    tagText: '#FFFFFF',
    title: '母校だより：創立記念祭「花農祭」が開催されました',
    date: '2026.06.20',
    location: '岩手県立花巻農業高等学校 校舎・実習農場',
    schedule: '2026年6月14日（日） 9:30〜15:00（来場者数 約1,850名）',
    body: '今年の創立記念祭「花農祭」は晴天に恵まれ、地域の皆様や多くの同窓生にご来場いただき盛況のうちに閉幕いたしました。生徒が実習で育てた新鮮野菜・草花・加工品の販売に加え、同窓会協賛ブース「花農フェスタ」では卒業生と現役生の共同開発スイーツが完売するなど、世代を超えた交流が生まれました。',
  },
  {
    id: 'news-4',
    tag: '会報誌',
    tagBg: '#51A126',
    tagText: '#FFFFFF',
    title: '【会報誌】同窓会報「黎明」第78号 デジタル版を公開しました',
    date: '2026.06.01',
    location: '同窓会公式WEB・事務局配布',
    schedule: '2026年6月1日（月）より全会員へ公開中',
    body: '同窓会報「黎明」第78号のデジタル版を公開いたしました。今号では創立120周年記念事業の進捗報告をはじめ、全国で活躍する若手卒業生インタビュー、各支部の総会レポート、母校部活動の全国大会戦績を特集しています。郵送・デジタル配信の切替は「お問い合わせ・各種手続き」ページより承っております。',
  },
];

export interface AlumniEvent {
  id: string;
  code: string;
  dateShort: string;
  weekday: string;
  dateTimeLabel: string;
  title: string;
  subtitle: string;
  cardSubtitle?: string;
  venue: string;
  cardVenue?: string;
  fee: string;
  cardFee?: string;
  target?: string;
  cardTarget?: string;
  image: string;
  ctaLabel: string;
  ctaMainLabel?: string;
  ctaSubLabel?: string;
  description: string;
  capacity: string;
  program: { time: string; label: string }[];
}

export const ALUMNI_EVENTS: AlumniEvent[] = [
  {
    id: 'evt-general-2026',
    code: 'EVENT 01',
    dateShort: '10.17',
    weekday: 'SAT',
    dateTimeLabel: '10.17 SAT 13:30〜',
    title: '2026年度 花農同窓会 定時総会 & 大懇親会',
    subtitle: '全世代の卒業生が一堂に会する年次総会と大懇親会（母校農産物販売あり）',
    cardSubtitle: '全世代の卒業生が集う年次総会＆大懇親会',
    venue: '花巻温泉 ホテル紅葉館 2階 大宴会場',
    cardVenue: '花巻温泉 ホテル紅葉館',
    fee: '総会無料 ／ 大懇親会 6,000円（学生・新卒優待あり）',
    cardFee: '総会無料／懇親会6,000円',
    target: '全卒業生（昭和・平成・令和）・現旧教職員',
    cardTarget: '全世代の卒業生',
    image: '/assets/crops/u30_event_cafe.jpg',
    ctaLabel: '出欠・参加予約する',
    ctaMainLabel: '出欠・参加予約する',
    ctaSubLabel: '（Webから簡単受付）',
    description:
      '令和8年度の事業計画・予算および母校創立120周年記念事業・羅須地人協会保存計画を審議する定時総会と、同期・恩師・先輩後輩と語り合う大懇親会です。当日は母校生徒による農産物展示販売コーナーも併設いたします。',
    capacity: '定員 200名（お一人参加・同期グループ参加歓迎）',
    program: [
      { time: '13:00', label: '受付開始・母校生徒による農産物展示販売' },
      { time: '13:30', label: '令和8年度 定時総会（議事審議・活動報告）' },
      { time: '15:30', label: '大懇親会・校歌斉唱・各支部紹介' },
      { time: '17:30', label: '閉会・中締め' },
    ],
  },
  {
    id: 'evt-2',
    code: 'EVENT 02',
    dateShort: '10.10',
    weekday: 'SAT',
    dateTimeLabel: '10.10 SAT 11:00〜',
    title: '秋の収穫祭「花農マルシェ & 世代交流BBQ」',
    subtitle: '秋の収穫を祝いながら、母校の実習農場で世代を超えて語らうBBQ＆マルシェ',
    cardSubtitle: '秋の収穫を祝いながら、みんなで楽しむBBQ＆マルシェ！',
    venue: '花農実習農場 特設芝生広場',
    cardVenue: '花農実習農場',
    fee: '1,500円（食材・ソフトドリンク込／小学生以下無料）',
    cardFee: '1,500円（小学生以下無料）',
    target: '卒業生・ご家族・ご友人',
    cardTarget: '卒業生・ご家族',
    image: '/assets/crops/u30_event_bbq.jpg',
    ctaLabel: '詳細を見る・予約',
    description:
      '花巻の旬野菜やブランド豚、同窓生農園の朝採れ食材を味わいながら交流する秋の収穫祭です。懐かしい母校の実習農場で、学科や卒業年度の垣根を越えた温かなつながりを育みましょう。',
    capacity: '定員 80名（雨天時は実習棟屋根下で開催）',
    program: [
      { time: '11:00', label: '受付開始・同窓生ミニマルシェ開場' },
      { time: '11:30', label: '開会宣言・秋の収穫祭BBQスタート' },
      { time: '13:00', label: '同窓生農園PRタイム＆母校クイズ大会' },
      { time: '14:30', label: '集合写真・解散（会場清掃協力のお願い）' },
    ],
  },
  {
    id: 'evt-1',
    code: 'EVENT 03',
    dateShort: '08.22',
    weekday: 'SAT',
    dateTimeLabel: '08.22 SAT 13:30〜',
    title: '羅須地人協会「下ノ畑」見学会＆卒業生茶話会',
    subtitle: '賢治先生の学び舎と母校の今を歩き、お茶を囲んで語り合う特別見学会',
    cardSubtitle: '羅須地人協会建物・黎明館の見学と全世代茶話会',
    venue: '花農資料館・黎明館〜羅須地人協会建物',
    cardVenue: '花農 黎明館・羅須地人協会',
    fee: '500円（地元焼き菓子・お茶付）',
    cardFee: '500円（お茶菓子付）',
    target: '全世代の卒業生・ご家族',
    cardTarget: '全世代の卒業生・ご家族',
    image: '/assets/crops/stories_kenji_house.jpg',
    ctaLabel: '参加予約する',
    description:
      '宮沢賢治先生が農民芸術と土の精神を育んだ羅須地人協会建物と花農資料館・黎明館を役員の解説付きで見学します。後半は花巻の地元菓子を囲みながら、懐かしい校舎の思い出や近況を気軽に語り合う茶話会を開催します。',
    capacity: '定員 40名（先着順）',
    program: [
      { time: '13:30', label: '黎明館集合・羅須地人協会建物 特別解説ツアー' },
      { time: '14:20', label: '母校実習農場・展示資料の見学' },
      { time: '15:00', label: '卒業生茶話会（地元スイーツ＆フリートーク）' },
      { time: '16:00', label: '記念撮影・解散' },
    ],
  },
];

export interface CircleGroup {
  id: string;
  title: string;
  members: number;
  summary: string;
  image: string;
  schedule: string;
  nextMeeting: string;
  detail: string;
}

export const ALUMNI_GROUPS: CircleGroup[] = [
  {
    id: 'circle-reunion',
    title: '同期会・学年同窓会サポート',
    members: 64,
    summary: '還暦・古希・卒業周年など同期会幹事の情報交換',
    image: '/assets/crops/u30_event_bbq.jpg',
    schedule: '年2回 幹事連絡会＋事務局による開催告知・会場相談サポート',
    nextMeeting: '次回相談会：9月12日（土） テーマ「同期会の案内方法とLINE告知の活用」',
    detail:
      '学年同窓会・クラス会・部活OB会を企画する幹事さん同士がノウハウを共有し、事務局と連携して告知や会場手配を進められるサポートグループです。卒業年度を問わずどなたでも参加できます。',
  },
  {
    id: 'circle-agri',
    title: '花農アグリ・就農ネットワーク',
    members: 48,
    summary: '農業経営・新規就農・6次産業化の実践知を共有',
    image: '/assets/crops/u30_circle_agri.jpg',
    schedule: '毎月第3水曜 20:00〜 オンライン勉強会＋季節ごとの圃場視察',
    nextMeeting: '次回定例会：8月19日（水） 議題「スマート灌水導入と補助金申請の実務」',
    detail:
      'スマート農業・販路開拓・6次産業化・事業承継など、現場で活かせる実務知識を世代を越えて共有する農業者・関係者のネットワークです。就農準備中の方や異業種からの参画も歓迎しています。',
  },
  {
    id: 'circle-uturn',
    title: '花巻ふるさと＆Uターン交流の会',
    members: 39,
    summary: '花巻での暮らし・移住・地域活動をつなぐ交流会',
    image: '/assets/crops/u30_circle_uturn.jpg',
    schedule: '隔月土曜 交流ミートアップ・地域イベント運営協力',
    nextMeeting: '次回交流会：9月5日（土） テーマ「花巻エリアの住まい・子育て・週末スポット共有」',
    detail:
      '花巻在住の卒業生や、県外から岩手・花巻へ戻ってきた卒業生同士のネットワークです。仕事や生活の情報交換を通じて、安心して地元とつながり続けられるコミュニティづくりを進めています。',
  },
  {
    id: 'circle-food',
    title: '羅須地人・賢治文化＆食の会',
    members: 33,
    summary: '賢治先生の精神継承・地元食材・花農祭コラボ企画',
    image: '/assets/crops/u30_circle_food.jpg',
    schedule: '月1回 企画会議・羅須地人見学会および花農祭コラボ運営',
    nextMeeting: '次回企画会議：8月29日（土） 議題「秋の収穫祭BBQ限定メニュー試作＆出店調整」',
    detail:
      '宮沢賢治先生の教えや花巻の食文化を次世代へ伝える企画部会です。地元農産物を活かしたメニュー開発、花農祭やマルシェのコラボ出店、見学会の運営を楽しんでいます。',
  },
];

export interface InterviewQa {
  question: string;
  answer: string;
}

export interface StoryItem {
  id: string;
  category: '農業・生産' | '起業・キャリア' | 'ライフスタイル' | '母校のいま' | '下ノ畑プロジェクト';
  badge: string;
  badgeColor: string;
  title: string;
  excerpt: string;
  authorLine: string;
  quote?: string;
  hashtags: string[];
  readTime: string;
  publishedAt: string;
  image: string;
  featured?: boolean;
  lead: string;
  qaList: InterviewQa[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-takahashi',
    category: '農業・生産',
    badge: 'SPECIAL INTERVIEW | 卒業生の声',
    badgeColor: '#F36D44',
    title: '花巻の土地で、私らしい農業を。',
    excerpt: '「母校で学んだ土づくりが、私の今を支えています。」',
    authorLine: '2020年卒・高橋 菜々子さん（農業生産法人あおぞら 栽培リーダー）',
    quote: '「母校で学んだ土づくりが、私の今を支えています。」',
    hashtags: ['#若手農家', '#新規就農', '#園芸科学科'],
    readTime: '約3分',
    publishedAt: '2026.07.10',
    image: '/assets/crops/stories_takahashi_large.jpg',
    featured: true,
    lead: '環境制御ハウスで葉野菜と高糖度トマトの栽培を担う高橋菜々子さん。母校・花巻農業高校で培った土壌観察の眼差しと、同窓生ネットワークがもたらした新たな挑戦について伺いました。',
    qaList: [
      {
        question: '現在のお仕事と、農業の現場でやりがいを感じる瞬間を教えてください。',
        answer:
          '花巻市内の農業生産法人あおぞらで、ハウス栽培の品質管理と若手スタッフの指導を担当しています。朝の澄んだ空気の中で葉の張りや土の湿り気を確かめ、狙い通りの甘みと瑞々しさに仕上がった瞬間が何よりの喜びです。',
      },
      {
        question: '花巻農業高校での学びは、現在の仕事にどのように活きていますか？',
        answer:
          '園芸科学科の先生方は、手順だけを教えるのではなく「なぜ生育に差が出るのか」をデータと観察から考えさせてくれました。毎日の小さな変化を見逃さず記録する習慣は、スマート農業の環境データを読み解く基礎になっています。',
      },
      {
        question: '同窓会やU-30コミュニティとの関わり、そして今後の目標をお聞かせください。',
        answer:
          '農業・起業サークルの定例会で、先輩経営者から販路開拓や労務管理の具体的な助言をいただけたことが大きな転機でした。今後は自分の監修した季節野菜セットを花農マルシェから全国へ届け、後輩に「農業は誇りある未来の仕事だ」と伝えていきたいです。',
      },
    ],
  },
  {
    id: 'story-kenji',
    category: '下ノ畑プロジェクト',
    badge: 'PROJECT | 賢治の精神',
    badgeColor: '#3BA35E',
    title: '「下ノ畑ニ居リマス」賢治先生の家を未来へつなぐ同窓生たち',
    excerpt: '羅須地人協会120周年記念。同窓生が守り続ける賢治の学び舎。',
    authorLine: '下ノ畑プロジェクト保存委員会・同窓会文化部会',
    hashtags: ['#下ノ畑ニ居リマス', '#宮沢賢治', '#羅須地人協会'],
    readTime: '約4分',
    publishedAt: '2026.06.28',
    image: '/assets/crops/stories_kenji_house.jpg',
    lead: '母校敷地内に静かに佇む羅須地人協会の建物。宮沢賢治先生が農民芸術と共生の思想を説いたこの場所を次の百年へ受け継ぐため、同窓生と現役生が連携して進める保存・活用プロジェクトを取材しました。',
    qaList: [
      {
        question: '保存プロジェクトでは具体的にどのような活動を行っていますか？',
        answer:
          '木造建具の定期メンテナンスや庭園の植栽管理に加え、貴重な資料のデジタルアーカイブ化を進めています。年2回の整備会議には県内外から延べ60名以上の同窓生が参加しています。',
      },
      {
        question: '現役高校生との連携で印象的だった取り組みはありますか？',
        answer:
          '生徒たちが来訪者へ建物の歴史を案内する「ジュニアガイド育成講座」を共同開催しました。黒板に書かれた「下ノ畑ニ居リマス」の精神を自分の言葉で語る生徒の姿に、多くの先輩が胸を打たれました。',
      },
    ],
  },
  {
    id: 'story-sato',
    category: '起業・キャリア',
    badge: 'CAREER | Uターン起業',
    badgeColor: '#E8A825',
    title: '食と農で起業！Uターン卒業生が語る花巻のポテンシャル',
    excerpt: '2017年卒・佐藤さん。地元食材を活かしたカフェ事業の挑戦。',
    authorLine: '2017年卒・佐藤 健太さん（ローカルキッチン はなまき日和 代表）',
    hashtags: ['#Uターン起業', '#カフェ', '#地産地消'],
    readTime: '約3分',
    publishedAt: '2026.06.15',
    image: '/assets/crops/stories_cafe_owner.jpg',
    lead: '首都圏での飲食実務を経て地元花巻へUターンし、同窓生農園の旬食材を主役にしたカフェを開業した佐藤健太さん。起業のリアルと地域の可能性について伺いました。',
    qaList: [
      {
        question: '花巻での独立開業を決断された背景を教えてください。',
        answer:
          '東京でメニュー開発に携わるほど、生産者の想いが届く距離で料理を作りたい気持ちが強くなりました。花巻には花農時代の同級生が育てる素晴らしい野菜や小麦があり、開業初日から胸を張って提供できる食材に恵まれました。',
      },
      {
        question: 'Uターンや起業を検討している後輩へメッセージをお願いします。',
        answer:
          '一人で悩まず、まずキャリアカフェや同窓会の相談窓口で先輩と対話してみてください。地域には応援してくれる仲間が必ずいます。お店にもぜひ気軽にコーヒーを飲みに来てください。',
      },
    ],
  },
  {
    id: 'story-festa',
    category: '母校のいま',
    badge: 'CAMPUS NEWS | 母校のいま',
    badgeColor: '#2E9FA8',
    title: '現役高校生とつくる「花農フェスタ」同窓会コラボレポート',
    excerpt: '今年の花農祭の様子と同窓会ブースの出店レポート。',
    authorLine: '同窓会広報委員会・生徒会連携プロジェクト',
    hashtags: ['#花農祭', '#母校のいま', '#コラボ企画'],
    readTime: '約2分',
    publishedAt: '2026.06.05',
    image: '/assets/crops/stories_campus_festa.jpg',
    lead: '今年の創立記念祭「花農祭」では、生徒会とU-30同窓生による初の共同企画ブース「花農フェスタ」を出展。企画会議から当日運営までの歩みを振り返ります。',
    qaList: [
      {
        question: '共同企画ブースはどのような反響がありましたか？',
        answer:
          '生徒が栽培した旬の農産物と、卒業生ベーカリーが共同開発した限定焼き菓子セットが開始2時間で完売しました。地域のお客様からも「世代を超えた連携が素晴らしい」と温かいお言葉をいただきました。',
      },
      {
        question: '参加した生徒・卒業生の感想はいかがでしたか？',
        answer:
          '生徒からは「商品企画や接客の工夫をプロの先輩から直接学べた」と好評で、来年度はさらに幅広い学科と連携した企画会議を春からスタートする予定です。',
      },
    ],
  },
];

export interface BranchInfo {
  id: string;
  name: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  iconColor: string;
  members: string;
  leader: string;
  nextMeeting: string;
  activity: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'hq',
    name: '本部（岩手県花巻市）',
    pillBg: '#E7F5EA',
    pillBorder: '#4EA658',
    pillText: '#1F6D36',
    iconColor: '#3A9A4E',
    members: '約8,400名',
    leader: '平賀 健一（第52期）',
    nextMeeting: '第2回常任理事会：2026年9月12日（土）黎明館会議室',
    activity: '定時総会運営・母校応援基金管理・花農資料館（黎明館）保存・U-30企画委員会支援',
  },
  {
    id: 'morioka',
    name: '盛岡支部',
    pillBg: '#FFF0EC',
    pillBorder: '#F28B72',
    pillText: '#B84228',
    iconColor: '#EF6845',
    members: '約2,100名',
    leader: '高橋 誠（第58期）',
    nextMeeting: '盛岡支部総会＆交流会：2026年11月7日（土）盛岡市内',
    activity: '盛岡エリア年次懇親会・県庁および関係団体OB連携・新社会人歓迎会',
  },
  {
    id: 'sendai',
    name: '仙台支部',
    pillBg: '#FFF9E6',
    pillBorder: '#E9BE4B',
    pillText: '#9B6C12',
    iconColor: '#E5A926',
    members: '約1,350名',
    leader: '佐々木 裕子（第64期）',
    nextMeeting: '仙台支部役員会議：2026年9月26日（土）青葉区',
    activity: '宮城・東北圏懇親会・仙台マルシェ共同出展・進学学生キャリア相談',
  },
  {
    id: 'tokyo',
    name: '東京・関東支部',
    pillBg: '#FFF9E6',
    pillBorder: '#E9BE4B',
    pillText: '#9B6C12',
    iconColor: '#E5A926',
    members: '約1,850名',
    leader: '小原 隆志（第61期）',
    nextMeeting: '関東支部総会＆Uターン座談会：2026年11月21日（土）千代田区',
    activity: '首都圏総会開催・若手Uターン就職相談・都内岩手県産品PR連携',
  },
  {
    id: 'kansai',
    name: '関西支部',
    pillBg: '#FFF9E6',
    pillBorder: '#E9BE4B',
    pillText: '#9B6C12',
    iconColor: '#E5A926',
    members: '約420名',
    leader: '藤原 達也（第67期）',
    nextMeeting: '関西支部懇談会：2026年10月31日（土）大阪市内',
    activity: '近畿エリア交流会・関西圏進学在校生サポート・全国大会出場部活動応援',
  },
];

export const INITIAL_SUPPORT_PROJECTS: SupportProject[] = [
  {
    id: 'proj-clubs',
    badge: '部活動支援 | 全国大会出場応援',
    badgeColor: '#EC6341',
    title: '野球部・陸上部・農業クラブ全国大会派遣基金',
    image: '/assets/crops/support_club_triptych.jpg',
    targetAmount: 1000000,
    currentAmount: 720000,
    summary:
      '全国大会・東北大会へ挑む現役部員の遠征費・競技用具整備・日本学校農業クラブ全国大会発表準備費を支援する基金です。',
    ctaLabel: 'このプロジェクトを支援する',
  },
  {
    id: 'proj-smart',
    badge: '教育環境・施設支援',
    badgeColor: '#C99636',
    title: '先端農業実習設備・スマート農業導入支援',
    image: '/assets/crops/support_smart_agri.jpg',
    targetAmount: 1500000,
    currentAmount: 980000,
    summary:
      '農業用ドローン、ハウス環境計測センサー、自動灌水システムなど、次世代の農業教育に必要な先端実習設備の導入を後押しします。',
    ctaLabel: 'このプロジェクトを支援する',
  },
  {
    id: 'proj-kenji',
    badge: '文化・地域活動',
    badgeColor: '#9763B3',
    title: '「賢治の精神を受け継ぐ」伝統芸能・羅須地人顕彰',
    targetAmount: 600000,
    currentAmount: 430000,
    summary:
      '鹿踊り・神楽などの郷土芸能伝承活動や、羅須地人協会の建物保存・資料デジタルアーカイブ化を支える文化支援プロジェクトです。',
    ctaLabel: '詳細を見る',
    isOutlineCta: true,
  },
];

export interface MarcheShop {
  id: string;
  category: '農園・直売所' | '食品・加工' | '飲食・カフェ' | '起業・サービス';
  badge: string;
  badgeColor: string;
  name: string;
  description: string;
  tags: string[];
  perkTags: { label: string; bg: string; text: string }[];
  image: string;
  ctaLabel: string;
  owner: string;
  location: string;
  hours: string;
  perkDetail: string;
  contactNote: string;
}

export const MARCHE_SHOPS: MarcheShop[] = [
  {
    id: 'shop-ihatov',
    category: '農園・直売所',
    badge: '農園・直売所 | 2015年卒',
    badgeColor: '#1E6E43',
    name: 'イーハトーブの風農園（花巻市）',
    description: '「朝採れこだわり野菜と完熟リンゴをお届けします！」',
    tags: ['#花巻の農家', '#お取り寄せ', '#Uターン'],
    perkTags: [
      { label: '同窓生特典あり', bg: '#FCE9E3', text: '#C4532E' },
      { label: 'オンライン直販', bg: '#E3F4E8', text: '#1F6F3D' },
    ],
    image: '/assets/crops/marche_shop_farm.jpg',
    ctaLabel: 'ショップ詳細・WEBサイト',
    owner: '2015年卒・菊池 翔太 ／ 美咲',
    location: '岩手県花巻市大迫町内川目第10地割',
    hours: '9:00〜17:00（火曜定休・オンライン24時間受付）',
    perkDetail: '店頭での卒業年度のお申し出、またはご注文備考欄への卒業年度記入で「旬の野菜1品サービス＆送料10%OFF」',
    contactNote: '直売所見学・法人向け卸取引のご相談も承っております。',
  },
  {
    id: 'shop-muginoho',
    category: '食品・加工',
    badge: '食品加工・ショップ | 2012年卒',
    badgeColor: '#DD6436',
    name: '花農OBのパン＆スイーツ 麦の穂（花巻市）',
    description: '「母校の小麦を使った焼き立てパンとスイーツ」',
    tags: ['#お取り寄せ', '#若手起業家', '#カフェ'],
    perkTags: [{ label: '同窓生特典あり', bg: '#FCE9E3', text: '#C4532E' }],
    image: '/assets/crops/marche_shop_bakery.jpg',
    ctaLabel: '詳細を見る',
    owner: '2012年卒・及川 智也',
    location: '岩手県花巻市上町3-12',
    hours: '8:30〜18:00（月曜・第3火曜定休）',
    perkDetail: 'お会計時に卒業年度とお名前をお伝えいただくと5%OFF＋焼き立てラスクをプレゼント',
    contactNote: '同窓会イベント・地域会合向けのケータリング・ギフト詰合せ対応可。',
  },
  {
    id: 'shop-sato-cafe',
    category: '飲食・カフェ',
    badge: '飲食・カフェ | 2017年卒',
    badgeColor: '#D69422',
    name: 'ローカルキッチン＆カフェ はなまき日和（花巻市）',
    description: '「花農卒業生農園の旬野菜たっぷりランチと自家焙煎珈琲」',
    tags: ['#カフェ', '#若手起業家', '#Uターン'],
    perkTags: [{ label: '同窓生特典あり', bg: '#FCE9E3', text: '#C4532E' }],
    image: '/assets/crops/stories_cafe_owner.jpg',
    ctaLabel: '詳細を見る',
    owner: '2017年卒・佐藤 健太',
    location: '岩手県花巻市吹張町8-4',
    hours: '10:30〜19:00（水曜定休）',
    perkDetail: 'ご注文時に花農卒業生とお伝えいただくとランチドリンク1杯無料（U-30キャリアカフェ提携会場）',
    contactNote: '少人数の同期会・貸切ミーティング（最大24名）のご予約も受付中。',
  },
  {
    id: 'shop-agri-tech',
    category: '起業・サービス',
    badge: '起業・サービス | 2014年卒',
    badgeColor: '#2E7D6E',
    name: 'みちのくアグリ資材＆ドローンサポート（花巻市）',
    description: '「スマート農業導入から農機メンテナンスまで地域農家を伴走支援」',
    tags: ['#農業資材', '#若手起業家', '#花巻の農家'],
    perkTags: [{ label: '初回相談無料', bg: '#E3F4E8', text: '#1F6F3D' }],
    image: '/assets/crops/u30_circle_agri.jpg',
    ctaLabel: '詳細を見る',
    owner: '2014年卒・伊藤 大輔',
    location: '岩手県花巻市二枚橋町大通り2丁目',
    hours: '8:30〜17:30（日曜定休）',
    perkDetail: '同窓生農園限定でドローン散布デモンストレーション無料・資材見積り特別優待',
    contactNote: '補助金活用のご相談や圃場での現地実演もお気軽にお問い合わせください。',
  },
];

export interface AlumniJob {
  id: string;
  tag: string;
  title: string;
  company: string;
  location: string;
  type: string;
  summary: string;
  details: string[];
}

export const ALUMNI_JOBS: AlumniJob[] = [
  {
    id: 'job-1',
    tag: '求人',
    title: '【求人】（株）アグリ花巻：新規スタッフ募集（若手大歓迎）',
    company: '株式会社アグリ花巻（代表取締役：2008年卒）',
    location: '岩手県花巻市石鳥谷町',
    type: '正社員 ／ 短期インターンシップ受入可',
    summary:
      '最新鋭の環境制御ハウスでの野菜生産・スマート農機オペレーター・販売企画スタッフを募集しています。未経験・Uターンの方も先輩卒業生が丁寧に伴走します。',
    details: [
      '給与：月給 205,000円〜280,000円（経験・資格を考慮／賞与年2回）',
      '待遇：社会保険完備・住宅手当・資格取得支援（大型特殊／ドローン）',
      '選考前カジュアル面談・農園見学のみのお申し込みも随時歓迎',
    ],
  },
  {
    id: 'job-2',
    tag: '相談',
    title: '【相談】先輩に聞く農業起業・経営アドバイス（同窓生限定）',
    company: '花農同窓会 キャリアマッチング事務局',
    location: 'オンライン（Zoom）または花巻市内提携カフェ',
    type: '無料個別メンタリング（45分／予約制）',
    summary:
      '新規就農・農園承継・飲食開業・地元企業への転職など、実際に花巻や全国で挑戦しているOB・OGメンターと1対1で対話できる無料相談プログラムです。',
    details: [
      '対象：花巻農業高校の卒業生（全世代）および在学3年生',
      '相談テーマ例：事業計画書の見直し、就農資金・融資制度、Uターン転職の進め方',
      '事務局がご希望の分野に最適な先輩メンターをご紹介いたします',
    ],
  },
];

export const HISTORY_TIMELINE = [
  {
    year: '1907年（明治40年）',
    title: '稗貫郡立農蚕講習所として創設',
    desc: '地域農業の近代化を担う人材育成の拠点として歴史をスタート。',
  },
  {
    year: '1921年（大正10年）',
    title: '宮沢賢治先生、稗貫農学校に着任',
    desc: '約4年4ヶ月にわたり教壇に立ち、土壌学・実習・農民芸術など独創的な教育を実践。',
  },
  {
    year: '1926年（大正15年）',
    title: '羅須地人協会を設立',
    desc: '「下ノ畑ニ居リマス」の言葉とともに、農と芸術と共生を尊ぶ精神を地域へ発信。',
  },
  {
    year: '1969年（昭和44年）',
    title: '羅須地人協会建物を母校敷地内へ移築復元',
    desc: '同窓生と地域の協力により、賢治先生の学び舎を永く保存・公開する体制を確立。',
  },
  {
    year: '2026年（令和8年）',
    title: '花農同窓会 公式デジタルプラットフォーム刷新',
    desc: '行事・同期会交流ひろば・母校支援基金・お仕事マルシェを統合し、全世代を結ぶ新基盤へ。',
  },
];

export const BYLAWS_SECTIONS = [
  {
    article: '第1条（名称および事務局）',
    text: '本会は岩手県立花巻農業高等学校同窓会と称し、事務局を岩手県花巻市葛1-68 岩手県立花巻農業高等学校内（花農資料館・黎明館）に置く。',
  },
  {
    article: '第2条（目的）',
    text: '本会は会員相互の親睦と連携を図り、宮沢賢治先生の建学精神を継承しつつ、母校教育の振興ならびに地域農業・地域社会の発展に寄与することを目的とする。',
  },
  {
    article: '第3条（事業）',
    text: '本会は前条の目的を達成するため、①定時総会・理事会および各支部総会の開催、②会報誌および公式WEBサイトによる広報、③母校生徒の教育環境・部活動への支援、④全世代の同期会・交流行事およびキャリア支援、⑤羅須地人協会建物および資料館の保存顕彰を行う。',
  },
  {
    article: '第4条（会員資格）',
    text: '本会は岩手県立花巻農業高等学校（旧制花巻農学校・稗貫農学校を含む）の卒業生を正会員とし、現旧教職員を特別会員とする。',
  },
  {
    article: '第5条（役員および会議）',
    text: '本会に会長1名、副会長3名、常任理事若干名、監事2名、事務局長1名を置き、任期は2年とする。定時総会は年1回開催し、事業計画・予算・決算および重要事項を議決する。',
  },
  {
    article: '第6条（会計および監査）',
    text: '本会の会計年度は毎年4月1日に始まり翌年3月31日に終わる。収支決算は監事の監査を経て定時総会の承認を得るものとする。',
  },
];

export const OFFICERS_LIST = [
  { role: '会長', name: '平賀 健一', term: '第52期卒', note: '本部代表・全体統括' },
  { role: '副会長', name: '高橋 誠', term: '第58期卒', note: '盛岡支部長・総務担当' },
  { role: '副会長', name: '佐々木 裕子', term: '第64期卒', note: '仙台支部長・広報担当' },
  { role: '副会長', name: '小原 隆志', term: '第61期卒', note: '東京・関東支部長' },
  { role: '常任理事・会計', name: '及川 浩二', term: '第70期卒', note: '母校応援基金運営担当' },
  { role: '監事', name: '阿部 正明', term: '第55期卒', note: '会計および業務監査' },
  { role: '監事', name: '照井 恵美', term: '第66期卒', note: '会計および業務監査' },
  { role: '行事・交流委員長', name: '菊池 翔太', term: '第109期卒', note: '同期会支援・マルシェ統括' },
  { role: '事務局長', name: '伊藤 雅彦', term: '第74期卒', note: '黎明館事務局・広報総務' },
];

export const GENERAL_MEETING_REPORT = {
  title: '令和7年度 定時総会 議事要旨および収支決算報告',
  heldAt: '2025年10月18日（土）13:30〜15:00 ／ 花巻温泉 ホテル紅葉館',
  attendance: '出席者 148名（委任状 312通・規約第5条に基づき総会成立）',
  resolutions: [
    { no: '第1号議案', subject: '令和6年度事業報告および収支決算承認の件', result: '満場一致で承認可決' },
    { no: '第2号議案', subject: '令和7年度事業計画および母校応援基金予算の件', result: '原案通り承認可決' },
    { no: '第3号議案', subject: '公式WEB刷新・行事交流企画委員会新設の件', result: '賛成多数により可決' },
    { no: '第4号議案', subject: '役員改選および各支部連携強化方針の件', result: '原案通り選任・可決' },
  ],
  finance: [
    { label: '会費・協賛・応援寄付収入合計', amount: '5,820,000円' },
    { label: '母校支援・応援基金支出（12団体助成）', amount: '3,240,000円' },
    { label: '会報誌発行・公式WEB・交流事業費', amount: '1,910,000円' },
    { label: '事務局管理・羅須地人保存積立金', amount: '420,000円' },
    { label: '次年度繰越金（監査済）', amount: '250,000円' },
  ],
  auditNote: '監事2名による帳簿および証憑書類の厳正な監査の結果、収支決算は適正かつ正確であることを確認いたしました。',
};
