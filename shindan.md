---
layout: default
title: 婚活タイプ診断｜無料・5問・登録不要
permalink: /shindan/
body_class: page-shindan
main_class: shindan-main
description: "5つの質問で、今の希望に合う婚活の始め方を整理します。結果からマッチングアプリ・結婚相談所・婚活パーティーの特徴や費用を比較できます。無料・登録不要です。"
image:
  path: /assets/img/shindan-share.jpg
  width: 1200
  height: 630
  alt: "婚活心理ラボの婚活タイプ診断。無料・5問・登録不要。"
---

{% assign p_partner = site.posts | where_exp: "post", "post.path contains 'partner-agent-kuchikomi-hyouban'" | first %}
{% assign p_marrish = site.posts | where_exp: "post", "post.path contains 'marrish-hyouban-kuchikomi'" | first %}
{% assign p_otaku = site.posts | where_exp: "post", "post.path contains 'otaku-konkatsu-osusume'" | first %}
{% assign p_pet = site.posts | where_exp: "post", "post.path contains 'pet-konkatsu-kekkonsodanjo'" | first %}
{% assign p_osake = site.posts | where_exp: "post", "post.path contains 'osake-zuki-konkatsu'" | first %}
{% assign p_inaka = site.posts | where_exp: "post", "post.path contains 'chihou-ijuu-konkatsu'" | first %}
{% assign p_pocha = site.posts | where_exp: "post", "post.path contains 'pocha-konkatsu-osusume'" | first %}
{% assign p_r35 = site.posts | where_exp: "post", "post.path contains '35sai-ijou-konkatsu'" | first %}
{% assign p_otona = site.posts | where_exp: "post", "post.path contains 'otona-no-konkatsu-party-kuchikomi'" | first %}
{% assign p_hikaku = site.posts | where_exp: "post", "post.path contains 'kekkonsodanjo-shiryoseikyu-hikaku'" | first %}
{% assign p_compare = site.posts | where_exp: "post", "post.path contains 'matching-app-vs-kekkonsodanjo'" | first %}
{% assign p_40dai = site.posts | where_exp: "post", "post.path contains '40dai-konkatsu-kekkonsodanjo'" | first %}
{% assign p_shinri = site.posts | where_exp: "post", "post.path contains 'konkatsu-umakuikanai-shinri'" | first %}

<section class="shindan-hero">
  <div class="hero-bg"></div>
  <div class="wrap shindan-hero-inner">
    <p class="hero-eyebrow">無料・登録不要・5問</p>
    <h1>あなたに合う婚活サービス<span class="accent">診断</span></h1>
    <p class="shindan-hero-lead">約30秒で、今の希望に合う婚活の進め方と、次に確認することが分かります。</p>
  </div>
</section>

<div class="wrap shindan-wrap">
  <div class="shindan-card" id="shindan-app">
    <!-- JS が中身を描画します -->
    <noscript>
      <p>診断のご利用にはJavaScriptを有効にしてください。気になる方は、まず下記の記事から探すこともできます。</p>
      <ul class="post-list">
        <li><div class="post-list-body"><a class="title" href="{{ p_compare.url | relative_url }}">{{ p_compare.title }}</a></div></li>
        <li><div class="post-list-body"><a class="title" href="{{ p_hikaku.url | relative_url }}?entry=quiz#consultation-options">結婚相談所の料金・無料相談の候補を見る</a></div></li>
      </ul>
    </noscript>
  </div>
</div>

<template id="shindan-fiore-schedule">
  {% include fiore-booking-window.html compact=true %}
</template>

<style>
.shindan-hero { position: relative; overflow: hidden; padding: 0; color: #fdf8ec; background: var(--navy-800); }
.shindan-hero .hero-bg {
  opacity: 0.32; background-position: center 30%;
  background-image: url('{{ '/assets/img/hero/consultation-1.jpg' | relative_url }}');
  background-image: image-set(url('{{ '/assets/img/hero/consultation-1.webp' | relative_url }}') type('image/webp'), url('{{ '/assets/img/hero/consultation-1.jpg' | relative_url }}') type('image/jpeg'));
}
.shindan-hero::after {
  content: "";
  position: absolute; inset: 0;
  background: linear-gradient(160deg, rgba(10,17,32,0.92), rgba(15,27,45,0.78));
}
.shindan-hero-inner { position: relative; z-index: 1; padding: 56px 20px 44px; text-align: center; }
.shindan-hero-inner .hero-eyebrow { color: var(--gold-300); font-size: 12.5px; letter-spacing: 0.12em; font-weight: 700; margin: 0 0 12px; }
.shindan-hero-inner h1 { font-size: clamp(24px, 4.4vw, 34px); line-height: 1.4; margin: 0 0 16px; }
.shindan-hero-inner h1 .accent { color: var(--gold-400); }
.shindan-hero-lead { max-width: 560px; margin: 0 auto; font-size: 14px; line-height: 1.9; color: rgba(253,248,236,0.82); }

.shindan-wrap { max-width: 640px; margin-top: -30px; position: relative; z-index: 2; padding-bottom: 60px; }
.shindan-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: 32px 26px;
  min-height: 320px;
  scroll-margin-top: 8px;
}
.shindan-card h2:focus-visible { outline: 2px solid var(--navy-700); outline-offset: 4px; border-radius: 3px; }

/* --- intro --- */
.shindan-intro { text-align: center; }
.shindan-intro h2 { font-size: 19px; margin: 0 0 12px; }
.shindan-intro p { color: var(--color-sub); font-size: 13.5px; line-height: 1.9; margin: 0 0 24px; }
.shindan-start-btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, var(--gold-400), var(--gold-500));
  color: var(--navy-900); font-weight: 700; font-size: 15px;
  padding: 14px 32px; border-radius: 999px; border: none; cursor: pointer;
  box-shadow: var(--shadow-gold); transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.shindan-start-btn:hover { transform: translateY(-2px); box-shadow: 0 14px 34px rgba(201,162,39,0.32); }
.shindan-note { margin-top: 18px; font-size: 11.5px; color: var(--color-sub); }
.shindan-intro .shindan-shortcut { margin: 15px 0 0; }
.shindan-shortcut a { font-weight: 700; text-decoration: underline; text-underline-offset: .2em; }

/* --- progress --- */
.shindan-progress { display: flex; align-items: center; gap: 10px; margin-bottom: 22px; }
.shindan-progress-track { flex: 1; height: 6px; background: var(--color-tag-bg); border-radius: 999px; overflow: hidden; }
.shindan-progress-bar { height: 100%; background: linear-gradient(90deg, var(--gold-500), var(--gold-300)); border-radius: 999px; transition: width 0.35s ease; }
.shindan-progress-label { font-size: 11.5px; color: var(--color-sub); font-weight: 700; white-space: nowrap; }

/* --- question --- */
.shindan-question h2 { font-size: 17px; line-height: 1.6; margin: 0 0 20px; color: var(--color-text); }
.shindan-options { display: grid; gap: 10px; }
.shindan-option {
  display: block; width: 100%; min-height: 48px; text-align: left;
  background: var(--color-bg); border: 1.5px solid var(--color-border);
  border-radius: 12px; padding: 14px 16px; font-size: 13.5px; color: var(--color-text);
  cursor: pointer; transition: border-color 0.15s ease, background 0.15s ease, transform 0.1s ease;
  font-family: inherit;
}
.shindan-option:hover { border-color: var(--gold-400); background: var(--gold-tint); }
.shindan-option.is-selected { border-color: var(--gold-500); background: var(--gold-tint); transform: scale(0.99); }
.shindan-back-btn {
  margin-top: 10px; background: none; border: none; min-height: 44px; color: var(--navy-700);
  font-size: 13px; cursor: pointer; padding: 4px 0; font-family: inherit; text-decoration: underline; text-underline-offset: .2em;
}
.shindan-back-btn:hover { color: var(--navy-700); text-decoration: underline; }

/* --- result --- */
.shindan-result-badge { font-size: 13px; font-weight: 700; color: var(--navy-700); margin: 0 0 4px; }
.shindan-result h2 { font-size: 21px; margin: 0 0 12px; line-height: 1.5; }
.shindan-result-reason { margin: 0 0 14px; padding: 6px 14px; background: var(--color-bg); border: 1px solid var(--color-border); border-radius: 12px; }
.shindan-result-reason summary { min-height: 40px; align-content: center; cursor: pointer; color: var(--navy-700); font-weight: 700; font-size: 14px; }
.shindan-result-desc { font-size: 14px; line-height: 1.75; color: var(--color-sub); margin: 0 0 12px; }
.shindan-review-list { display: grid; gap: 8px; margin: 0 0 8px; padding: 0; list-style: none; }
.shindan-review-option { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px; width: 100%; }
.shindan-review-question { display: block; margin-bottom: 2px; color: var(--color-sub); font-size: 12px; }
.shindan-review-action { font-size: 13px; color: var(--navy-700); text-decoration: underline; text-underline-offset: .2em; }
#shindan-review summary { min-height: 44px; }

.shindan-reco { border: 1.5px solid var(--color-border); border-radius: 14px; padding: 18px 18px 20px; margin-bottom: 14px; background: var(--color-bg); }
.shindan-reco.is-primary { border-color: var(--gold-400); background: var(--gold-tint); box-shadow: var(--shadow-sm); }
.shindan-reco-label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; color: var(--gold-500); margin: 0 0 6px; text-transform: uppercase; }
.shindan-reco.is-primary .shindan-reco-label { color: var(--navy-700); }
.shindan-reco-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; color: var(--color-text); }
.shindan-reco-desc { font-size: 12.5px; color: var(--color-sub); line-height: 1.8; margin: 0 0 14px; }
.shindan-reco-btn {
  display: inline-flex; align-items: center; justify-content: center; text-align: center; min-height: 46px; gap: 6px; font-size: 14px; font-weight: 700;
  padding: 10px 20px; border-radius: 999px; background: var(--navy-800); color: #fdf8ec;
  transition: background 0.2s ease;
}
.shindan-reco-btn:hover { background: var(--navy-700); text-decoration: none; }
.shindan-reco.is-primary .shindan-reco-btn { background: linear-gradient(135deg, var(--gold-400), var(--gold-500)); color: var(--navy-900); }
.shindan-reco .shindan-shortcut { margin: 10px 0 0; font-size: 13px; line-height: 1.65; }
.shindan-reco #shindan-consultation-question { margin: 0 0 12px; }
.shindan-reco .shindan-qualification { margin: 0 0 9px; }
.shindan-reco .fiore-booking-window { margin: 0 0 10px; font-size: .875rem; line-height: 1.55; }
.shindan-reco .fiore-booking-window strong { display: block; margin-bottom: 2px; }
.shindan-reco-btn + [data-affiliate-placement="quiz-online"] { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--color-border); }
.shindan-online-option {
  display: inline-flex; align-items: center; min-height: 44px; padding: 8px 13px;
  border: 1px solid var(--navy-700); border-radius: 9px; background: var(--color-surface);
  color: var(--navy-800); font-size: 13px; font-weight: 700; line-height: 1.55;
}
.shindan-local-consultation { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--color-border); }
.shindan-local-consultation p { margin: 0 0 7px; font-size: 13px; line-height: 1.65; }

.shindan-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.shindan-share-btn, .shindan-retry-btn {
  flex: 1; min-width: 140px; min-height: 44px; text-align: center; font-size: 12.5px; font-weight: 700;
  padding: 11px 16px; border-radius: 999px; cursor: pointer; border: 1.5px solid var(--color-border);
  background: var(--color-surface); color: var(--color-text); font-family: inherit;
}
.shindan-share-btn:hover, .shindan-retry-btn:hover { border-color: var(--gold-400); background: var(--gold-tint); }

.shindan-disclaimer { margin-top: 22px; font-size: 10.5px; color: var(--color-sub); line-height: 1.8; border-top: 1px dashed var(--color-border); padding-top: 14px; }

@media (max-width: 640px) {
  .shindan-hero-inner { padding: 20px 14px 24px; }
  .shindan-option { font-size: 1rem; overflow-wrap: anywhere; }
  .shindan-reco-btn { white-space: normal; overflow-wrap: anywhere; box-sizing: border-box; }
  .shindan-hero-inner h1 { margin-bottom: 9px; }
  .shindan-wrap { width: 100%; margin-top: -14px; padding-inline: 10px; }
  .shindan-card { padding: 20px 16px; border-radius: 16px; }
  .shindan-reco { padding: 15px; }
  .shindan-reco.is-primary .shindan-reco-btn { width: 100%; }
  .shindan-start-btn { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .shindan-start-btn, .shindan-option, .shindan-progress-bar { transition: none; }
}

/* Match this diagnosis entry to the official X brand without restyling articles. */
.page-shindan { --quiz-ink:#17283b; --quiz-navy:#101d2b; --quiz-slate:#192a3b; --quiz-gold:#b9975d; --quiz-cream:#f7f5ef; }
.page-shindan .site-header .logo-mark { width:36px; height:36px; object-fit:cover; border-radius:50%; }
.page-shindan .shindan-hero { background:var(--quiz-navy); color:var(--quiz-cream); }
.page-shindan .shindan-hero::after { background:linear-gradient(130deg,var(--quiz-navy),#22364b); }
.page-shindan .shindan-hero .hero-bg { display:none; }
.page-shindan .shindan-hero-inner { padding:52px 20px 48px; }
.page-shindan .shindan-hero-inner .hero-eyebrow,.page-shindan .shindan-hero-inner h1 .accent {color:#ddc79a}
.page-shindan .shindan-hero-inner h1 { font-family:"Noto Serif JP","Yu Mincho",serif; line-height:1.38; }
.page-shindan .shindan-hero-lead { color:#e4e7eb; }
.page-shindan .shindan-card { color:var(--quiz-ink); background:#fffdf8; }
.page-shindan .shindan-option { color:var(--quiz-ink); border-color:#cdcec9; background:#fffefa; font-size:1rem; overflow-wrap:anywhere; }
.page-shindan .shindan-option.is-selected { border-color:#9a7b45; background:#f3eddf; }
.page-shindan .shindan-reco.is-primary { border-color:var(--quiz-gold); background:#f7f3e9; }
.page-shindan .shindan-reco.is-primary .shindan-reco-btn { color:#fff; background:var(--quiz-slate); overflow-wrap:anywhere; box-sizing:border-box; }
.page-shindan .shindan-reco.is-primary .shindan-reco-btn:hover { background:#243c55; }
.page-shindan .shindan-reco-btn:focus-visible,.page-shindan .nav-toggle:focus-visible,.page-shindan .site-nav a:focus-visible { outline:3px solid #3e5976; outline-offset:3px; }
@media(max-width:900px){
  .page-shindan .site-header .wrap { padding-block:8px; gap:8px; }
  .page-shindan .site-title { min-width:0; }
  .page-shindan .site-title small { display:none; }
  .page-shindan .nav-toggle { width:auto; min-height:44px; min-width:44px; padding:0 10px 0 34px; color:var(--quiz-ink); border-color:#c3c9cc; background:#fffdf8; }
  .page-shindan .nav-toggle span { background:var(--quiz-slate); left:10px; right:auto; width:15px; }
  .page-shindan .nav-toggle strong { font-size:.84rem; line-height:1.3; text-align:left; }
  .page-shindan .site-nav { position:absolute; inset-inline:0; top:100%; width:auto; margin:0; padding:8px 16px; border:1px solid #deddd5; background:#fffdf8; }
  .page-shindan .site-nav.is-open { margin-top:0; gap:2px; overflow:auto; max-height:calc(100dvh - 6rem); }
  .page-shindan .site-nav a { white-space:normal; min-height:44px; display:flex; align-items:center; }
}
@media(max-width:640px){
  .page-shindan .shindan-hero-inner { padding:18px 14px 25px; }
  .page-shindan .shindan-hero-inner h1 { margin-bottom:8px; }
  .page-shindan .shindan-hero-lead {font-size:.94rem}
  .page-shindan .shindan-card { min-width:0; }
}
</style>

<script>
(function () {
  var LINKS = {
    partner: "{{ p_partner.url | relative_url }}",
    partnerEq: "{{ p_partner.url | relative_url }}?entry=quiz#partner-eq",
    marrish: "{{ p_marrish.url | relative_url }}",
    bridalnetTrial: "{{ '/bridalnet-plan-guide/' | relative_url }}?entry=quiz#bridalnet-registration",
    otaku: "{{ p_otaku.url | relative_url }}",
    pet: "{{ p_pet.url | relative_url }}",
    osake: "{{ p_osake.url | relative_url }}",
    inaka: "{{ p_inaka.url | relative_url }}",
    pocha: "{{ p_pocha.url | relative_url }}",
    r35: "{{ p_r35.url | relative_url }}",
    otona: "{{ p_otona.url | relative_url }}?entry=quiz#party-booking",
    consultation: "{{ p_hikaku.url | relative_url }}?entry=quiz#consultation-options",
    booking: "{{ p_hikaku.url | relative_url }}?entry=quiz#fiore-consultation",
    onlineBooking: "{{ p_hikaku.url | relative_url }}?entry=quiz&route=zoom#fiore-consultation",
    localBooking: "{{ p_hikaku.url | relative_url }}?entry=quiz#cnet-consultation",
    localOnlineBooking: "{{ p_hikaku.url | relative_url }}?entry=quiz#cnet-zoom-request",
    pricing: "{{ p_hikaku.url | relative_url }}?entry=quiz#fiore-twenties",
    fioreMaterials: "{{ p_hikaku.url | relative_url }}?entry=quiz#fiore-materials",
    compare: "{{ p_compare.url | relative_url }}",
    online: "{{ p_compare.url | relative_url }}?entry=quiz#online-support",
    dai40: "{{ p_40dai.url | relative_url }}?entry=quiz#consultation-by-area",
    materials: "{{ p_40dai.url | relative_url }}?entry=quiz#akanekai-request-flow",
    seniorConsultation: "{{ p_40dai.url | relative_url }}?entry=quiz#akanekai-senior-consultation",
    shinri: "{{ p_shinri.url | relative_url }}"
  };

  var QUESTIONS = [
    {
      text: "婚活で譲れない条件やライフスタイルは？",
      options: [
        { label: "アニメ・ゲームなど趣味を共有できる相手がいい", scores: { otaku: 4 } },
        { label: "ペットと暮らす将来を考えている", scores: { pet: 4 } },
        { label: "お酒を一緒に楽しめる相手がいい", scores: { osake: 4 } },
        { label: "地方・田舎暮らしも視野に入れている", scores: { inaka: 4 } },
        { label: "年齢的にスピード感を重視したい", scores: { r35: 4 } },
        { label: "体型など気にせず自然体でいたい", scores: { pocha: 4 } },
        { label: "特にこだわりはない", scores: {} }
      ]
    },
    {
      text: "婚活で一番ストレスに感じそうなのは？",
      options: [
        { label: "選択肢が多すぎて決められないこと", scores: { partner: 2, hikaku: 1 },
          consultationQuestion: "相手に求める条件が多いとき、最初の候補はどう絞りますか？" },
        { label: "自分のペースを乱されること", scores: { marrish: 2 },
          consultationQuestion: "面談や連絡の頻度は自分で決められますか？" },
        { label: "出会うきっかけ・後押しが足りないこと", scores: { otona: 2 },
          consultationQuestion: "入会して最初のお見合いまで、どんなサポートがありますか？" },
        { label: "何から比較すればいいか分からないこと", scores: { hikaku: 2 },
          consultationQuestion: "初期費用・月会費・成婚料のほかに、どんな費用がかかることがありますか？" }
      ]
    },
    {
      text: "婚活にかけられる本気度・予算は？",
      options: [
        { label: "まずは無料で気軽に試したい", scores: { marrish: 1, hikaku: 1 }, prefersFreeTrial: true },
        { label: "結果が出るなら費用は惜しまない", scores: { partner: 2 } },
        { label: "ちょうどいいバランスで始めたい", scores: { marrish: 1 } }
      ]
    },
    {
      text: "年齢層は？",
      options: [
        { label: "20代", scores: { marrish: 1 }, showPlanGuide: true },
        { label: "30代前半", scores: { marrish: 1, otona: 1 } },
        { label: "30代後半", scores: { partner: 2 } },
        { label: "40〜59歳", scores: { partner: 2, hikaku: 1 }, showConsultationByArea: true },
        { label: "60〜64歳", scores: { partner: 2, hikaku: 1 }, showConsultationByArea: true, bookingAgeGroup: "60to64" },
        { label: "65歳以上", scores: { partner: 2, hikaku: 1 }, showConsultationByArea: true, bookingAgeGroup: "65plus" }
      ]
    },
    {
      text: "求めるサポートのスタイルは？",
      options: [
        { label: "プロに二人三脚で伴走してほしい", scores: { partner: 3 }, showBookingGuide: true },
        { label: "自分のペースで気軽に探したい", scores: { marrish: 2 }, prefersSelfPaced: true },
        { label: "直接会えるリアルな出会いがいい", scores: { otona: 3 }, showPartyGuide: true },
        { label: "まず情報収集・比較から始めたい", scores: { hikaku: 3 }, showMaterialsGuide: true },
        { label: "店舗へ通わず、必要なときに相談したい", scores: { hikaku: 2 }, showOnlineGuide: true }
      ]
    }
  ];

  var RESULTS = {
    otaku: { title: "価値観共有・類似性重視タイプ", principle: "類似性の法則",
      desc: "心理学の「類似性の法則」では、価値観や趣味が近い相手ほど好意を持ちやすいとされています。共通の話題を自然に持てる相手を軸に探せるサービスとの相性が良い傾向があります。",
      link: "otaku", reco: "オタク趣味に理解のある相手と出会いやすいとされるサービス" },
    pet: { title: "ペット共生・ライフスタイル重視タイプ", principle: "類似性の法則",
      desc: "将来の暮らし方まで価値観が一致している相手ほど、関係が長続きしやすいとされています。ペットとの暮らしを前提に相手を探せるサービスとの相性が良い傾向があります。",
      link: "pet", reco: "動物好きに強いとされる結婚相談所" },
    osake: { title: "お酒を楽しむ相性重視タイプ", principle: "類似性の法則",
      desc: "一緒に過ごす時間の「心地よさ」を左右するのは、条件よりも生活の中の小さな相性であることが多いとされています。お酒を楽しめる相手を軸に探せるサービスとの相性が良い傾向があります。",
      link: "osake", reco: "お酒好きに理解のある相手と出会いやすいとされるサービス" },
    inaka: { title: "暮らし方・エリア重視タイプ", principle: "決定回避の法則",
      desc: "選択肢を絞り込むほど意思決定は進みやすいとされています。エリアや暮らし方という軸で早めに絞り込めるサービスとの相性が良い傾向があります。",
      link: "inaka", reco: "地方・田舎暮らし志向に対応しているとされるサービス" },
    r35: { title: "年齢軸・現実的スピード重視タイプ", principle: "希少性・アンカリング",
      desc: "「今から動く」という決断そのものに価値があるとされています。同年代の会員層が多いとされるサービスの方が、比較のストレスなく検討を進めやすい傾向があります。",
      link: "r35", reco: "同年代の会員層に強いとされる結婚相談所" },
    pocha: { title: "自然体・安心感重視タイプ", principle: "心理的安全性",
      desc: "「ありのままで受け入れられる」という心理的安全性は、婚活の継続率に大きく影響するとされています。体型などを気にせず活動しやすいとされるサービスとの相性が良い傾向があります。",
      link: "pocha", reco: "自然体で活動しやすいとされるサービス" },
    partner: { title: "伴走型・本気で結果を出したいタイプ", principle: "決定回避の法則",
      desc: "選択肢が多いほど決断が先延ばしになりやすい「決定回避の法則」が働きやすいタイプです。プロのカウンセラーが伴走してくれるサービスの方が、比較疲れせず前に進みやすい傾向があります。",
      link: "partner", reco: "専任カウンセラーが伴走するとされる結婚相談所" },
    marrish: { title: "マイペース探索タイプ", principle: "一貫性の原理",
      desc: "無理のないペースで少しずつ行動を積み重ねる方が、婚活を継続しやすいとされています（一貫性の原理）。自分の好きなタイミングで探せるサービスとの相性が良い傾向があります。",
      link: "marrish", reco: "自分のペースで探しやすいとされるマッチングサービス" },
    otona: { title: "一歩踏み出すきっかけ重視タイプ", principle: "社会的証明",
      desc: "「同じように行動している人がいる」という場に身を置くこと自体が、行動の後押しになるとされています（社会的証明）。イベント型のサービスとの相性が良い傾向があります。",
      link: "otona", reco: "直接出会えるイベント型のサービス", action: "会場・対象年齢と開催予定を比べる（PRを含む） →" },
    hikaku: { title: "情報収集・比較検討タイプ", principle: "アンカリング",
      desc: "最初に見た情報が基準点になってしまう「アンカリング」を避けるには、複数の情報を横断的に比較することが有効とされています。まず資料や情報を比較できるサービスとの相性が良い傾向があります。",
      link: "consultation", reco: "料金やサポートを比べてから始められる結婚相談所", action: "料金・無料相談の候補を見る →" }
  };

  var state = { step: 0, answers: [], started: false, completed: false };
  var app = document.getElementById("shindan-app");
  if (!app) return;

  function track(eventName) {
    if (typeof window.gtag === "function") window.gtag("event", eventName);
  }

  function render(moveFocus) {
    if (state.step < QUESTIONS.length) renderQuestion(state.step);
    else renderResult();
    if (moveFocus) {
      document.getElementById("shindan-heading").focus({ preventScroll: true });
      app.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  function renderQuestion(i) {
    var q = QUESTIONS[i];
    var pct = Math.round((i / QUESTIONS.length) * 100);
    var answered = false;
    var html =
      '<div class="shindan-progress">' +
      '<div class="shindan-progress-track" aria-hidden="true"><div class="shindan-progress-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="shindan-progress-label" id="shindan-step-label">質問 ' + (i + 1) + ' / ' + QUESTIONS.length + '</div>' +
      '</div>' +
      '<div class="shindan-question"><h2 id="shindan-heading" aria-describedby="shindan-step-label" tabindex="-1">' + q.text + '</h2>' +
      '<div class="shindan-options">';
    q.options.forEach(function (opt, idx) {
      var selected = state.answers[i] === opt;
      html += '<button type="button" class="shindan-option' + (selected ? ' is-selected' : '') + '" data-idx="' + idx + '" aria-pressed="' + selected + '">' + opt.label + '</button>';
    });
    html += '</div></div>';
    if (i > 0 || state.completed) {
      html += '<button type="button" class="shindan-back-btn" id="shindan-back">' +
        (state.completed ? '変更せずに結果へ戻る' : '← ひとつ前の質問に戻る') + '</button>';
    }
    app.innerHTML = html;

    Array.prototype.forEach.call(app.querySelectorAll(".shindan-option"), function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        if (!state.started) {
          state.started = true;
          track("shindan_start");
        }
        answered = true;
        Array.prototype.forEach.call(app.querySelectorAll(".shindan-option"), function (candidate) {
          candidate.classList.toggle("is-selected", candidate === btn);
          candidate.setAttribute("aria-pressed", String(candidate === btn));
        });
        state.answers[i] = q.options[Number(btn.getAttribute("data-idx"))];
        setTimeout(function () {
          state.step = state.completed ? QUESTIONS.length : i + 1;
          render(true);
        }, 260);
      });
    });

    var backBtn = document.getElementById("shindan-back");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        if (answered) return;
        if (state.completed) {
          state.step = QUESTIONS.length;
          render(false);
          document.getElementById("shindan-review").open = true;
          app.querySelector('[data-review-step="' + i + '"]').focus();
          return;
        }
        state.step = i - 1;
        render(true);
      });
    }
  }

  function topKeys() {
    var totals = {};
    state.answers.forEach(function (answer) {
      Object.keys(answer.scores).forEach(function (key) {
        totals[key] = (totals[key] || 0) + answer.scores[key];
      });
    });
    var keys = Object.keys(totals).filter(function (key) { return totals[key] > 0; });
    keys.sort(function (a, b) { return totals[b] - totals[a]; });
    return keys;
  }

  function fioreBookingLink(online, primary) {
    var placement = online ? "quiz-online" : "quiz-direct";
    var tracking = online ? "quizonline" : "quizdirect";
    var title = online ? "フィオーレの無料Zoom相談の案内を見る（PR）" : "フィオーレの無料相談の案内を見る（PR）";
    var formSelection = online
      ? "公式サイトの「来店予約」で「オンライン相談」と都道府県を選びます。"
      : "公式サイトの「来店予約」で、来店なら希望店舗、Zoomなら都道府県を選びます。";
    var schedule = document.getElementById("shindan-fiore-schedule");
    var notice = schedule && schedule.content.querySelector("[data-show-before]");
    var currentNotice = notice && Date.now() < Date.parse(notice.getAttribute("data-show-before"))
      ? schedule.innerHTML : "";
    return '<div data-affiliate-service="fiore" data-affiliate-placement="' + placement + '">' +
      '<p class="shindan-shortcut shindan-qualification" id="shindan-fiore-qualification">20〜64歳で、対象地域・入会資格に合う初めての方向けです。</p>' +
      '<p class="shindan-shortcut shindan-qualification" id="shindan-fiore-form">' + formSelection +
      '希望日時・氏名・電話番号・メールアドレスなどを入力します。</p>' +
      currentNotice +
      '<a class="' + (primary ? 'shindan-reco-btn' : 'shindan-online-option') + '" aria-describedby="shindan-fiore-qualification shindan-fiore-form" href="https://px.a8.net/svt/ejp?a8mat=4BA7XB+6TW68Y+2RIS+BWVTE&amp;id1=web&amp;id2=' + tracking +
      '&amp;id3=fiorequiz&amp;id4=fioretext" rel="sponsored nofollow">' + title + '</a>' +
      '<img class="aff-cta-pixel" src="https://www17.a8.net/0.gif?a8mat=4BA7XB+6TW68Y+2RIS+BWVTE" width="1" height="1" alt="">' +
      '</div>';
  }

  function renderResult() {
    var keys = topKeys();
    var primaryKey = keys[0] || "hikaku";
    var secondaryKey = keys[1];
    var primary = RESULTS[primaryKey];
    var secondary = secondaryKey ? RESULTS[secondaryKey] : null;
    var prefersConsultation = primaryKey === "partner" || primaryKey === "r35";
    var hasConsultationResult = prefersConsultation || primary.link === "consultation";
    var bookingAgeGroup = state.answers[3].bookingAgeGroup;
    var useOnlineGuide = state.answers.some(function (answer) { return answer.showOnlineGuide; });
    var wantsBookingGuide = state.answers.some(function (answer) {
      return answer.showBookingGuide;
    });
    var useFreeTrial = state.answers[2].prefersFreeTrial && state.answers[4].prefersSelfPaced;
    var showConsultationOptions = !useFreeTrial && (hasConsultationResult || wantsBookingGuide);
    var useAreaGuide = showConsultationOptions && state.answers.some(function (answer) {
      return answer.showConsultationByArea;
    });
    var useSeniorConsultation = bookingAgeGroup === "65plus" && (useOnlineGuide || wantsBookingGuide);
    var useFioreOnline = bookingAgeGroup === "60to64" && useOnlineGuide;
    var useAreaBooking = useAreaGuide && wantsBookingGuide && !useSeniorConsultation;
    var showBookingGuide = wantsBookingGuide && !useAreaGuide;
    var canOpenFioreDirectly = useFioreOnline || showBookingGuide || useAreaBooking;
    var asksForMaterials = state.answers[4].showMaterialsGuide;
    var useMaterialsGuide = asksForMaterials && state.answers[3].showConsultationByArea;
    var useFioreMaterials = asksForMaterials && !useMaterialsGuide;
    var usePartyGuide = state.answers[4].showPartyGuide;
    var actionHref = LINKS[primary.link];
    var actionText = primary.action || "詳しく見る →";
    var recommendation = primary.reco;
    var readingLink = "";
    var fioreGuideText = "予約前にフィオーレの対象条件と流れを読む（PRを含む）";
    if (useSeniorConsultation) {
      actionHref = LINKS.seniorConsultation;
      actionText = useOnlineGuide ? "茜会のオンライン相談の手順を見る →" : "茜会の来店・オンライン相談の手順を見る →";
      recommendation = "65歳以上の方が来店・オンラインで相談できる窓口";
      readingLink += '<p class="shindan-shortcut" id="shindan-akanekai-form">' + (useOnlineGuide
        ? '公式フォームで「オンライン」と第一希望の日時を選び、住所・電話番号・メールアドレスなどを入力します。'
        : '来店の場合は希望店舗を選びます。どちらも第一希望の日時と住所・電話番号・メールアドレスなどを入力します。') + '</p>';
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.materials + '">先に茜会の資料請求の対象と手順を見る（PR）</a></p>';
    } else if (useFioreOnline) {
      actionHref = LINKS.onlineBooking.replace("&", "&amp;");
      actionText = fioreGuideText;
      recommendation = "自宅から担当者と話せる無料Zoom相談";
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.dai40 + '">地域別に来店や資料請求の案内も見る</a></p>';
    } else if (useOnlineGuide) {
      actionHref = LINKS.online;
      actionText = "オンライン婚活の料金・相談方法を比べる（PRを含む） →";
      recommendation = "店舗へ通わず利用できる婚活サービス";
      readingLink += '<p class="shindan-shortcut"><a id="shindan-online-booking" href="' + LINKS.onlineBooking.replace("&", "&amp;") + '">' + fioreGuideText + '</a></p>';
      if (useAreaGuide) {
        readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.dai40 + '">地域別の資料請求・相談先も見る</a></p>';
      } else if (hasConsultationResult) {
        readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.consultation + '">結婚相談所の料金・無料相談の候補も見る</a></p>';
      }
    } else if (usePartyGuide) {
      actionHref = LINKS.otona;
      actionText = "対面の婚活パーティーの選び方を見る（PRを含む） →";
      recommendation = "対面で話せる婚活イベント";
      readingLink += '<p class="shindan-shortcut">直接会いたいという回答に合わせています。対象年齢・会場・参加費を見て、参加できる開催回を探せます。</p>';
      if (state.answers[2].prefersFreeTrial) {
        readingLink += '<p class="shindan-shortcut">無料表示の回も、申込み前にキャンセル条件をご確認ください。</p>';
      }
      if (primary.link !== "otona") {
        readingLink += '<p class="shindan-shortcut"><a href="' + LINKS[primary.link] + '">診断で出た傾向に合うサービスの解説も読む</a></p>';
      }
    } else if (useFreeTrial) {
      actionHref = LINKS.bridalnetTrial;
      actionText = "無料トライアルの条件を見る（PR） →";
      recommendation = "ブライダルネットでプロフィールを無料検索";
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS[primary.link] + '">診断で出た傾向に合うサービスの解説も読む</a></p>';
    } else if (useMaterialsGuide) {
      actionHref = LINKS.materials;
      actionText = "茜会の資料請求の対象と手順を見る（PR） →";
      recommendation = "料金や活動の流れを相談所の資料で確認する";
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.dai40 + '">ほかの相談先を地域別に見る</a></p>';
      if (bookingAgeGroup !== "65plus") {
        readingLink += '<p class="shindan-shortcut"><a id="shindan-fiore-materials" href="' + LINKS.fioreMaterials + '">茜会の対象地域・年齢に当てはまらない方は、フィオーレの資料条件を確認する（PR）</a></p>';
      }
    } else if (useAreaGuide) {
      if (useAreaBooking) {
        actionHref = LINKS.booking;
        actionText = fioreGuideText;
        recommendation = "来店かZoomを選べる無料相談";
        readingLink += '<p class="shindan-shortcut"><a id="shindan-consultation" href="' + LINKS.dai40 + '">地域別の資料請求・相談先を見る</a></p>';
      } else {
        actionHref = LINKS.dai40;
        actionText = "地域別の資料請求・相談先を見る →";
        recommendation = "希望する地域から選べる結婚相談所";
      }
    } else if (showBookingGuide) {
      actionHref = LINKS.booking;
      actionText = fioreGuideText;
      recommendation = "来店かZoomを選べる無料相談";
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.consultation + '">先に相談所の料金・サポートを比べる</a></p>';
    } else if (useFioreMaterials) {
      actionHref = LINKS.fioreMaterials;
      actionText = "フィオーレの資料請求の手順を見る（PR） →";
      recommendation = "料金や活動の流れを相談所の資料で確認する";
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS.consultation + '">先に相談所の料金・サポートを比べる</a></p>';
    } else if (hasConsultationResult) {
      actionHref = LINKS.consultation;
      actionText = "料金・無料相談の候補を見る →";
      recommendation = "料金やサポートを比べられる結婚相談所";
    }
    if (asksForMaterials && !hasConsultationResult) {
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS[primary.link] + '">診断で出た傾向に合うサービスの解説も読む</a></p>';
    }
    if (!useFreeTrial && (prefersConsultation || showBookingGuide && !hasConsultationResult) && !bookingAgeGroup && !usePartyGuide) {
      readingLink += '<p class="shindan-shortcut"><a href="' + LINKS[primary.link] + '">このタイプに合うサービスの解説を読む</a></p>';
    }
    if (!useFreeTrial && primaryKey === "partner" && !bookingAgeGroup && !usePartyGuide) {
      readingLink += '<p class="shindan-shortcut"><a id="shindan-partner-eq" href="' + LINKS.partnerEq + '">無料婚活EQ診断の対象条件と申込手順を見る（PRを含む）</a>。外部の診断で、結果の送付先を入力します。</p>';
    }
    if (!usePartyGuide && showConsultationOptions && state.answers.some(function (answer) { return answer.showPlanGuide; })) {
      readingLink += '<p class="shindan-shortcut"><a id="shindan-plan-guide" href="' + LINKS.pricing + '">20代の料金と割引条件を確認する（PRを含む）</a></p>';
    }
    var consultationId = usePartyGuide ? ' id="shindan-party-guide"' :
      useSeniorConsultation ? ' id="shindan-consultation"' :
      useFreeTrial ? ' id="shindan-bridalnet-trial"' :
      useFioreOnline ? ' id="shindan-online-booking"' :
      useMaterialsGuide ? ' id="shindan-materials-guide"' :
      useFioreMaterials ? ' id="shindan-fiore-materials"' :
      useOnlineGuide ? ' id="shindan-online-guide"' :
      useAreaBooking ? ' id="shindan-area-booking-guide"' :
      showConsultationOptions ? ' id="shindan-consultation"' : '';

    var guideLink = '<a' + consultationId + ' href="' + actionHref + '">' + actionText + '</a>';
    var actionDescription = useSeniorConsultation ? ' aria-describedby="shindan-akanekai-form"' : '';
    var qualification = '';
    if (useFreeTrial) {
      actionDescription = ' aria-describedby="shindan-bridalnet-qualification shindan-bridalnet-message"';
      qualification = '<p class="shindan-shortcut shindan-qualification" id="shindan-bridalnet-qualification">20歳以上の独身の方が対象です。男性は定職に就いていることが条件です。トライアルに期限はありません。</p>' +
        '<p class="shindan-shortcut shindan-qualification" id="shindan-bridalnet-message">写真はぼかして表示されます。本人証明の承認後、無料でやり取りできるメッセージは3往復までです。連絡先交換は有料プランの機能で、メッセージ5往復が条件です。</p>';
    } else if (asksForMaterials) {
      actionDescription = ' aria-describedby="shindan-materials-qualification shindan-materials-preparation"';
      var materialsQualification = useMaterialsGuide
        ? '資料請求の紹介対象は、東京・神奈川・埼玉・千葉・大阪・京都・滋賀・兵庫・奈良・和歌山にお住まいの40歳以上の独身の方です。郵送かメールを選べます。<br>西日本の入会年齢は男性50歳以上・女性45歳以上です。'
        : 'この紹介は20〜64歳で、対象地域と入会資格に合う初めての方向けです。WEBパンフレットか郵送を選べます。';
      var deliveryFields = useMaterialsGuide
        ? 'ご本人がメールで受け取る場合、住所は任意です。'
        : 'WEBパンフレットを選ぶと、住所欄は表示されません。';
      qualification = '<p class="shindan-shortcut shindan-qualification" id="shindan-materials-qualification">' + materialsQualification + '</p>' +
        '<p class="shindan-shortcut shindan-qualification" id="shindan-materials-preparation">' + deliveryFields +
        '郵送では住所が必要です。どちらの受け取り方でも、電話番号とメールアドレスを入力します。</p>';
    }
    var nextStep = qualification + '<a class="shindan-reco-btn"' + consultationId + actionDescription + ' href="' + actionHref + '">' + actionText + '</a>';
    if (canOpenFioreDirectly) {
      nextStep = fioreBookingLink(useFioreOnline, true) + '<p class="shindan-shortcut">' + guideLink + '</p>';
    } else if (useOnlineGuide && !useSeniorConsultation) {
      nextStep += fioreBookingLink(true, false);
    }
    if (useOnlineGuide || wantsBookingGuide || (useAreaGuide && !usePartyGuide)) {
      var localGuide = useOnlineGuide ? LINKS.localOnlineBooking : LINKS.localBooking;
      var localDetail = useOnlineGuide ? "Zoom相談の候補日時を3つ用意できます。" : "横浜市鶴見区矢向での来店相談とZoom相談から選べます。";
      var localAction = useOnlineGuide ? "シーネットのZoom相談を準備する（PRを含む）" : "シーネットの無料相談の手順を見る（PRを含む）";
      nextStep += '<div class="shindan-local-consultation">' +
        '<p id="shindan-local-consultation-detail">川崎・武蔵小杉・横浜周辺で活動したい20歳以上の方へ。' + localDetail + '</p>' +
        '<a class="shindan-online-option" id="shindan-local-booking" aria-describedby="shindan-local-consultation-detail" href="' +
        localGuide + '">' + localAction + '</a></div>';
    }
    var consultationQuestion = wantsBookingGuide || useOnlineGuide
      ? '<p class="shindan-shortcut" id="shindan-consultation-question"><strong>相談での質問例</strong><br>「' +
        state.answers[1].consultationQuestion + '」</p>'
      : '';

    var html =
      '<div class="shindan-result">' +
      '<p class="shindan-result-badge" id="shindan-result-label">診断結果</p>' +
      '<h2 id="shindan-heading" aria-describedby="shindan-result-label" tabindex="-1">' + primary.title + '</h2>' +

      '<div class="shindan-reco is-primary">' +
      '<p class="shindan-reco-label">まず一つ、次に確認すること</p>' +
      '<p class="shindan-disclaimer">この先の紹介先・記事には広告（PR）が含まれる場合があります。</p>' +
      '<p class="shindan-reco-title">' + recommendation + '</p>' +
      consultationQuestion +
      nextStep +
      readingLink +
      '</div>' +
      '<details class="shindan-result-reason"><summary>この結果になった理由</summary>' +
      '<p class="shindan-result-desc">' + primary.desc + '</p>' +
      '<p class="shindan-reco-desc">心理学キーワード：' + primary.principle + '</p></details>';

    if (secondary && (!usePartyGuide || secondary.link !== "otona")) {
      html +=
        '<div class="shindan-reco">' +
        '<p class="shindan-reco-label">別の選択肢</p>' +
        '<p class="shindan-reco-title">' + secondary.reco + '</p>' +
        '<p class="shindan-reco-desc">心理学キーワード：' + secondary.principle + '</p>' +
        '<a class="shindan-reco-btn" href="' + LINKS[secondary.link] + '">' + (secondary.action || "詳しく見る →") + '</a>' +
        '</div>';
    } else {
      html +=
        '<div class="shindan-reco">' +
        '<p class="shindan-reco-label">あわせて読みたい</p>' +
        '<p class="shindan-reco-title">婚活がうまくいかない本当の理由</p>' +
        '<p class="shindan-reco-desc">選び方の盲点を行動心理学の視点から整理した記事です。</p>' +
        '<a class="shindan-reco-btn" href="' + LINKS.shinri + '">詳しく見る →</a>' +
        '</div>';
    }

    html += '<details class="shindan-result-reason" id="shindan-review">' +
      '<summary>回答を見直す</summary><ol class="shindan-review-list" role="list">';
    QUESTIONS.forEach(function (question, index) {
      html += '<li><button type="button" class="shindan-option shindan-review-option" data-review-step="' + index + '">' +
        '<span><span class="shindan-review-question">質問 ' + (index + 1) + '　' + question.text + '</span>' +
        '<strong>' + state.answers[index].label + '</strong></span><span class="shindan-review-action">変更</span></button></li>';
    });
    html += '</ol></details>' +
      '<div class="shindan-actions">' +
      '<button type="button" class="shindan-share-btn" id="shindan-share">Xで結果をシェア</button>' +
      '<button type="button" class="shindan-retry-btn" id="shindan-retry">もう一度診断する</button>' +
      '</div>' +
      '<p class="shindan-disclaimer">※本診断は行動心理学の一般的な考え方をもとにした簡易的な傾向診断であり、婚活の成功や相性を保証するものではありません。各サービスの詳細・料金は必ず公式サイトでご確認ください。当サイトはアフィリエイトプログラムによる収益を得る場合があります。</p>' +
      '</div>';

    app.innerHTML = html;
    document.dispatchEvent(new Event('shindan_result_ready'));
    if (!state.completed) {
      state.completed = true;
      track("shindan_complete");
    }

    var consultation = document.getElementById("shindan-consultation");
    if (consultation) consultation.addEventListener("click", function () {
      track("shindan_consultation_click");
      if (showBookingGuide) track("shindan_booking_guide_click");
    });
    var materialsGuide = document.getElementById("shindan-materials-guide");
    if (materialsGuide) materialsGuide.addEventListener("click", function () {
      track("shindan_materials_guide_click");
    });
    var fioreMaterials = document.getElementById("shindan-fiore-materials");
    if (fioreMaterials) fioreMaterials.addEventListener("click", function () {
      track("shindan_fiore_materials_guide_click");
    });
    var areaBooking = document.getElementById("shindan-area-booking-guide");
    if (areaBooking) areaBooking.addEventListener("click", function () {
      track("shindan_area_booking_guide_click");
    });
    var planGuide = document.getElementById("shindan-plan-guide");
    if (planGuide) planGuide.addEventListener("click", function () {
      track("shindan_plan_guide_click");
    });
    var bridalnetTrial = document.getElementById("shindan-bridalnet-trial");
    if (bridalnetTrial) bridalnetTrial.addEventListener("click", function () {
      track("shindan_bridalnet_trial_guide_click");
    });
    var onlineGuide = document.getElementById("shindan-online-guide");
    if (onlineGuide) onlineGuide.addEventListener("click", function () {
      track("shindan_online_guide_click");
    });
    var partyGuide = document.getElementById("shindan-party-guide");
    if (partyGuide) partyGuide.addEventListener("click", function () {
      track("shindan_party_guide_click");
    });
    var onlineBooking = document.getElementById("shindan-online-booking");
    if (onlineBooking) onlineBooking.addEventListener("click", function () {
      track("shindan_online_booking_click");
    });
    var localBooking = document.getElementById("shindan-local-booking");
    if (localBooking) localBooking.addEventListener("click", function () {
      track("shindan_local_booking_click");
      if (useOnlineGuide) track("shindan_local_zoom_guide_click");
    });
    Array.prototype.forEach.call(app.querySelectorAll('[data-review-step]'), function (button) {
      button.addEventListener("click", function () {
        state.step = Number(button.getAttribute("data-review-step"));
        render(true);
      });
    });
    document.getElementById("shindan-retry").addEventListener("click", function () {
      state = { step: 0, answers: [], started: false, completed: false };
      render(true);
    });
    document.getElementById("shindan-share").addEventListener("click", function () {
      var text = "私の婚活タイプは「" + primary.title + "」でした🧠\n行動心理学でわかる婚活タイプ診断はこちら→";
      var canonical = document.querySelector('link[rel="canonical"]');
      var url = new URL(canonical ? canonical.href : window.location.origin + window.location.pathname);
      url.search = 'utm_source=x&utm_medium=social&utm_campaign=shindan_share';
      var shareUrl = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url.href);
      window.open(shareUrl, "_blank", "noopener");
    });
  }

  render();
})();
</script>

<script>
(function(){
  var toggle=document.querySelector('.page-shindan .nav-toggle');
  var nav=document.getElementById('main-navigation');
  if(!toggle||!nav)return;
  var header=toggle.closest('header');
  var label=toggle.querySelector('strong');
  function labelState(){var open=toggle.getAttribute('aria-expanded')==='true';label.textContent=open?'閉じる':'メニュー';toggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');}
  function close(focus){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');labelState();if(focus)toggle.focus();}
  new MutationObserver(labelState).observe(toggle,{attributes:true,attributeFilter:['aria-expanded']});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('is-open')){e.preventDefault();close(true);}});
  document.addEventListener('click',function(e){if(nav.classList.contains('is-open')&&!header.contains(e.target))close(false);});
  header.addEventListener('focusout',function(e){if(nav.classList.contains('is-open')&&e.relatedTarget&&!header.contains(e.relatedTarget))close(false);});
  var entry=nav.querySelector('.nav-cta');
  if(entry)entry.addEventListener('click',function(e){var heading=document.querySelector('#shindan-app h2');if(heading){e.preventDefault();close(false);heading.focus({preventScroll:true});document.getElementById('shindan-app').scrollIntoView({block:'start'});}});
})();
</script>
