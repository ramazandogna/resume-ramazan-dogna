// Japanese CV content, following 履歴書_ドガンラマザン_20261203.pdf and
// 職務経歴書_ドガンラマザン_20261203.pdf. This page is public, so the street
// address and postcode are left out and the 志望動機 is the company-neutral
// version (the PDF one is addressed to a single company).

export const asOf = '2026年12月3日現在';

export const rirekisho = {
  furigana: 'ドガン ラマザン',
  name: 'DOGAN RAMAZAN',
  birth: '1999年12月17日生（満26歳）',
  gender: '男',
  nationality: 'トルコ',
  visa: '留学',
  addressFurigana: 'トウキョウト ニシトウキョウシ',
  address: '東京都西東京市',
  mobile: '090-5477-3317',
  email: 'doganrmzn40@gmail.com',
  education: [
    { y: '2019', m: '9', text: 'Bilecik Şeyh Edebali University（トルコ） 入学' },
    { y: '', m: '', text: 'コンピュータサイエンス学科' },
    { y: '2024', m: '6', text: '同大学 コンピュータサイエンス学科 卒業' },
    { y: '2026', m: '3', text: 'ISI ランゲージスクール 高田馬場校 入学' },
    { y: '2028', m: '3', text: 'ISI ランゲージスクール 高田馬場校 卒業見込み' }
  ],
  work: [
    { y: '2023', m: '7', text: "SmartMole's インターンとして勤務（フロントエンド開発）" },
    { y: '2023', m: '8', text: '同社 インターン終了' },
    { y: '2023', m: '8', text: 'Efilli インターンとして勤務（フロントエンド開発）' },
    { y: '2023', m: '10', text: '同社 パートタイムとして勤務（フロントエンド開発）' },
    { y: '2024', m: '2', text: '同社 正社員として勤務（フルスタック開発）' },
    { y: '2026', m: '3', text: '一身上の都合により退職' }
  ],
  licenses: [{ y: '2026', m: '12', text: '日本語能力試験（JLPT）N3 受験予定' }],
  skills: [
    '【専門分野】Web アプリの開発（フロントエンド・フルスタック）',
    '【語学スキル】トルコ語（母国語）、英語（ビジネスレベル）、日本語（初級）',
    '【PC スキル】TypeScript、JavaScript、React、Next.js、Vue 3、Node.js、NestJS、PostgreSQL、Redis、Docker、Git'
  ],
  selfPr: [
    '私の強みは、新しいことを自分で勉強して、最後まで作ることです。',
    '前の会社の Efilli では、React と TypeScript で Web システムを作りました。',
    'データを自動で集めるプロジェクトでは、リーダーをしました。',
    '自分でも、日本語学習サイト「Kakehashi」と npm ライブラリ「REI-KIT」を作りました。',
    'これからも新しい技術を勉強して、チームの役に立ちたいです。'
  ],
  motivation: [
    'いろいろなお客様のシステムを作る仕事がしたいと思っています。',
    '前の会社では、Web システムを作りました。この経験を使って、早くチームの役に立ちたいです。',
    '英語も仕事で使えます。日本語は勉強中です。これからも勉強を続けます。'
  ],
  station: '西武池袋線 保谷駅',
  spouse: '無',
  dependents: '無',
  wishes: [
    '貴社の規定に従います。',
    '現在の在留資格は「留学」です。就労ビザへの変更について、相談させてください。'
  ]
};

export const shokumu = {
  name: 'ドガン ラマザン',
  summary: [
    'フロントエンド中心のフルスタックエンジニアです。Efilli で、企業向けの Web システムを開発しました。',
    'React、TypeScript、NestJS、PostgreSQL を使った開発の経験があります。'
  ],
  companies: [
    {
      name: "SmartMole's",
      period: '2023年7月〜2023年8月',
      business: '',
      roles: [
        {
          period: '',
          title: 'インターン（フロントエンド開発）',
          items: ['React、Material UI、REST API で、会社のプロジェクトのフロントエンドを開発しました。']
        }
      ]
    },
    {
      name: 'Efilli',
      period: '2023年8月〜2026年3月',
      business: '事業内容：企業向けの同意管理・コンプライアンス対応サービス',
      roles: [
        {
          period: '2023年8月〜2023年9月',
          title: 'インターン（フロントエンド開発）',
          items: ['Vue、TypeScript、Chrome API で、社内の作業を自動化する Chrome 拡張機能を作りました。']
        },
        {
          period: '2023年10月〜2024年2月',
          title: 'パートタイム（フロントエンド開発）',
          items: [
            '複数の企業の Web サイト向けに、Cookie 同意バナーを開発しました。',
            'Vue、React、TypeScript、UnoCSS で、ドキュメントと共通の UI 部品を作りました。'
          ]
        },
        {
          period: '2024年2月〜2026年3月',
          title: '正社員（フルスタックエンジニア）',
          items: [
            'React と TypeScript で、企業向けの同意管理の画面を開発しました。',
            'Web スクレイピングの自動化を設計して、開発しました（1,000 件以上のデータを取得）。',
            'データを自動で集めるプロジェクトのリーダーをしました。',
            'システムが安定して動くように、改善しました。',
            'アクセシビリティ対応のシステムを設計して、いくつかの製品で使えるようにしました。'
          ]
        }
      ]
    }
  ],
  personal: [
    'Kakehashi：トルコ語で勉強できる日本語学習サイト（Vue 3、Supabase）',
    'REI-KIT：Vue 3 の UI ライブラリ（npm で公開）',
    'Scrape & Compare：求人を自動で集めて、AI で評価するシステム（NestJS、Gemini）',
    '中古品売買サイト：日本のユーザー向けの中古品を売り買いするサイト（Next.js、PostgreSQL）'
  ],
  skills: [
    ['フロントエンド', 'React、Next.js、Vue 3、TypeScript'],
    ['バックエンド', 'Node.js、NestJS、PostgreSQL、Redis'],
    ['その他', 'Jest、Docker、GitHub Actions、アクセシビリティ（WCAG）'],
    ['語学', 'トルコ語（母国語）／英語（ビジネスレベル）'],
    ['日本語', '初級（2026年12月に日本語能力試験 N3 を受験予定）']
  ],
  selfPr:
    '新しいことを自分で勉強して、最後まで作ることが私の強みです。個人開発では、設計から公開まで一人で作りました。入社後は、日本語にも早く慣れて、チームの役に立ちたいです。'
};
