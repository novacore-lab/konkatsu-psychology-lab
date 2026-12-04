---
layout: default
title: お問い合わせ
description: 婚活心理ラボのお問い合わせ受付状況と、結婚相談所の予約や資料請求に使う各社の案内先を掲載しています。
permalink: /contact/
main_class: static-page
---
# お問い合わせ

## 婚活心理ラボへのお問い合わせ

運営者は{{ site.author }}です。サイトへのお問い合わせ窓口は準備中です。

## 結婚相談所へのお問い合わせ

相談の予約、資料請求、申込み後の確認は、利用するサービスの公式窓口へご連絡ください。

{% assign comparison = site.posts | where_exp: "post", "post.path contains 'kekkonsodanjo-shiryoseikyu-hikaku'" | first %}
[各社の相談・資料請求の案内を見る]({{ comparison.url | relative_url }}#consultation-options)
