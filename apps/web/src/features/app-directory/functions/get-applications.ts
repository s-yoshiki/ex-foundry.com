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
      'もぐら叩き・テトリス・オセロなど、しょうもない2Dミニゲームを登録不要ですぐに遊べます。暇つぶし用に思いついた分だけ増えていきます。',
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
] as const satisfies readonly Application[];

export function getApplications(): readonly Application[] {
  return applications;
}
