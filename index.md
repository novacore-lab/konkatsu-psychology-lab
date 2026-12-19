---
layout: default
main_class: shindan-main marriage-home-main
body_class: page-shindan
brand_home: true
description: "婚活サービス選びを心理学の視点で整理。無料の婚活タイプ診断と、目的別の記事から、自分に合う進め方を見つけましょう。"
---
{% assign consultation_guide = site.posts | where_exp: "post", "post.path contains 'kekkonsodanjo-shiryoseikyu-hikaku'" | first %}
{% assign partner_guide = site.posts | where_exp: "post", "post.path contains 'partner-agent-kuchikomi-hyouban'" | first %}
<div class="editorial-home">
  <div class="home-disclosure">【PR】当サイトにはアフィリエイト広告が含まれます。</div>
  {% include marriage-quiz.html home=true %}
  <p class="quiz-home-guide"><a class="text-link" href="#latest-articles">婚活ガイド・記事一覧を見る</a>{% if consultation_guide %}<a class="text-link" href="{{ consultation_guide.url | relative_url }}?entry=home#consultation-options">結婚相談所の料金と無料相談を確認する</a>{% endif %}</p>
  <nav class="topic-nav" aria-label="カテゴリーから探す">
    <a href="{{ '/category/matching-app/' | relative_url }}"><span class="topic-number">01</span><strong>アプリを選ぶ</strong><span>目的・使い方から比較</span><b aria-hidden="true">↗</b></a>
    <a href="{{ '/category/kekkon-sodanjo/' | relative_url }}"><span class="topic-number">02</span><strong>相談所を選ぶ</strong><span>料金とサポートを知る</span><b aria-hidden="true">↗</b></a>
    <a href="{{ '/category/zokusei-tokka/' | relative_url }}"><span class="topic-number">03</span><strong>自分に合う婚活</strong><span>年齢・暮らし・価値観から</span><b aria-hidden="true">↗</b></a>
    <a href="{{ '/category/nayami-shinri/' | relative_url }}"><span class="topic-number">04</span><strong>悩みと心理</strong><span>疲れや迷いを整理する</span><b aria-hidden="true">↗</b></a>
  </nav>
  <section class="editorial-articles" id="latest-articles">
    <div class="section-title"><div><p class="eyebrow">JOURNAL</p><h2>選ぶ前に、読んでおきたいこと。</h2></div><span>婚活のヒントを、ひとつずつ。</span></div>
    <ul class="post-list">
    {% for post in site.posts %}
      <li><a class="thumb" href="{{ post.url | relative_url }}" tabindex="-1" aria-hidden="true"><img src="{{ post.image | relative_url }}" alt="" loading="lazy" width="1200" height="630"></a><div class="post-list-body"><div>{% for cat in post.categories %}<span class="tag" data-cat="{{ cat }}">{{ cat }}</span>{% endfor %}</div><a class="title" href="{{ post.url | relative_url }}">{{ post.title }}</a><div class="article-meta"><time>{{ post.date | date: "%Y.%m.%d" }}</time><span aria-hidden="true">↗</span></div></div></li>
    {% endfor %}
    </ul>
  </section>
  <section class="editorial-diagnosis">
    <div><p class="eyebrow">FIND YOUR OWN WAY</p><h2>まずは、自分を知るところから。</h2><p>5つの質問で、婚活スタイルの傾向を整理。<br>あなたに合う進め方を考えるヒントが見つかります。</p></div>
    <div>
      <a class="primary-link" href="#shindan-app">ページ上部の無料診断へ戻る</a>
      <p class="hero-caption">登録不要・約30秒</p>
      {% if partner_guide %}<p class="hero-caption"><a class="text-link" href="{{ partner_guide.url | relative_url }}?entry=home#partner-eq">20問の婚活EQ診断の対象と申込手順（PR）</a></p>{% endif %}
    </div>
  </section>
  <section class="editorial-about"><p class="eyebrow">ABOUT THE LAB</p><h2>納得して選ぶ、そのためのメディア。</h2><p>料金や評判だけで決める前に、「なぜ気になるのか」を考える。<br>婚活心理ラボは、心理学の視点を手がかりに、あなた自身の判断を支えます。</p><a class="text-link" href="{{ '/about/' | relative_url }}">私たちの考え方 <span aria-hidden="true">↗</span></a></section>
</div>

<style>
.quiz-entry--home{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr);align-items:start;gap:clamp(14px,3vw,38px);margin-block:8px 16px}
.quiz-entry--home .shindan-hero{border-radius:20px;align-content:center;min-height:290px}
.quiz-entry--home .shindan-hero-inner{padding:clamp(24px,5vw,56px);text-align:left}
.quiz-entry--home .shindan-hero-inner h1{font-size:clamp(26px,4.45vw,46px);letter-spacing:-.035em}
.quiz-entry--home .shindan-hero-lead{margin:0}
.quiz-entry--home .shindan-wrap{width:100%;min-width:0;max-width:none;margin:0;padding:0}
.quiz-entry--home .shindan-card{max-width:100%;border-radius:20px}
.quiz-home-guide{display:flex;gap:8px 20px;flex-wrap:wrap;margin:0 0 24px}
.quiz-home-guide a{min-height:44px;display:inline-flex;align-items:center}
@media(max-width:900px){
  .quiz-entry--home{grid-template-columns:minmax(0,1fr);gap:10px}
  .quiz-entry--home .shindan-hero{min-height:0;border-radius:14px}
  .quiz-entry--home .shindan-hero-inner{padding:16px 17px 18px}
  .quiz-entry--home .shindan-hero-inner h1{font-size:clamp(23px,5.9vw,32px);margin-bottom:7px}
  .quiz-entry--home .shindan-hero-inner h1 br{display:none}
  .quiz-entry--home .shindan-card{border-radius:14px}
}

.page-shindan .editorial-home .quiz-entry--home{gap:clamp(14px,3vw,28px)}
.quiz-entry--home .shindan-hero{min-height:270px}
.quiz-entry--home .shindan-hero-inner h1{line-height:1.2;margin-block:.36em}
.quiz-entry--home .quiz-dialogue-motif{inset-inline-end:12px;inset-block-end:2px}
.page-shindan .home-disclosure{display:inline-block;margin-bottom:.3rem;color:#48576a;background:transparent}
.page-shindan .editorial-home .section-title{border-top:1px solid #ddd6c8;padding-top:1.15rem}
.page-shindan .editorial-home .section-title h2{font-family:"Noto Serif JP","Yu Mincho",serif;letter-spacing:.025em}
.page-shindan .editorial-home .section-title .eyebrow{color:#795e2e;font-weight:700}
.page-shindan .editorial-home .post-list>li{border:1px solid #e4ded0;border-radius:12px;background:#fffdf8;overflow:hidden;min-width:0;box-shadow:0 4px 14px #17283b08}
.page-shindan .editorial-home .post-list .thumb{display:block;overflow:hidden;aspect-ratio:1200/630}
.page-shindan .editorial-home .post-list .thumb img{display:block;width:100%;height:100%;object-fit:cover}
.page-shindan .editorial-home .post-list .post-list-body{padding:.82rem;min-width:0}
.page-shindan .editorial-home .post-list a.title{color:#142437;font-weight:700;line-height:1.52;overflow-wrap:anywhere}
.page-shindan .editorial-home .post-list a.title:focus-visible{outline:2px solid #3e5976;outline-offset:3px}
.page-shindan .editorial-home .post-list .article-meta{color:#4f5d6d}
@media(max-width:900px){.quiz-entry--home .shindan-hero{min-height:0}}
@media(max-width:600px){.page-shindan .editorial-home .post-list{grid-template-columns:minmax(0,1fr);gap:.85rem}}
.page-shindan .site-main.marriage-home-main{max-width:1110px}
.page-shindan .marriage-home-main .editorial-home{padding-inline:clamp(0px,1.4vw,18px)}
.quiz-entry--home .shindan-hero-inner{padding-inline:clamp(22px,3.3vw,45px)}
.quiz-entry--home .shindan-hero-inner h1{font-size:clamp(28px,3.2vw,43px);text-wrap:initial}
@media(max-width:900px){.quiz-entry--home .shindan-hero-inner{padding-inline:17px}.quiz-entry--home .shindan-hero-inner h1{font-size:clamp(24px,5.5vw,32px)}}
</style>
