export const ja = {
  meta: {
    title: 'Magic Notebook - シンプルで使いやすい、現代的なテキストエディタ',
    desc: 'メモ、記事、ドキュメントを書くためのシンプルなアプリ',
  },
  hero: {
    orbitLinks: {
      link01: '新しくなったミニノート',
      link02: 'コンパクトなインターフェース',
      link03: '開いているドキュメントの新しい一覧',
      link04: 'フローティング書式ツールバー',
    },
    eyebrow: 'テキストエディタ',
    title: '自分の言葉で。もっと自然に書く',
    desc: 'ただ書きたい人のための、心地よいエディタです。 <span class="text-brand">✔︎</span> ごちゃごちゃしたUIなし。 <span class="text-brand">✔︎</span> 複雑な仕組みなし。 <span class="text-brand">✔︎</span> クラウドサービスなし。フォルダを開いて、そのまま書き始めるだけ。',
    alt: 'AIアシスタントのアンナ',
    linkPrimary: 'ダウンロード',
    linkSecondary: '動画を見る',
    linkSecondaryPlaceholder: 'エディタは無料、そして',
    linkSecondaryComingSoon: '5月15日リリース',
  },
  carousel: {
    labels: {
      aria: '機能一覧',
      counter: 'スライド:',
      goTo: 'スライドへ移動',
      next: '次のスライド',
      pagination: 'スライドナビゲーション',
      prev: '前のスライド',
    },

    slide01: {
      title: '書くことに集中。ソフトの勉強はいりません',
      desc: 'メモ、記事、ドキュメントのためのシンプルなテキストエディタ。',
    },
    slide02: {
      title: 'フォルダを開けば、すぐに書き始められる',
      desc: '登録不要、設定不要、複雑な仕組みもありません。',
    },
    slide03: {
      title: '書式設定も、とても簡単',
      desc: '見出し、リスト、表、リンク、画像まで、すべてすぐ使えます。',
    },
    slide04: {
      title: 'あなたの文章は、普通のファイル',
      desc: 'DOCX、Markdown、TXTをいつものフォルダで管理できます。',
    },
    slide05: {
      title: '自分好みにカスタマイズ',
      desc: 'ライト / ダークテーマ、UI言語、開発者モードに対応。',
    },
    slide06: {
      title: '自動保存で安心',
      desc: '変更は自動で保存されるので、書いた内容が消える心配はありません。',
    },
  },
  why: {
    title: 'なぜ作ったのか？',
    list: [
      'オンラインエディタは、文章をクラウドに保存することを前提にしています。',
      'Wordは、レイアウトや印刷機能が多すぎます（今それ、本当に必要でしょうか？）',
      'ノートアプリや知識管理ツールは、Markdownやデータベースの理解を求めてきます。',
      'そして、もしAIがすべてを書いてしまえば、人間にとって大切な「自分の考えを言葉にする力」が少しずつ失われていきます。',
    ],
    offer:
      'Magic Notebookは、そのためのシンプルな代替です。学習不要ですぐ始められます：<strong>フォルダを開く</strong> → <strong>ファイルを作る</strong> → <strong>書く</strong>。',
    alt: 'ベッドに横になりながらノートPCで文章を書く女性',
  },
  features: {
    title: '何が入っている？',
    desc: 'インストール後すぐ使える機能',
    product: {
      title: 'ちょっと特別なテキストエディタ',
      list: [
        '高速で軽量',
        'すっきりした使いやすいUI',
        'DOCX（Microsoft Word）、Markdown、TXTなど、普通のファイル形式に対応',
        '自動保存。',
      ],
    },
    audience: {
      title: 'たくさん書く人のために',
      desc: 'ブロガー、マーケター、コピーライター、ジャーナリスト、学生、作家。そして、シンプルで快適な文章ツールを求めるすべての人へ。',
    },
  },
  cta: {
    title: 'さあ、書き始めましょう。アプリは無料です',
    supportPrefix: 'もし応援したくなったら、',
    support: 'いつでも大歓迎です ✨',
  },
  tadaTodo: {
    title: '誰が作っているのか、そしてこれから',
    vladimir: {
      title: 'Magic Notebookは、一人の独立開発者によって作られています。 ',
      desc: '「ただ快適に書けるアプリ」が欲しかったことが始まりでした。チームも投資もありません。でも、たくさんの思いを込めています。',
      alt: 'Magic Notebook開発者、ウラジーミル',
    },
    anna: {
      title: '今後の予定： ',
      list: [
        '👩🏻 AIアシスタント。 ',
        '🏷️ タグ、内部リンク、お気に入り、ブックマークなどの知識整理ツール。 ',
        '👨🏻‍💻👩‍💻 コラボレーション機能とバージョン管理。',
      ],
      alt: 'Magic NotebookのAIアシスタント、アンナ',
    },
  },
  comparison: {
    title: '比べてみると違いがわかる',
    desc: 'どのアプリにも、それぞれ良さがあります',
    caption: 'Magic Notebook、Word、Google Docs、Notion の比較',
    features: {
      th: '項目',
      cleanInterface: 'シンプルで軽いUI',
      realFiles: '普通のファイルを扱える',
      noCloud: 'クラウド不要',
      longTexts: '長文執筆向き',
      price: '価格',
    },
    download: 'ダウンロード',
    downloadApp: 'アプリをダウンロード',
    prices: {
      free: '無料',
      word: '約$6〜10/月',
      notion: '$0〜15/月',
    },
  },
} as const;
