import type { Application } from '../types/application';

const applications = [
  {
    category: 'tool',
    description:
      'JSONの変換や文字列の整形をブラウザ内で実行できます。URLやDNSの診断にはサーバーを使用します。',
    host: 'devtoys.ex-foundry.com',
    name: 'DevToys for web',
    slug: 'devtoys',
    stack: ['React', 'TypeScript', 'Vite'],
    status: 'active',
  },
  {
    category: 'entertainment',
    description:
      'もぐら叩きなどの2Dミニゲームを、ブラウザで遊べます。ちょっとした空き時間に、登録なしで始められます。',
    host: 'kusoge.ex-foundry.com',
    name: 'クソゲーの森',
    slug: 'kusoge',
    stack: ['React', 'TypeScript', 'Canvas'],
    status: 'active',
  },
  {
    category: 'entertainment',
    description: 'チーム分けや抽選のほか、診断や画像加工をブラウザで試せるツール集です。',
    host: 'maker.ex-foundry.com',
    name: 'ひまつぶし研究室',
    slug: 'maker',
    stack: ['React', 'Canvas', 'TypeScript'],
    status: 'active',
  },
  {
    category: 'data',
    description:
      '日本プロ野球の選手成績を検索・比較・可視化します。年度やチームを横断した集計に対応しています。',
    host: 'npb-analysis.ex-foundry.com',
    name: 'NPB Analysis',
    slug: 'npb',
    stack: ['React', 'TypeScript', 'D3'],
    status: 'beta',
  },
  {
    category: 'education',
    description:
      '資格試験の問題を分野や年度から探して演習できます。1問ごとに正誤と解説を確認できる学習サービスです。',
    host: 'drillbox.ex-foundry.com',
    name: 'どりるぼっくす',
    slug: 'drillbox',
    stack: ['React', 'TypeScript', 'TanStack Router'],
    status: 'active',
  },
  {
    category: 'data',
    description:
      '資格試験のカタログや公開問題をJSONで提供するAPIです。マニフェストからエンドポイントを確認できます。',
    host: 'kakomon.ex-foundry.com',
    kind: 'api',
    name: 'kakomon',
    slug: 'kakomon',
    stack: ['JSON', 'S3', 'CloudFront'],
    status: 'active',
  },
] as const satisfies readonly Application[];

export function getApplications(): readonly Application[] {
  return applications;
}
