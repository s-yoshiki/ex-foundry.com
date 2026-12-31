---
title: 'kakomon の公開APIで試験カタログと問題を探す'
path: '/entry/1701'
date: '2026-12-31 00:00'
coverImage: '../../../images/thumbnail/no-image.png'
author: 's-yoshiki'
aiGenerated: true
contentType: 'product'
product: 'kakomon'
tags: ['kakomon', '公開API', '資格試験', 'JSON']
---

kakomon は、資格試験のカタログや公開問題をJSONで提供するデータAPIです。[マニフェスト](https://kakomon.ex-foundry.com/)からAPIのバージョン、データのリビジョン、エンドポイントを確認できます。

## 取得の流れ

| 目的                                      | 入口                                                                  |
| ----------------------------------------- | --------------------------------------------------------------------- |
| APIのバージョンやエンドポイントを確認する | [マニフェスト](https://kakomon.ex-foundry.com/api/v1/manifest)を開く  |
| 利用できる試験を探す                      | [試験カタログ](https://kakomon.ex-foundry.com/api/v1/exams)を参照する |
| 実施回や個別の問題を開く                  | カタログや問題一覧の参照URLをたどる                                   |

問題データには、本文、選択肢、解答、解説などが含まれます。問題や画像を再利用する際は、それぞれの出典や利用条件を確認してください。

ブラウザで問題を解きたい場合は、[どりるぼっくす](/products/drillbox/)から演習を始められます。
