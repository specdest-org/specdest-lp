import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import { trackEvent, trackPageView } from './analytics';
import { resourceArticles } from './content/resourceArticles';

export const solutionItems = [
  { slug: 'ai-technology', title: 'AI・テクノロジー活用支援' },
  { slug: 'automation', title: '業務改善・自動化' },
  { slug: 'product-development', title: 'デジタルプロダクト開発' },
  { slug: 'business-systems', title: '業務システム開発' },
  { slug: 'poc-rd', title: 'PoC・R&D' },
  { slug: 'system-improvement', title: '既存システム改善' },
];
export const challengeItems = [
  { slug: 'ai-adoption', title: 'AIを業務に活用したい' },
  { slug: 'reduce-manual-work', title: '手作業を減らしたい' },
  { slug: 'launch-service', title: '新しいサービスを立ち上げたい' },
  { slug: 'improve-existing-system', title: '既存システムを改善したい' },
  { slug: 'technology-selection', title: '技術選定から相談したい' },
  { slug: 'shape-an-idea', title: 'アイデアを形にしたい' },
];
export const caseItems = [
  { slug: 'workflow-platform', title: 'Workflow Management Platform' },
  { slug: 'dog-face-recognition-ai', title: 'Dog Face Recognition AI' },
  { slug: 'content-optimization', title: 'Web/App Content Optimization Tool' },
  { slug: 'ai-chatbot', title: '既存Webプロダクトへの生成AIチャットボット組み込み' },
  { slug: 'ecommerce-platform', title: 'E-Commerce Platform' },
  { slug: 'ios-search-ads-optimization', title: 'iOS Search Ads 運用最適化' },
  { slug: 'advanced-rd-poc', title: '先端技術・R&D実証実験' },
  { slug: 'shift-scheduling-system', title: 'Shift Scheduling System' },
  { slug: 'line-chat-automation', title: 'LINEのやり取りと後続業務をつなぐ自動化' },
  { slug: 'video-cv-platform', title: '動画CV Platform' },
  { slug: 'stroller-sharing', title: 'ベビーカーシェアリング' },
  { slug: 'medical-shift-management', title: '医療法人シフト管理' },
];

const caseMenuItems = [
  { slug: 'dog-face-recognition-ai', title: '犬の顔認識AI' },
  { slug: 'advanced-rd-poc', title: '先端技術・R&D実証実験' },
  { slug: 'medical-shift-management', title: '医療法人シフト管理' },
  { slug: 'line-chat-automation', title: 'LINE業務自動化' },
  { slug: 'workflow-platform', title: 'ワークフロー管理プラットフォーム' },
  { slug: 'ecommerce-platform', title: 'ECプラットフォーム' },
  { slug: 'stroller-sharing', title: 'ベビーカーシェアリング' },
];

const caseCategories: Record<string,string> = {
  'workflow-platform':'Platform / SaaS',
  'dog-face-recognition-ai':'AI / Computer Vision',
  'content-optimization':'Optimization / Web & App',
  'ai-chatbot':'Generative AI / Product',
  'ecommerce-platform':'E-Commerce / Platform',
  'ios-search-ads-optimization':'Optimization / Recommendation',
  'advanced-rd-poc':'AI / OCR / IoT / R&D',
  'shift-scheduling-system':'Scheduling / Business System',
  'line-chat-automation':'Automation / Messaging',
  'video-cv-platform':'Recruitment / Video Platform',
  'stroller-sharing':'IoT / Mobile / Sharing',
  'medical-shift-management':'Healthcare / Business System',
};
export const companyItems = [
  { slug: '', title: 'Specdestについて' },
  { slug: 'philosophy', title: 'Philosophy / Vision' },
  { slug: 'profile', title: '会社概要' },
];

export const insightItems = [
  ...resourceArticles.map(({slug,title,category})=>({slug,title,category})),
  { slug: 'how-to-choose-system-development-company', title: 'システム開発会社の選び方', category: '発注準備' },
  { slug: 'system-development-before-starting', title: 'システム開発を始める前に考えること', category: '発注準備' },
  { slug: 'business-system-failure-reasons', title: '業務システム開発で失敗する理由', category: '業務システム' },
  { slug: 'excel-to-business-system', title: 'Excel管理をシステム化するタイミング', category: '業務システム' },
  { slug: 'generative-ai-business-introduction', title: '生成AIを業務に導入する方法', category: 'AI活用' },
  { slug: 'ai-poc-before-development', title: 'AI PoCを本開発につなげる進め方', category: 'AI活用' },
  { slug: 'business-automation-checklist', title: '業務自動化の前に確認するチェックリスト', category: '業務改善' },
  { slug: 'mvp-development-planning', title: 'MVP開発で最初に決めること', category: '新規事業' },
  { slug: 'legacy-system-modernization', title: '既存システム改善とリニューアルの判断基準', category: '既存改善' },
  { slug: 'system-requirements-before-rfp', title: 'RFP・要件定義前に整理すべきこと', category: '発注準備' },
];

const siteImages: Record<string,string> = {
  solutions:'/images/solutions/overview.webp',
  challenges:'/images/challenges/overview.webp',
  cases:'/images/cases/overview.webp',
  company:'/images/company/company-overview.webp',
  contact:'/images/contact/contact-office.webp',
  'ai-technology':'/images/solutions/ai-technology.webp',
  automation:'/images/solutions/automation.webp',
  'product-development':'/images/solutions/product-development.webp',
  'business-systems':'/images/solutions/business-systems.webp',
  'poc-rd':'/images/solutions/poc-rd.webp',
  'system-improvement':'/images/solutions/system-improvement.webp',
  'ai-adoption':'/images/challenges/ai-adoption.webp',
  'reduce-manual-work':'/images/challenges/reduce-manual-work.webp',
  'launch-service':'/images/challenges/launch-service.webp',
  'improve-existing-system':'/images/challenges/improve-existing-system.webp',
  'technology-selection':'/images/challenges/technology-selection.webp',
  'shape-an-idea':'/images/challenges/shape-an-idea.webp',
  'workflow-platform':'/images/cases/workflow-platform.webp',
  'dog-face-recognition-ai':'/images/cases/dog-face-recognition-ai.webp',
  'content-optimization':'/images/cases/content-optimization.webp',
  'ai-chatbot':'/images/cases/ai-chatbot.webp',
  'ecommerce-platform':'/images/cases/ecommerce-platform.webp',
  'ios-search-ads-optimization':'/images/cases/ios-search-ads-optimization.webp',
  'advanced-rd-poc':'/images/cases/advanced-rd-poc.webp',
  'shift-scheduling-system':'/images/cases/shift-scheduling-system.jpg',
  'line-chat-automation':'/images/cases/line-chat-automation.jpg',
  'video-cv-platform':'/images/cases/video-cv-platform.webp',
  'stroller-sharing':'/images/cases/stroller-sharing.webp',
  'medical-shift-management':'/images/cases/medical-shift-management.jpg',
  'company-about':'/images/company/about.jpg',
  'company-philosophy':'/images/company/philosophy.webp',
  'company-profile':'/images/company/profile.webp',
  approach:'/images/approach/project-flow.webp',
};

const solutions = solutionItems.map((item) => item.title);
const challenges = challengeItems.map((item) => item.title);

const baseRoutes = [
  { path: '/', title: 'システム開発・AIコンサルティング | Specdest株式会社', description: 'Specdest株式会社は、システム開発とAIコンサルティングを通じて企業の課題解決を支援します。業務システム開発、生成AI導入支援、業務自動化、PoCから設計・実装・継続改善まで一貫して対応します。' },
  { path: '/solutions', title: 'ソリューション | Specdest', description: 'Specdestのソリューション一覧です。AI活用、業務改善・自動化、業務システム開発、Webシステム開発、MVP開発、PoC・R&D、既存システム改善を、課題整理から実装・継続改善まで支援します。' },
  { path: '/challenges', title: '課題から探す | Specdest', description: 'AIを業務に活用したい、手作業を減らしたい、新規サービスを立ち上げたい、既存システムを改善したいなど、日本企業の課題から必要な技術、開発方法、進め方を整理します。' },
  { path: '/cases', title: '導入事例 | Specdest', description: 'AI開発、業務プラットフォーム、Webシステム、アプリ、EC、R&Dなど、Specdestが支援した開発・技術支援事例を紹介します。課題、取り組み、開発内容を整理しています。' },
  { path: '/insights', title: '企業のAI導入・業務自動化の実務ガイド | Specdest', description: '企業向けの生成AI導入FAQ、業務自動化FAQ、導入フロー、LINE連携の設計ノート。システム開発やExcel業務改善の記事とあわせて、導入前の判断材料を探せます。' },
  { path: '/approach', title: 'ご支援の進め方 | Specdest', description: '課題整理、技術選定、PoC・技術検証、設計・開発、運用・継続改善まで、Specdestのプロジェクトの進め方をご紹介します。要件が固まる前の相談から支援できます。' },
  { path: '/company', title: '会社情報 | Specdest', description: 'Specdest株式会社は、事業課題の整理、技術選定、AI活用、業務改善、システム開発、継続改善まで支援する日本のテクノロジーパートナーです。会社概要と考え方をご紹介します。' },
  { path: '/contact', title: '無料相談・お問い合わせ | Specdest', description: '業務システム開発、AI業務自動化、Webシステム開発、MVP開発、PoC・R&D、既存システム改善についてSpecdestへ無料相談できます。要件が固まっていない段階でもご相談ください。' },
  { path: '/privacy', title: 'プライバシーポリシー | Specdest', description: 'Specdest株式会社のプライバシーポリシーです。個人情報の取得、利用目的、安全管理、Google Analytics等についてご案内します。' },
  { path: '/terms', title: 'サイト利用規約 | Specdest', description: 'Specdest株式会社が運営するWebサイトの利用条件、知的財産権、免責事項等について定めたサイト利用規約です。' },
  { path: '/services/business-system-development', title: 'システム開発・業務システム受託開発 | Specdest株式会社', description: 'システム開発会社をお探しの企業へ。Specdestは業務システムの受託開発を、業務分析・要件定義・設計・開発・既存システム連携・運用改善まで支援します。管理、予約、在庫、ワークフローなどの開発事例をご紹介します。' },
  { path: '/services/ai-automation-development', title: 'AIコンサルティング・AI導入支援 | Specdest株式会社', description: '企業向けAIコンサルティング・生成AI導入支援。Specdestは業務の適用領域の整理、既存ツールと独自開発の比較、PoC・効果検証からAI機能開発・業務自動化・運用改善まで一貫して支援します。' },
  { path: '/services/web-system-development', title: 'Webシステム開発会社 | Specdest', description: 'Webシステム開発、業務Webアプリ、管理画面、外部サービス連携、運用改善まで、日本企業の業務と事業課題に合わせて支援します。構想整理から継続改善まで一貫して対応します。' },
  { path: '/services/mvp-development', title: 'MVP開発・新規サービス開発 | Specdest', description: 'MVP開発、新規サービス開発、デジタルプロダクト開発を、構想整理、要件整理、技術選定、本番開発、継続改善まで支援します。小さく検証しながら事業化を進めます。' },
  ];
const solutionSeoDescriptions: Record<string,string> = {
  'ai-technology': 'AI・テクノロジー活用支援について、生成AI、AI機能開発、PoC、Computer Vision、OCR、業務システムへのAI組み込みなど、課題整理から実装・改善まで支援します。',
  automation: '業務改善・自動化について、手作業、Excel管理、確認作業、社内ワークフローを整理し、SaaS連携、API連携、業務システム開発、AI活用を組み合わせて改善します。',
  'product-development': 'デジタルプロダクト開発について、新規サービス、MVP、Webアプリ、モバイルアプリ、管理画面、外部連携を、構想整理から開発・継続改善まで支援します。',
  'business-systems': '業務システム開発について、予約、在庫、顧客管理、ワークフロー、管理画面、社内業務の一元管理など、現場業務に合わせたシステムを設計・開発します。',
  'poc-rd': 'PoC・R&Dについて、AI、画像認識、OCR、IoT、外部サービス連携など、技術的不確実性が高いテーマを小さく検証し、本格開発の判断材料を整理します。',
  'system-improvement': '既存システム改善について、古くなったWebシステム、使いにくい管理画面、属人化した運用、外部連携不足などを整理し、段階的な改善を支援します。',
};

const challengeSeoDescriptions: Record<string,string> = {
  'ai-adoption': 'AIを業務に活用したい企業向けに、生成AI、LLM、AIチャットボット、検索、要約、OCR、画像認識などの使いどころを整理し、PoCから実装まで支援します。',
  'reduce-manual-work': '手作業を減らしたい企業向けに、Excel管理、紙業務、確認作業、転記、集計、社内ワークフローを整理し、業務システム化や自動化の進め方を提案します。',
  'launch-service': '新しいサービスを立ち上げたい企業向けに、アイデア整理、MVP開発、Webシステム、モバイルアプリ、管理画面、PoCを組み合わせてサービス化を支援します。',
  'improve-existing-system': '既存システムを改善したい企業向けに、古い画面、運用負荷、外部連携不足、保守性の問題を整理し、段階的なリニューアルと継続改善を支援します。',
  'technology-selection': '技術選定から相談したい企業向けに、SaaS利用、独自開発、AI活用、API連携、既存システム改善などの選択肢を比較し、実装方針を整理します。',
  'shape-an-idea': 'アイデアを形にしたい企業向けに、要件が固まっていない段階から相談でき、課題整理、プロトタイプ、MVP、PoC、本番開発まで段階的に支援します。',
};

const caseSeoDescriptions: Record<string,string> = {
  'workflow-platform': 'Workflow Management Platformの導入事例です。スタートアップの業務プラットフォーム開発を、プロダクト改善、ワークフロー設計、管理機能開発の面から継続的に支援しています。',
  'dog-face-recognition-ai': 'Dog Face Recognition AIの導入事例です。Computer Vision、画像認識、AIモデル活用を含むR&Dから実装まで、日本のスタートアップ向けに技術開発を支援しました。',
  'content-optimization': 'Web/App Content Optimization Toolの導入事例です。上場企業との長期協業により、Web・アプリ運用を支える最適化ツールと継続的なプロダクト改善を支援しています。',
  'ai-chatbot': '既存Webプロダクトに生成AIチャットボットを組み込む開発事例。AIに渡す情報、既存機能との接続、利用者への回答の見せ方をクライアントと設計しました。',
  'ecommerce-platform': 'E-Commerce Platformの導入事例です。EC、商品管理、マスターデータ、管理画面など、事業運営を支えるWebシステム・プラットフォーム開発を支援しています。',
  'ios-search-ads-optimization': 'iOS Search Adsの運用最適化に関する開発事例です。広告運用データを活用した最適化・推薦領域のシステム開発を支援しました。',
  'advanced-rd-poc': 'AI、OpenCV、OCR、IoTなどを活用した先端技術・R&D実証実験の事例です。技術検証からプロトタイプ開発まで支援しました。',
  'shift-scheduling-system': 'シフト作成・管理業務を支えるShift Scheduling Systemの開発事例です。複雑な勤務条件を扱う業務システムを構築しました。',
  'line-chat-automation': 'LINEで受け付けた内容を後続のシステム処理につなぐ業務自動化事例。利用者の操作を変えず、確認・転記・処理の手作業を減らすことを目指しました。',
  'video-cv-platform': '動画CV Platformの開発事例です。動画を活用した採用・プロフィール領域のデジタルプロダクト開発を支援しました。',
  'stroller-sharing': 'ベビーカーシェアリングサービスの開発事例です。モバイル、決済、IoT・物理デバイス連携を含むサービス基盤を開発しました。',
  'medical-shift-management': '医療法人向けシフト管理システムの開発事例です。医療現場の勤務管理を支える業務システムを構築しました。',
};

const companySeoDescriptions: Record<string,string> = {
  about: 'Specdestについて。業務システム開発、AI活用、Webシステム開発、MVP開発、PoC・R&Dを通じて、日本企業の課題整理から実装・改善まで支援する会社です。',
  philosophy: 'SpecdestのPhilosophy / Visionです。Technology is a means, not the objective. 技術を目的ではなく、事業と業務を前進させるための手段として考えます。',
  profile: 'Specdest株式会社の会社概要です。所在地、連絡先、Webサイト、事業内容など、業務システム開発・AI活用支援を行う会社の基本情報を掲載しています。',
};

// GSC-informed snippets for existing articles with meaningful search impressions.
const insightSeoDescriptions: Record<string,string> = {
  ...Object.fromEntries(resourceArticles.map(({slug,summary})=>[slug,summary])),
  'how-to-choose-system-development-company': 'システム開発会社の選び方を企業の発注担当者向けに解説。要件が未確定でも相談できるか、SaaSとの比較、見積もりの前提、開発後の保守・改善体制など、依頼前に確認すべきポイントを整理します。',
  'excel-to-business-system': 'Excel業務をシステム化するタイミングとは。複数人での更新、集計・転記、権限管理、データの一元化など、Excelを残す範囲と業務システムに移す範囲を考える判断基準を紹介します。',
  'generative-ai-business-introduction': '企業の生成AI導入を、対象業務の選定からPoC、精度評価、データ管理、既存システム連携まで解説。ツール導入だけで終わらず、実際の業務で活用するための進め方を整理します。',
  'ai-poc-before-development': 'AI PoCを本開発につなげるために、評価指標、データ条件、利用者と運用フロー、導入判断の基準を整理。生成AIや画像認識などを小さく検証する際の考え方を解説します。',
};

// The December 4 release record confirms the initial publication of all 15 resources.
const insightDates = new Map<string, { publishedAt?: string; updatedAt?: string }>(
  resourceArticles.map(({slug,publishedAt,updatedAt}) => [slug,{publishedAt, updatedAt}]),
);
// Legacy dates use JST Git history as the owner-approved publication proxy.
// First content: c14bf92, afb2358, f4bb98f; last body revision: 2e5a316.
for (const slug of [
  'how-to-choose-system-development-company',
  'system-development-before-starting',
  'business-system-failure-reasons',
  'excel-to-business-system',
  'generative-ai-business-introduction',
  'ai-poc-before-development',
  'business-automation-checklist',
  'mvp-development-planning',
  'legacy-system-modernization',
  'system-requirements-before-rfp',
]) {
  insightDates.set(slug, {publishedAt: '2026-08-20', updatedAt: '2026-08-20'});
}

const detailRoutes = [
  ...solutionItems.map((item) => ({ path: `/solutions/${item.slug}`, title: `${item.title} | Specdest`, description: solutionSeoDescriptions[item.slug] })),
  ...challengeItems.map((item) => ({ path: `/challenges/${item.slug}`, title: `${item.title} | Specdest`, description: challengeSeoDescriptions[item.slug] })),
  ...caseItems.map((item) => ({ path: `/cases/${item.slug}`, title: `${item.title} | 導入事例 | Specdest`, description: caseSeoDescriptions[item.slug] })),
  ...insightItems.map((item) => ({ path: `/insights/${item.slug}`, title: `${item.title} | システム開発・AI活用記事 | Specdest`, ...insightDates.get(item.slug), description: insightSeoDescriptions[item.slug] ?? `${item.title}。システム開発・AI活用・業務改善の発注前に確認すべき実務ポイントを日本企業向けに整理します。` })),
  ...companyItems.filter((item)=>item.slug).map((item) => ({ path: `/company/${item.slug}`, title: `${item.title} | Specdest`, description: companySeoDescriptions[item.slug] })),
];
export const siteRoutes = [...baseRoutes, ...detailRoutes];

function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = siteRoutes.find((route) => route.path === pathname) ?? siteRoutes[0];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    trackPageView(pathname, meta.title);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' }));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
}

function Header() {
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);
  const closeMenu = () => {
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };
  const toggleMobileSection = (section: string) => setMobileSection((current) => current === section ? null : section);
  const menus = useMemo(() => ({
    challenges: {
      title: '「何を作るか」より、「何を良くしたいか」から。',
      body: '要件が固まっていなくても、事業や業務の課題から整理します。',
      base: '/challenges',
      groups: [{ label: 'Business Challenges', links: challengeItems }],
    },
    solutions: {
      title: 'テクノロジーを、事業の前進につなげる。',
      body: 'AI、自動化、プロダクト、業務システム。手段ではなく目的から選びます。',
      base: '/solutions',
      groups: [
        { label: 'AI・テクノロジー活用', links: solutionItems.filter((x) => ['ai-technology','poc-rd'].includes(x.slug)) },
        { label: '業務改善', links: solutionItems.filter((x) => ['automation','system-improvement'].includes(x.slug)) },
        { label: 'プロダクト・システム開発', links: solutionItems.filter((x) => ['product-development','business-systems'].includes(x.slug)) },
      ],
    },
    cases: {
      title: '実際の課題に、技術で応える。',
      body: 'AI・R&DからSaaS、業務システム、ECまで、公開可能な事例をご紹介します。',
      base: '/cases',
      groups: [
        { label: 'AI・R&D', links: caseMenuItems.filter((x) => ['dog-face-recognition-ai','advanced-rd-poc'].includes(x.slug)) },
        { label: '業務システム・自動化', links: caseMenuItems.filter((x) => ['medical-shift-management','line-chat-automation'].includes(x.slug)) },
        { label: 'プロダクト開発', links: caseMenuItems.filter((x) => ['workflow-platform','ecommerce-platform','stroller-sharing'].includes(x.slug)) },
      ],
    },
    insights: {
      title: '発注前に、判断材料を整理する。',
      body: 'システム開発、AI活用、業務改善について、相談前に読める実務記事です。',
      base: '/insights',
      groups: [
        { label: '発注準備', links: insightItems.filter((x) => ['how-to-choose-system-development-company','system-development-before-starting','system-requirements-before-rfp'].includes(x.slug)) },
        { label: '業務システム・改善', links: insightItems.filter((x) => ['business-system-failure-reasons','excel-to-business-system','business-automation-checklist','legacy-system-modernization'].includes(x.slug)) },
        { label: 'AI・MVP', links: insightItems.filter((x) => ['generative-ai-business-introduction','ai-poc-before-development','mvp-development-planning'].includes(x.slug)) },
      ],
    },
    company: {
      title: 'Better, through technology.',
      body: '可能性を広げ、より良い未来へ。Specdestの考え方と会社情報をご紹介します。',
      base: '/company',
      groups: [{ label: 'About Specdest', links: companyItems }],
    },
  }), []);
  const current = menu ? menus[menu as keyof typeof menus] : null;
  return <header className="site-header" onMouseLeave={() => setMenu(null)}>
    <div className="header-inner">
      <Link className="logo" to="/" onClick={closeMenu}>Specdest</Link>
      <nav className="nav" aria-label="Primary">
        <Link onMouseEnter={() => setMenu('challenges')} onFocus={() => setMenu('challenges')} onClick={closeMenu} to="/challenges">課題から探す</Link>
        <Link onMouseEnter={() => setMenu('solutions')} onFocus={() => setMenu('solutions')} onClick={closeMenu} to="/solutions">ソリューション</Link>
        <Link onMouseEnter={() => setMenu(null)} onClick={closeMenu} to="/approach">ご支援の進め方</Link>
        <Link onMouseEnter={() => setMenu('cases')} onFocus={() => setMenu('cases')} onClick={closeMenu} to="/cases">導入事例</Link>
        <Link onMouseEnter={() => setMenu('insights')} onFocus={() => setMenu('insights')} onClick={closeMenu} to="/insights">お役立ち記事</Link>
        <Link onMouseEnter={() => setMenu('company')} onFocus={() => setMenu('company')} onClick={closeMenu} to="/company">会社情報</Link>
      </nav>
      <Link className="contact-button" to="/contact" onClick={closeMenu}>無料相談</Link>
      <button className={`mobile-menu-toggle ${mobileOpen ? 'is-open' : ''}`} type="button" aria-label={mobileOpen ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}><span/><span/><span/></button>
    </div>
    {mobileOpen && <nav className="mobile-nav" aria-label="Mobile">
      {([
        ['challenges','課題から探す',challengeItems],
        ['solutions','ソリューション',solutionItems],
        ['cases','導入事例',caseItems],
        ['company','会社情報',companyItems],
      ] as const).slice(0,2).map(([key,label,items]) => <div className={`mobile-nav-group ${mobileSection === key ? 'is-open' : ''}`} key={key}>
        <button type="button" className="mobile-nav-parent" aria-expanded={mobileSection === key} onClick={() => toggleMobileSection(key)}>{label}<span>⌄</span></button>
        {mobileSection === key && <div className="mobile-subnav"><Link className="mobile-all-link" to={`/${key}`} onClick={closeMenu}>{label}一覧<span>↗</span></Link>{items.map((item) => <Link key={item.slug||'root'} to={key==='company'&&!item.slug?'/company':`/${key}/${item.slug}`} onClick={closeMenu}>{item.title}<span>↗</span></Link>)}</div>}
      </div>)}
      <Link className="mobile-direct-link" to="/approach" onClick={closeMenu}>ご支援の進め方<span>↗</span></Link>
      {([
        ['cases','導入事例',caseMenuItems],
        ['insights','お役立ち記事',insightItems],
        ['company','会社情報',companyItems],
      ] as const).map(([key,label,items]) => <div className={`mobile-nav-group ${mobileSection === key ? 'is-open' : ''}`} key={key}>
        <button type="button" className="mobile-nav-parent" aria-expanded={mobileSection === key} onClick={() => toggleMobileSection(key)}>{label}<span>⌄</span></button>
        {mobileSection === key && <div className="mobile-subnav"><Link className="mobile-all-link" to={`/${key}`} onClick={closeMenu}>{label}一覧<span>↗</span></Link>{items.map((item) => <Link key={item.slug||'root'} to={key==='company'&&!item.slug?'/company':`/${key}/${item.slug}`} onClick={closeMenu}>{item.title}<span>↗</span></Link>)}</div>}
      </div>)}
      <Link className="mobile-contact" to="/contact" onClick={closeMenu}>無料相談<span>↗</span></Link>
    </nav>}
    {current && <div className="mega-menu">
      <div className="mega-inner">
        <div className="mega-message"><strong>{current.title}</strong><p>{current.body}</p><Link className="mega-parent-link" to={current.base} onClick={closeMenu}>一覧を見る ↗</Link></div>
        <div className={`mega-groups mega-groups-${current.groups.length}`}>{current.groups.map((group) => <div className="mega-group" key={group.label}><h4>{group.label}</h4>{group.links.map((item: {slug:string;title:string;category?:string}) => <Link key={item.slug||'root'} to={current.base==='/company'&&!item.slug?'/company':`${current.base}/${item.slug}`} onClick={closeMenu}>{item.title}<span>↗</span></Link>)}</div>)}</div>
      </div>
    </div>}
  </header>;
}
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver !== 'function') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      element.classList.add('visible');
      observer.disconnect();
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-grid shell">
      <div className="footer-brand"><strong>Specdest</strong><p>Better, through technology.<br/>可能性を広げ、より良い未来へ。</p></div>
      <div><strong className="footer-heading">ソリューション</strong><Link to="/solutions/ai-technology">AI・テクノロジー活用</Link><Link to="/solutions/automation">業務改善・自動化</Link><Link to="/solutions/product-development">デジタルプロダクト開発</Link><Link to="/solutions/business-systems">業務システム開発</Link></div>
      <div><strong className="footer-heading">見る</strong><Link to="/approach">ご支援の進め方</Link><Link to="/cases">導入事例</Link><Link to="/insights">お役立ち記事</Link><Link to="/insights/system-development-before-starting">開発前の整理</Link></div>
      <div><strong className="footer-heading">開発サービス</strong><Link to="/services/business-system-development">業務システム開発</Link><Link to="/services/ai-automation-development">AIコンサルティング・導入支援</Link><Link to="/services/web-system-development">Webシステム開発</Link><Link to="/services/mvp-development">MVP開発</Link></div>
      <div><strong className="footer-heading">会社情報</strong><Link to="/company">Specdestについて</Link><Link to="/company/philosophy">Philosophy / Vision</Link><Link to="/company/profile">会社概要</Link></div>
    </div>
    <div className="footer-bottom shell"><span>© Specdest Inc.</span><div><a href="/sitemap.xml">サイトマップ</a><Link to="/privacy">プライバシーポリシー</Link><Link to="/terms">サイト利用規約</Link><Link to="/contact">お問い合わせ</Link></div></div>
  </footer>;
}

function Hero() {
  return <section className="hero">
    <picture className="hero-visual"><source media="(max-width: 640px)" srcSet="/images/home/hero-poster-mobile.webp" /><img className="hero-poster" src="/images/home/hero-poster.webp" alt="" aria-hidden="true" decoding="async" loading="eager" /></picture>
    <div className="hero-overlay" />
    <div className="hero-content shell"><h1>Better,<br/>through technology.</h1><p>可能性を広げ、より良い未来へ。</p></div>
  </section>;
}

function TrustStrip() {
  const items = ['上場企業との長期協業','AI / Computer Vision','プロダクト開発','2018 → 継続支援','Platform / SaaS'];
  return <div className="trust-strip"><div className="marquee">{[...items,...items].map((item,index)=><span key={`${item}-${index}`}><i />{item}</span>)}</div></div>;
}

function HomePage() {
  return <>
    <Hero />
    <section className="intro section"><div className="shell intro-grid"><Reveal><div className="eyebrow">Our Role</div><h2>技術をつくる前に、<br/>何を変えるべきかを考える。</h2></Reveal><Reveal><p className="lead">Specdestは、システム開発とAIコンサルティングを軸に、事業や業務の課題を整理し、技術選定から設計・実装・改善まで一貫して担います。</p><p className="statement">AI、SaaS、業務自動化、システム連携、プロダクト開発。手段を限定せず、課題に対して合理的な方法を選ぶ。</p><div className="intro-service-links"><Link className="text-link" to="/services/business-system-development">業務システム開発 ↗</Link><Link className="text-link" to="/services/ai-automation-development">AIコンサルティング・導入支援 ↗</Link></div></Reveal></div></section>
    <TrustStrip />
    <HomeProof />
    <Outcomes />
    <Philosophy />
    <ChallengesSection />
    <CasesSection />
    <CapabilitiesSection />
    <CompanySection />
    <ContactBand />
  </>;
}

function HomeProof() {
  return <section className="home-proof"><div className="shell home-proof-grid">
    <div><strong>2018 →</strong><span>長期継続支援の実績</span></div>
    <div><strong>Listed Company</strong><span>東証プライム上場企業との開発実績</span></div>
    <div><strong>AI / Product / Business</strong><span>R&Dから業務システムまで対応</span></div>
  </div></section>;
}

function Outcomes() {
  const rows = [
    ['01','変える','既存業務を見直し、AI・自動化・システム改善によって生産性と運用品質を高める。'],
    ['02','つくる','新しいサービスやプロダクトを、企画・技術選定・設計・実装まで一つの流れで形にする。'],
    ['03','進める','要件が曖昧な段階から整理し、技術的な不確実性を減らしながらプロジェクトを前進させる。'],
  ];
  return <section className="section outcomes"><div className="shell"><div className="section-head"><div><div className="eyebrow">What We Enable</div><h2>事業を前に進めるために。</h2></div><p>開発ありきではなく、実現したい変化から考えます。</p></div><div className="outcome-list">{rows.map(([n,t,d])=><div className="outcome-row" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><b>↗</b></div>)}</div></div></section>;
}

function Philosophy() {
  return <section className="section philosophy"><div className="shell split"><Reveal className="visual"><img loading="lazy" decoding="async" src="/images/home/philosophy-working-session.jpg" alt="データ分析とテクノロジー活用のイメージ" /></Reveal><Reveal><div className="eyebrow">Technology Philosophy</div><h2>Technology is a means,<br/>not the objective.</h2><p className="lead">解決策は、必ずしも新しいシステムではありません。既存SaaS、業務フローの変更、AI、自動化、連携、PoC。必要なものだけを選びます。</p><div className="principles"><p><strong>01 課題から考える</strong><span>技術ありきで提案しない。</span></p><p><strong>02 選択肢を比較する</strong><span>作る・つなぐ・変えるを判断する。</span></p><p><strong>03 必要なら実装まで担う</strong><span>提案だけで終わらせない。</span></p></div></Reveal></div></section>;
}

function ChallengesSection() {
  return <section className="section challenges"><div className="shell"><div className="eyebrow blue">Start From The Problem</div><h2>こうした課題から、<br/>相談できます。</h2><p className="lead inverse">要件書がなくても構いません。何が問題か、何を変えたいかという段階から整理します。</p><div className="challenge-list">{challengeItems.map((item,index)=><Link to={`/challenges/${item.slug}`} className="challenge-row" key={item.slug}><span>{String(index+1).padStart(2,'0')}</span><strong>{item.title}</strong><b>↗</b></Link>)}</div></div></section>;
}

function CasesSection() {
  return <section className="section cases"><div className="shell"><div className="section-head"><div><div className="eyebrow">Selected Work</div><h2>技術だけではなく、<br/>事業の前進に関わる。</h2></div><Link className="text-link" to="/cases">すべての導入事例 ↗</Link></div><Reveal><Link to="/cases/workflow-platform" className="case-feature"><div className="case-image"><img loading="lazy" decoding="async" src="/images/home/case-workflow-platform.jpg" alt="業務プラットフォームの分析画面イメージ" /></div><div className="case-copy"><span>Workflow / Platform</span><h3>事業成長を支える<br/>Workflow Management Platform</h3><p>継続的なプロダクト開発を支援し、事業の変化に合わせて改善を重ねています。</p><small>Funded startup / Cooperation since 2023</small></div></Link></Reveal><div className="case-grid"><Link to="/cases/dog-face-recognition-ai"><span>AI / Computer Vision</span><h3>Dog Face Recognition AI</h3><p>研究から実装まで、AI技術開発をR&Dとして支援。</p></Link><Link to="/cases/content-optimization"><span>Optimization / Web & App</span><h3>Content Optimization Tool</h3><p>上場企業との長期協業。2018年から継続して開発を支援。</p></Link></div></div></section>;
}

function CapabilitiesSection() {
  return <section className="section capabilities"><div className="shell"><div className="eyebrow">Capabilities</div><h2>考えるところから、<br/>実装するところまで。</h2><div className="cap-list">{solutions.slice(0,5).map((item,index)=><div className="cap-row" key={item}><span>{String(index+1).padStart(2,'0')}</span><h3>{item}</h3><p>{['AI導入判断、技術検証、活用設計、社内業務への適用まで支援。','手作業や分断された業務を整理し、自動化・連携を設計。','新規サービスの企画、MVP、本番開発、継続改善。','現場業務に合わせた管理・予約・在庫・CRM・ワークフロー等の開発。','画像認識、OCR、IoTなど、不確実性の高い技術テーマを小さく検証。'][index]}</p></div>)}</div></div></section>;
}

function CompanySection() {
  return <section className="company"><div className="company-grid"><Reveal className="company-copy"><div className="eyebrow dark">About Specdest</div><h2>難しい課題を、<br/>任せられる会社へ。</h2><p>クライアントのビジネスを理解し、技術的な判断と実装を一貫して担うことで、事業の前進を支えるテクノロジーパートナーです。</p><Link to="/company" className="text-link">Specdestについて ↗</Link></Reveal><Reveal className="company-image"><img loading="lazy" decoding="async" src="/images/home/company-environment.jpg" alt="現代的な企業環境のイメージ" /></Reveal></div></section>;
}

function ContactBand() {
  return <section className="section contact-band"><div className="shell contact-inner"><div><div className="eyebrow">Contact</div><h2>What should<br/>we solve next?</h2></div><Link className="contact-circle" to="/contact">無料相談<br/>↗</Link></div></section>;
}

function SolutionsPage() {
  const groups = [
    { n:'01', label:'AI & Emerging Technology', title:'AI・テクノロジー活用', body:'AIを導入することではなく、事業や業務のどこに使うと意味があるかを見極めます。', slugs:['ai-technology','poc-rd'] },
    { n:'02', label:'Operational Improvement', title:'業務を変える', body:'手作業、二重入力、分断されたシステム。運用全体を見直し、必要な部分を自動化・連携します。', slugs:['automation','system-improvement'] },
    { n:'03', label:'Products & Systems', title:'新しくつくる', body:'新規サービスから業務基盤まで。構想を要件に変え、実際に使われるプロダクトとして形にします。', slugs:['product-development','business-systems'] },
  ];
  return <main className="subpage solutions-page">
    <section className="subhero menu-hero"><div className="shell"><div className="eyebrow">Solutions</div><h1>技術ではなく、<br/>変化を設計する。</h1><p>AI、SaaS、自動化、独自開発。最初に手段を決めず、実現したい状態から必要な方法を選びます。</p></div></section>
    <section className="menu-lead section"><div className="shell menu-lead-grid"><div><div className="eyebrow">How We Think</div><h2>作ることが、<br/>答えとは限らない。</h2></div><div><p className="lead">既存SaaSで解決できるなら、それを使う。連携で足りるなら、つなぐ。技術的な不確実性が高ければ、小さく検証する。独自開発が必要なら、実装まで担います。</p></div><div className="menu-lead-image"><img loading="lazy" decoding="async" src={siteImages.solutions} alt="複数のデジタルプロダクトのイメージ"/></div></div></section>
    <section className="solution-groups section"><div className="shell">{groups.map(g=><div className="solution-group" key={g.n}><div className="solution-group-head"><span>{g.n}</span><div><small>{g.label}</small><h2>{g.title}</h2><p>{g.body}</p></div></div><div className="solution-group-links">{g.slugs.map(slug=>{const item=solutionItems.find(x=>x.slug===slug)!;return <Link key={slug} to={`/solutions/${slug}`}><h3>{item.title}</h3><p>{collectionDescriptions[slug]}</p><b>↗</b></Link>})}</div></div>)}</div></section>
    <section className="choice-principle"><div className="shell"><span>Our Principle</span><strong>Build / Buy / Connect / Automate / Validate</strong><p>選択肢を比較し、目的に対して最も合理的な方法を選びます。</p></div></section>
    <RelatedCases slugs={['dog-face-recognition-ai','workflow-platform']}/><SubContact />
  </main>;
}

const challengePrompts: Record<string,string> = {
  'ai-adoption':'AIの使いどころが見えない。PoCで終わらせず、業務やサービスに組み込みたい。',
  'reduce-manual-work':'Excel、メール、転記、確認作業が増え、担当者の負荷とミスが積み上がっている。',
  'launch-service':'アイデアはあるが、最初に何を作り、何を検証すべきか決めきれない。',
  'improve-existing-system':'システムは動いているが、使いづらい。全面刷新すべきか部分改善でよいか判断したい。',
  'technology-selection':'SaaS、AI、API連携、独自開発。選択肢が多く、技術判断だけを社内で抱えたくない。',
  'shape-an-idea':'まだ仕様書ではない。曖昧な構想を、検証できる具体的な形にしたい。',
};
function ChallengesPage() {
  return <main className="subpage challenges-page">
    <section className="subhero menu-hero challenge-hero"><div className="shell"><div className="eyebrow">Start From The Problem</div><h1>「何を作るか」が、<br/>決まっていなくても。</h1><p>技術の相談ではなく、事業や業務の困りごとから始められます。状況を整理し、次に決めるべきことを明確にします。</p></div></section>
    <section className="challenge-diagnostic section"><div className="shell"><div className="diagnostic-intro"><div className="eyebrow">Which sounds familiar?</div><h2>今の状態に近いものから。</h2><p>同じ「システム開発」でも、出発点によって必要な進め方は異なります。</p></div><div className="challenge-cards">{challengeItems.map((item,index)=><Link className="challenge-card" key={item.slug} to={`/challenges/${item.slug}`}><div className="challenge-card-image"><img loading="lazy" decoding="async" src={siteImages[item.slug]} alt={`${item.title}のイメージ`} /></div><div className="challenge-card-copy"><span>{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><p>{challengePrompts[item.slug]}</p><b>この課題を見る ↗</b></div></Link>)}</div></div></section>
    <section className="challenge-note section"><div className="shell"><div><div className="eyebrow">Before Requirements</div><h2>要件定義の前に、<br/>整理すべきことがある。</h2></div><div><p className="lead">現状の業務、利用者、制約、変えたい状態。そこが曖昧なまま技術を選ぶと、作ること自体が目的になります。</p><Link className="text-link" to="/approach">ご支援の進め方を見る ↗</Link></div></div></section><SubContact />
  </main>;
}

function CasesPage() {
  const featured=caseItems[0]; const rest=caseItems.slice(1);
  return <main className="subpage cases-page">
    <section className="subhero menu-hero cases-hero"><div className="shell"><div className="eyebrow">Selected Work</div><h1>違う課題に、<br/>違う技術で応える。</h1><p>AI、プラットフォーム、Web/App、EC。技術カテゴリではなく、実際の事業課題に合わせて支援してきた事例です。</p><p className="case-privacy-note">一部の事例は顧客情報への配慮から社名を伏せ、公開可能な範囲で課題・取り組み・開発内容を紹介しています。掲載写真はイメージで、実際のシステム画面や現場を撮影したものではありません。</p></div></section>
    <section className="case-index section"><div className="shell"><Link className="case-index-feature" to={`/cases/${featured.slug}`}><div className="case-index-image"><img loading="lazy" decoding="async" src={siteImages[featured.slug]} alt="Workflow Management Platform"/></div><div className="case-index-copy"><span>Featured / Platform</span><h2>{featured.title}</h2><p>{collectionDescriptions[featured.slug]}</p><strong>Case Study ↗</strong></div></Link><div className="case-index-grid">{rest.map((item,index)=><Link key={item.slug} to={`/cases/${item.slug}`}><div className="case-thumb"><img loading="lazy" decoding="async" src={siteImages[item.slug]} alt={`${item.title}の導入事例イメージ`} /></div><span>{caseCategories[item.slug]}</span><h3>{item.title}</h3><p>{collectionDescriptions[item.slug]}</p></Link>)}</div></div></section>
    <section className="proof-band"><div className="shell"><div><strong>2018 →</strong><span>長期継続支援の実績</span></div><div><strong>AI / R&D</strong><span>不確実性の高い技術検証</span></div><div><strong>Product</strong><span>構想から継続改善まで</span></div></div></section><SubContact />
  </main>;
}

function CompanyPage() {
  return <main className="subpage company-page">
    <section className="subhero menu-hero company-hero"><div className="shell"><div className="eyebrow">About Specdest</div><h1>構想から実装まで、<br/>事業を前に進める技術会社。</h1><p>AI、Web・モバイル、業務システム、プラットフォーム、R&D。課題整理から技術選定、設計、開発、改善まで一貫して支援します。</p></div></section>
    <section className="company-manifesto section"><div className="shell"><div className="company-manifesto-image"><img loading="lazy" decoding="async" src={siteImages.company} alt="現代的なテクノロジー企業を象徴する建築"/></div><div className="company-manifesto-copy"><div className="eyebrow">What We Do</div><h2>相談だけでも、<br/>実装だけでも終わらせない。</h2><p className="lead">要件が固まる前の整理から入り、必要な技術を選び、実際に動くシステムやプロダクトとして形にします。</p><p>新規開発だけでなく、既存システム改善、AI導入、業務自動化、PoC・技術検証まで対応します。</p><Link className="text-link" to="/solutions">Solutions ↗</Link></div></div></section>
    <section className="company-principles section"><div className="shell"><div className="section-head"><div><div className="eyebrow">Capabilities</div><h2>幅広く作れることを、<br/>一つの強みにする。</h2></div></div><div className="company-principle-grid"><article><span>01</span><h3>AI & R&D</h3><p>生成AI、Computer Vision、OCR、PoCなど、不確実性の高い技術も検証から実装まで。</p></article><article><span>02</span><h3>Products & Platforms</h3><p>Web、モバイル、EC、SaaS、プラットフォームを構想から継続改善まで。</p></article><article><span>03</span><h3>Business Systems</h3><p>現場業務に合わせた管理、予約、シフト、ワークフロー、自動化・連携。</p></article></div></div></section>
    <section className="company-paths section"><div className="shell"><Link to="/company/philosophy"><span>01 / Philosophy</span><h2>私たちの考え方</h2><p>なぜ技術を目的にせず、事業や業務の変化から考えるのか。</p></Link><Link to="/company/profile"><span>02 / Corporate Profile</span><h2>会社概要</h2><p>会社情報、所在地、お問い合わせ先。</p></Link></div></section><SubContact />
  </main>;
}

const collectionDescriptions: Record<string,string> = {
  'ai-technology':'AIを使うこと自体を目的にせず、導入判断、業務への適用、PoC、AI機能開発まで必要な範囲を設計します。',
  'automation':'手作業や分断された業務を整理し、自動化・システム連携・運用改善を組み合わせます。',
  'product-development':'新しいサービスを、構想整理からMVP、本番開発、継続改善まで形にします。',
  'business-systems':'現場の業務に合わせ、管理・予約・在庫・CRM・ワークフローなどの仕組みを構築します。',
  'poc-rd':'画像認識、OCR、IoT、AIなど、不確実性の高いテーマを小さく検証して次の判断につなげます。',
  'system-improvement':'既存システムの課題を整理し、機能改善、連携、再設計など必要な改善を行います。',
  'ai-adoption':'どこにAIを使うと意味があるかを整理し、導入判断から検証・実装まで進めます。',
  'reduce-manual-work':'現場の手作業を分解し、自動化すべき部分と人が判断すべき部分を整理します。',
  'launch-service':'事業アイデアを要件に落とし込み、必要な機能と技術を見極めてサービスとして形にします。',
  'improve-existing-system':'使いづらさ、運用負荷、機能不足を整理し、優先順位をつけて改善します。',
  'technology-selection':'特定の技術に決める前に、SaaS、連携、自動化、独自開発など複数の選択肢を比較します。',
  'shape-an-idea':'まだ要件になっていないアイデアを、実現方法・機能・検証計画へ具体化します。',
  'workflow-platform':'資金調達済みスタートアップの業務・プロダクト基盤を継続的に開発。2023年から支援しています。',
  'dog-face-recognition-ai':'犬の顔認識技術に関するAI開発をR&Dから支援。特許準備に関わる技術開発として2021年から継続しています。',
  'content-optimization':'東証プライム上場企業向けのWeb/Appコンテンツ最適化ツールを2018年から継続して開発支援しています。',
  'ai-chatbot':'既存のWebプロダクトで使う生成AIチャットボットの設計・開発を支援しました。',
  'ecommerce-platform':'資金調達済みスタートアップ向けE-Commerce Platformを2023年から開発支援しています。',
  'ios-search-ads-optimization':'iOS Search Adsの運用データを活用し、広告運用の最適化・推薦を支えるシステムを開発しました。',
  'advanced-rd-poc':'AI、OpenCV、OCR、IoTなどを用いた先端技術テーマの実証実験・プロトタイプ開発を支援しました。',
  'shift-scheduling-system':'勤務条件を扱うシフト作成・管理業務をシステム化し、運用を支える仕組みを開発しました。',
  'line-chat-automation':'LINEを入口にしたチャット業務と後続処理をつなぎ、業務自動化を支えるシステムを開発しました。',
  'video-cv-platform':'動画を活用したCV・プロフィール領域のプラットフォームをプロダクトとして開発しました。',
  'stroller-sharing':'モバイル、決済、IoT・物理デバイス連携を組み合わせたベビーカーシェアリングサービスを開発しました。',
  'medical-shift-management':'医療法人の勤務・シフト管理業務に合わせた業務システムを開発しました。',
  'about':'Specdestは、事業課題から技術選定、設計、実装、改善までを一つの流れで担うテクノロジーカンパニーです。',
  'philosophy':'テクノロジーを目的にせず、実現したい変化から必要な方法を選ぶことを大切にしています。',
  'profile':'Specdest株式会社の基本情報をご案内します。',
};

type ServiceDetail = {intro:string; context:string; points:string[]; deliverables:string[]; related:string[]; perspectiveTitle?:string};
const solutionDetails: Record<string,ServiceDetail> = {
  'ai-technology':{perspectiveTitle:'AIは、使える場所より\n価値が出る場所を見極める。',intro:'AI導入の目的と業務上の価値を整理し、必要であればPoCやAI機能開発まで実行します。',context:'生成AIや画像認識などの選択肢が増える一方で、「どこに使うか」「既存サービスで足りるか」「独自開発すべきか」の判断が重要です。Specdestは技術ありきではなく、業務と目的から導入方法を設計します。',points:['導入候補業務と期待効果の整理','既存サービス・API・独自開発の比較','PoC・AI機能開発・業務への組み込み'],deliverables:['AI活用テーマの整理・優先順位付け','PoC / 技術検証','AI機能を含むWeb・業務システム開発'],related:['dog-face-recognition-ai','ai-chatbot']},
  'automation':{perspectiveTitle:'人が判断する仕事と、\n仕組みに任せる仕事を分ける。',intro:'業務を可視化し、手作業・重複入力・システム間の分断を減らします。',context:'自動化は、単に作業を機械化すればよいわけではありません。人が判断すべき工程と、ルール化・連携できる工程を分け、運用全体が無理なく回る形を設計します。',points:['業務フローとボトルネックの整理','自動化・連携・運用変更の設計','必要なシステムやツールの実装'],deliverables:['業務フロー整理','システム連携・自動処理','管理画面・ワークフロー機能'],related:['line-chat-automation','workflow-platform','content-optimization']},
  'product-development':{perspectiveTitle:'全部を作る前に、\n価値が届く最小形をつくる。',intro:'新規サービスやデジタルプロダクトを、構想から運用まで一貫して開発します。',context:'まだ仕様が固まっていない段階でも、誰にどの価値を提供するのか、最初に何を検証するのかを整理し、過不足のないMVPから本番サービスへつなげます。',points:['要件整理とMVP設計','Web・モバイル・バックエンド開発','リリース後の継続改善'],deliverables:['要件・画面・データ設計','MVP / 本番プロダクト','運用後の機能改善'],related:['workflow-platform','ecommerce-platform']},
  'business-systems':{perspectiveTitle:'現場にシステムを合わせ、\n業務そのものを強くする。',intro:'現場の業務に合わせたシステムを設計し、日々の運用を支える仕組みを構築します。',context:'汎用SaaSでは合わない業務や、複数の情報が分散している現場では、実際の運用を理解したうえでシステムを設計することが重要です。',points:['業務要件の整理','管理・予約・在庫・CRM等の設計','既存システムとの連携・運用改善'],deliverables:['管理・CRM・予約・在庫等の業務機能','権限・ワークフロー設計','外部サービスとの連携'],related:['workflow-platform','ecommerce-platform']},
  'poc-rd':{perspectiveTitle:'不確実な技術は、\n小さく試してから大きく進める。',intro:'技術的な不確実性が高いテーマを、小さな検証から始めて判断材料を作ります。',context:'実現可能性が読めない技術テーマを、いきなり本番開発する必要はありません。検証条件を定め、必要な部分だけを試作し、次に進むべきかを判断できる状態を作ります。',points:['技術仮説と検証条件の整理','AI・画像認識・OCR・IoT等の試作','検証結果を踏まえた次フェーズ設計'],deliverables:['技術検証プロトタイプ','検証結果・制約の整理','本開発へ向けた技術方針'],related:['advanced-rd-poc','dog-face-recognition-ai']},
  'system-improvement':{perspectiveTitle:'作り直す前に、\n残すものと変えるものを見極める。',intro:'既存システムを前提に、使いづらさや運用負荷を減らすための改善を行います。',context:'全面刷新だけが選択肢ではありません。既存資産を活かしながら、優先度の高い課題から段階的に改善することで、事業への影響を抑えながらシステムを良くしていきます。',points:['現状課題と優先順位の整理','機能改善・連携・再設計','段階的な移行と継続改善'],deliverables:['現状分析・改善計画','既存機能の改修・再設計','段階的な移行・運用改善'],related:['content-optimization','workflow-platform']},
};

const solutionGuideLinks: Partial<Record<string, {to:string;label:string}[]>> = {
  'product-development': [
    {to:'/services/mvp-development',label:'MVP開発・新規サービス開発の支援内容'},
    {to:'/insights/mvp-development-planning',label:'MVP開発で最初に決めること'},
  ],
  'ai-technology': [
    {to:'/insights/internal-manual-search-guide',label:'社内文書の検索でAIを導入する前の確認項目'},
    {to:'/insights/ai-poc-evaluation-scorecard',label:'AI PoCの評価表と中止条件'},
  ],
  automation: [
    {to:'/insights/email-pdf-to-excel-automation',label:'メール・PDFからExcelへの転記を自動化する方法'},
    {to:'/insights/saas-vs-custom-automation',label:'業務自動化でSaaSと個別開発を比較する'},
  ],
};

const challengeDetails: Record<string,ServiceDetail> = {
  'ai-adoption':{intro:'AIを使う場所ではなく、AIで何を変えるかから整理します。',context:'AI導入で難しいのは、モデル選定よりも業務との接続です。対象業務、期待する変化、精度や運用上の制約を整理し、既存サービスで足りるのか、PoCが必要か、独自機能まで作るのかを判断します。',points:['AIを使う候補業務を見つける','期待効果と運用条件を定義する','小さく検証し、業務・サービスに組み込む'],deliverables:['AI活用候補と優先順位','PoC・評価設計','実運用に組み込むAI機能'],related:['dog-face-recognition-ai','ai-chatbot']},
  'reduce-manual-work':{intro:'作業をそのまま自動化する前に、なくせる工程と残すべき判断を分けます。',context:'手作業が増える原因は、単一の作業ではなく、Excel・メール・複数システム間の分断にあることが多いです。現行フローを分解し、入力、転記、確認、通知、承認のどこを変えるべきかを整理します。',points:['実際の業務フローを可視化する','人の判断とルール処理を切り分ける','連携・自動処理・管理画面を設計する'],deliverables:['業務フローとボトルネック整理','自動化・連携設計','必要なワークフロー機能'],related:['workflow-platform','content-optimization']},
  'launch-service':{intro:'アイデアを全部作るのではなく、最初に何を確かめるべきかを決めます。',context:'新規サービスでは、機能を増やすほど成功確率が上がるわけではありません。誰に何の価値を提供するのか、最初に検証すべき仮説は何かを整理し、MVPに必要な範囲へ落とし込みます。',points:['顧客・価値・利用シーンを具体化する','最初に検証する仮説とMVPを決める','本番運用を見据えて段階的に開発する'],deliverables:['構想・要件整理','MVP / プロトタイプ','本番プロダクトと継続改善'],related:['workflow-platform','ecommerce-platform']},
  'improve-existing-system':{intro:'全面刷新か部分改善か。まず、どこが本当に問題かを見極めます。',context:'既存システムの不満は、UI、性能、運用、データ構造、外部連携など複数の原因が重なります。現状資産を残す価値と、変えるべき部分を分け、事業への影響を抑えながら改善します。',points:['不満・障害・運用負荷を原因別に整理する','残す部分と変える部分を判断する','優先度の高い改善から段階的に進める'],deliverables:['現状診断と改善優先順位','改修・再設計方針','段階移行・継続改善'],related:['content-optimization','workflow-platform']},
  'technology-selection':{intro:'SaaS、API、AI、独自開発。作る前に、選択肢を比較します。',context:'技術選定は流行や得意技術で決めるものではありません。コスト、速度、柔軟性、運用負荷、将来の拡張性を比較し、今の事業にとって合理的な構成を決めます。',points:['要件と制約を技術判断の条件に変える','Build / Buy / Connectを比較する','採用理由と将来の変更余地を明確にする'],deliverables:['技術選択肢の比較','構成・連携方針','PoCが必要な論点の整理'],related:['dog-face-recognition-ai','workflow-platform']},
  'shape-an-idea':{intro:'まだ言葉になり切っていない構想を、検証できる形まで具体化します。',context:'「こんなことができたら」という段階では、仕様書を作るより先に、利用者、価値、必要なデータ、技術的な不確実性を整理することが重要です。図、画面、プロトタイプを使いながら、次の判断ができる状態にします。',points:['構想の背景と狙いを言語化する','利用体験と必要機能を可視化する','試作・技術検証の範囲を決める'],deliverables:['コンセプト・要件整理','画面・フロー・プロトタイプ','検証計画と次フェーズ案'],related:['workflow-platform','ecommerce-platform']},
};

type CaseDetail = {intro:string; background:string; backgroundMore:string; approach:string; approachMore:string; built:string[]; facts:string[]; engagement?:string; team?:string; client?:string; scope?:string; technology?:string; value:string; evidenceScope?:string};
const caseDetails: Record<string,CaseDetail> = {
  'workflow-platform':{client:'資金調達済み日本スタートアップ',scope:'プロダクト基盤の継続開発',technology:'Web Platform / Workflow',value:'事業や業務の変化に合わせて、長期的に改善できるプロダクト基盤を開発・継続支援できることを示す事例です。',intro:'資金調達済みスタートアップのWorkflow Management Platform開発を支援しています。',background:'事業の成長や業務変化に合わせて進化する、ワークフロー管理のプロダクト基盤を継続的に開発しています。',backgroundMore:'ワークフロー系プロダクトは、事業が成長するほど扱うルールや機能が増え、初期要件のまま固定して運用することが難しくなります。そのため、短期の完成だけでなく、変更を取り込み続けられる開発体制とプロダクト基盤が重要になります。',approach:'一度作って終わるのではなく、事業側の変化を取り込みながら機能を追加・改善できるプロダクトとして支援しています。',approachMore:'Product Managerとクライアントエンジニアを含むチームに入り、継続的な機能追加・改善を前提として開発を進めています。単発の受託開発ではなく、プロダクトの変化に合わせて判断と実装を積み重ねる支援です。',built:['Workflow Management Platform','継続的な機能追加・改善','業務・サービス基盤のプロダクト開発'],facts:['2023年から継続支援','資金調達済みスタートアップ','Platform / SaaS'],engagement:'2023年3月から継続',team:'Product Manager 1名 / Client Engineer 1名 / Development Engineers 3名'},
  'dog-face-recognition-ai':{client:'日本スタートアップ',scope:'AI R&D / 技術検証から継続開発',technology:'AI / Computer Vision',value:'既製機能の導入ではなく、認識技術そのものに不確実性があるテーマでも、R&Dからプロダクト化を見据えて進められることを示す事例です。',intro:'犬の顔認識技術に関するAI開発をR&Dから支援しています。',background:'一般的な業務システムとは異なり、認識精度や実現方法そのものに技術的な不確実性があるテーマです。',backgroundMore:'犬の顔は犬種、毛並み、向き、表情などの差が大きく、人向けの顔認識と同じ前提をそのまま適用できるとは限りません。プロダクト化を考える前に、どの条件で認識できるのか、どこに難しさがあるのかを技術的に確かめる必要があります。',approach:'R&Dとして技術検証から取り組み、実現可能性を確認しながらAI機能の開発を進めています。',approachMore:'研究開発チームとして検証と実装を繰り返し、認識技術そのものを段階的に評価しています。特許準備に関わる技術テーマとして、単なる既製AIの導入ではなく、プロダクト化を見据えた継続開発を支援しています。',built:['AI / Computer Vision','顔認識に関する技術検証','プロダクト化に向けた継続開発'],facts:['2021年から継続支援','特許準備に関わる技術開発','AI / R&D'],engagement:'2021年10月から継続',team:'R&D Team / Development Engineers 3名'},
  'content-optimization':{client:'東証プライム上場企業',scope:'Web / Appプロダクトの長期開発支援',technology:'Web / App / Optimization',value:'運用中のプロダクトに対し、単発開発ではなく長期間にわたり改善を積み重ねる開発パートナーとして支援している事例です。',intro:'Web/Appのコンテンツ最適化ツールを長期にわたり開発支援しています。',background:'Webとアプリの運用・最適化を支えるツールとして、長期間にわたり継続的な開発を支援しています。',backgroundMore:'運用中のプロダクトでは、新機能を追加するだけでなく、既存機能や既存利用との整合性を保ちながら改善を続ける必要があります。長期運用ほど、局所的な改修ではなく、プロダクト全体を理解した継続的な開発が重要になります。',approach:'運用中のプロダクトとして、必要な改善や追加開発を継続しながら支援しています。',approachMore:'クライアント側のエンジニアと共同チームを構成し、2018年から継続してWeb/App領域の改善に参加しています。既存プロダクトの文脈を維持しながら追加開発を重ねる、長期協業型の支援です。',built:['Web/App Content Optimization Tool','運用を支える継続的な機能改善','Web / App向け機能開発'],facts:['東証プライム上場企業向け','2018年から継続支援','長期協業'],engagement:'2018年9月から継続',team:'Client Engineers 7名 / Development Engineers 5名'},
  'ai-chatbot':{client:'日本スタートアップ',scope:'AI機能のプロダクト組み込み',technology:'Generative AI / Web Product',evidenceScope:'公開範囲は既存Webプロダクトへのチャット機能の組み込みです。社内文書検索（RAG）の導入有無、本番稼働状況、効果の数値はこのページの記載対象外です。',value:'生成AIを単体デモで終わらせず、ユーザーが利用するプロダクト機能として組み込む開発を支援する事例です。',intro:'Webプロダクトを運営するスタートアップ向けに、既存機能と連携する生成AIチャットボットの開発を支援しました。',background:'生成AIを単体のデモではなく、利用者が既存のWebプロダクト内で使える機能にすることが課題でした。',backgroundMore:'AIチャットボットは、LLMを呼び出すだけではプロダクトとして成立しません。どの文脈をAIへ渡すか、既存機能とどう接続するか、回答をユーザー体験の中でどう扱うかまで含めて設計する必要があります。',approach:'クライアント側のエンジニアと連携し、AIに渡す文脈、既存機能との接続、回答の見せ方を一つの機能として設計しました。',approachMore:'既存の機能と利用の流れを保ちながら、チャットボットの回答をプロダクト内で扱える形を重視しました。',built:['生成AIチャットボット','既存Web機能との連携','AIへの入力と回答表示の設計'],facts:['2025年から支援','スタートアップ','AI / Product'],engagement:'2025年5月から支援',team:'Client Engineers 3名 / Development Manager 1名 / Development Engineers 3名'},
  'ecommerce-platform':{client:'資金調達済み日本スタートアップ',scope:'ECプラットフォーム開発',technology:'E-Commerce / Web Platform',value:'事業運営を支えるマスターデータや業務機能を含め、ECを単なる販売画面ではなく事業基盤として開発する事例です。',intro:'資金調達済みスタートアップ向けE-Commerce Platformを開発支援しています。',background:'EC事業を支えるプラットフォームとして、サービス運営に必要な機能を継続的に開発しています。',backgroundMore:'ECは販売画面だけで完結せず、商品・マスターデータや運用側の業務機能がサービス全体を支えます。事業の拡張に合わせてデータや運用ルールも増えるため、フロントだけでなく基盤側を含めた設計が必要です。',approach:'事業要件に合わせて、プロダクトとして必要な機能を段階的に設計・実装しています。',approachMore:'Master Data Teamの一員として、マネージャーとエンジニアが継続的に開発へ参加しています。事業側の運用を支えるデータ・業務機能も含め、ECをサービス基盤として育てる支援です。',built:['E-Commerce Platform','サービス運営に必要な業務機能','継続的なプロダクト開発'],facts:['2023年から支援','資金調達済みスタートアップ','E-Commerce / Platform'],engagement:'2023年7月から支援',team:'Master Data Team / Development Manager 1名 / Development Engineers 3名'},
  'ios-search-ads-optimization':{client:'広告代理店',scope:'企画から導入まで',technology:'Node.js / React / Mobile',value:'広告運用データと推薦・最適化ロジックを組み合わせ、日々の運用判断を支援するシステムとして実装した事例です。',intro:'iOS Search Adsの運用最適化を支えるシステム開発に取り組みました。',background:'広告運用データを活用し、運用判断をより効率的に行うための最適化・推薦領域の開発テーマです。',backgroundMore:'Search Adsの運用では、キャンペーンやキーワードなど複数の情報を継続的に確認し、次のアクションを判断する必要があります。分析結果を表示するだけでなく、日々の運用判断につながる仕組みにすることが開発のポイントでした。',approach:'運用データを扱う仕組みと最適化ロジックを組み合わせ、実務で利用できる形へ落とし込みました。',approachMore:'キャンペーン管理、キーワードレコメンド、出稿管理、アナリティクスを一つの運用フローとして扱えるように設計しました。バックエンドのデータ処理とUIをつなぎ、担当者が継続的に判断・操作できるシステムとして実装しています。',built:['Search Ads運用支援','データを用いた最適化・推薦','運用システム開発'],facts:['Optimization','Recommendation','iOS Search Ads']},
  'advanced-rd-poc':{client:'海外統計局',scope:'実装実験 / R&D / プロトタイプ',technology:'C++ / OpenCV / OCR / IoT',value:'実現可能性がまだ明確でない先端技術テーマでも、いきなり本番開発せず、実験とプロトタイプで技術的な判断材料を作る事例です。',intro:'AI、OpenCV、OCR、IoTなどを用いた先端技術のR&D・実証実験を支援しました。',background:'実現可能性や精度を事前に確認する必要がある、不確実性の高い技術テーマを扱いました。',backgroundMore:'先端技術を使うテーマでは、最初から本番システムを設計しても、入力データや処理条件、利用環境によって期待した結果が得られない可能性があります。そこで、精度や処理条件を含む技術的な不確実性を早い段階で切り分けることが重要になります。',approach:'技術検証と小規模なプロトタイプを通じて、実用化に向けた判断材料を作りました。',approachMore:'C++、OpenCV、OCR、IoTなどを組み合わせ、小さな実装実験とプロトタイプで検証を進めました。完成品を急ぐのではなく、何が実現可能か、どの条件が制約になるか、次段階で何を検証すべきかを明確にすることを目的としたR&Dです。',built:['AI / OpenCV / OCR','IoT連携','PoC・プロトタイプ'],facts:['R&D','PoC','Emerging Technology']},
  'shift-scheduling-system':{client:'日本スタートアップ',scope:'シフト業務システム開発',technology:'Business System / Scheduling',value:'複数の勤務条件や運用ルールを、現場で継続利用できる業務システムへ落とし込む開発事例です。',intro:'シフト作成・管理業務を支えるシステムを開発しました。',background:'勤務条件や人員配置を扱うシフト業務を、継続的に運用できるシステムとして整理する開発テーマです。',backgroundMore:'シフト管理では、勤務条件や配置ルールなど複数の条件を日々の運用の中で扱う必要があります。表計算の置き換えだけではなく、現場で使われているルールをデータと操作フローへ落とし込むことが重要です。',approach:'実際のシフト管理フローをシステム化し、日常運用に必要な管理機能を実装しました。',approachMore:'管理者が繰り返し利用することを前提に、シフト作成・勤務条件・管理機能を一つの業務フローとして整理しました。個別機能よりも、日常業務の中で無理なく使い続けられる構成を重視しています。',built:['シフト作成・管理','勤務条件の管理','業務管理機能'],facts:['Business System','Scheduling','Operations']},
  'line-chat-automation':{client:'日本企業',scope:'チャット起点の業務自動化',technology:'LINE / Integration / Automation',evidenceScope:'公開範囲はLINEでの受付と後続のシステム処理との連携です。個別の処理内容、本番稼働状況、効果の数値はこのページでは公開していません。',value:'既存のユーザー接点を変えずに、チャットと後続業務を連携し、手作業を減らす仕組みを構築した事例です。',intro:'LINEで受け付けた内容を後続のシステム処理につなぐ仕組みを構築しました。',background:'LINEでのやり取りを残しながら、受け付けた内容を担当者が確認・転記・処理する手間を減らすことが課題でした。',backgroundMore:'ユーザーとの接点がLINEに集約されていても、その後の確認・転記・処理が人手のままだと、業務全体としては自動化されません。既存の使いやすい接点を維持しながら、後続業務までつなぐことが課題になります。',approach:'LINEを受付窓口として残し、チャットの内容を後続の業務システム処理へ連携しました。',approachMore:'LINEを新しいUIへ置き換えるのではなく、そのままフロントの接点として活用し、後続のシステム処理と連携しました。利用者の操作を大きく変えずに、バックオフィス側の手作業を減らす方向で設計しています。',built:['LINEでの受付','チャットと後続処理の連携','業務フローの自動化'],facts:['Automation','LINE','Integration'],engagement:'2018年9月から継続',team:'Client Engineer 1名 / Development Manager 1名 / Development Engineers 5名'},
  'video-cv-platform':{client:'人材紹介会社',scope:'企画から導入まで',technology:'Node.js / React / Web',value:'動画、職務経歴、インタビュー、評価、決済など複数の業務・ユーザー機能を一つの採用プラットフォームとして構築した事例です。',intro:'動画を活用したCV・プロフィール領域のプラットフォームを開発しました。',background:'テキストだけでは伝わりにくい情報を動画で扱うためのデジタルプロダクト開発です。',backgroundMore:'採用サービスとして成立させるには、動画をアップロード・再生できるだけでは足りません。求職者の職務経歴、企業側の閲覧・評価、インタビュー、決済、運営管理など、採用プロセス全体を支える複数の機能が必要になります。',approach:'動画を中心としたユーザー体験とサービス運営に必要な機能を、プラットフォームとして設計・実装しました。',approachMore:'ビデオ自己紹介、職務経歴管理、インタビュー、決済、コメント・評価、分析・トラッキングを一つのWebサービスとして構成しました。動画機能を単体で作るのではなく、求職者と企業双方が利用する採用プラットフォームとして設計しています。',built:['動画CV機能','Webプラットフォーム','管理・運用機能'],facts:['Video','Platform','Product Development']},
  'stroller-sharing':{client:'ベビー用品レンタル・販売事業',scope:'企画から導入まで',technology:'Node.js / React Native / IoT',value:'モバイルアプリ、決済、在庫、物理ボックスの遠隔操作を連携させ、デジタルと現実世界をまたぐサービスを構築した事例です。',intro:'ベビーカーシェアリングサービスのシステム開発を支援しました。',background:'モバイル操作、決済、IoT・物理デバイスを一つのサービス体験として連携させる開発テーマです。',backgroundMore:'シェアリングサービスでは、アプリ上の状態だけでなく、貸出中か返却済みかという現実の状態、決済、在庫、設置ボックスの制御を一致させる必要があります。デジタルと物理の状態がずれると、サービス運営そのものに影響します。',approach:'アプリケーションと外部・物理デバイスの連携を含め、サービス運営に必要な仕組みを構築しました。',approachMore:'顧客管理、レンタル、チャット、決済、在庫管理、ボックス遠隔操作を連携し、貸出開始から返却までの一連の流れを支える構成にしました。React NativeのアプリとWeb側の機能、IoT連携をまたいだサービス開発です。',built:['モバイル機能','決済連携','IoT・物理デバイス連携'],facts:['IoT','Mobile','Sharing Service']},
  'medical-shift-management':{client:'医療法人',scope:'受託開発',technology:'Node.js / React / Web',value:'医師の勤務管理と患者予約など、現場固有の運用を整理し、日常業務を支える管理システムとして実装した事例です。',intro:'医療法人向けのシフト管理システムを開発しました。',background:'医療現場の勤務・シフト管理を、組織の運用に合わせて扱う業務システム開発です。',backgroundMore:'医療法人の勤務管理では、一般的なシフト表だけでなく、クリニック管理や支払管理など組織固有の業務と関連します。既製のテンプレートへ業務を合わせるのではなく、実際の運用に沿って必要な管理機能を整理することが重要です。',approach:'現場の管理業務を整理し、シフト情報を継続的に管理できる仕組みとして実装しました。',approachMore:'クリニック管理、シフト管理、支払管理をWebシステム上で扱えるように構成しました。医療法人の日常業務を起点に、管理者が継続運用できる業務システムとして実装しています。',built:['クリニック管理','勤務・シフト管理','支払管理'],facts:['Medical Organization','Business System','Shift Management']},
};


type InsightDetail = {
  summary: string;
  target: string;
  updatedAt?: string;
  lead?: string;
  sections: { heading: string; body: string; points?: string[]; reference?: { href: string; label: string } }[];
  cta: string;
};

const insightDetails: Record<string, InsightDetail> = {
  ...Object.fromEntries(resourceArticles.map(article=>[article.slug,article])),
  'how-to-choose-system-development-company': {
    summary: 'システム開発会社を選ぶ時は、技術スタックよりも、課題整理・見積もりの透明性・運用後の改善責任を確認することが重要です。',
    target: 'システム開発会社を比較している企業担当者',
    lead: 'システム開発会社を選ぶ時、多くの企業は「どの技術が使えるか」「どのくらい早く作れるか」に注目します。もちろん開発力は重要ですが、それだけでは十分ではありません。実際のプロジェクトでは、要件が変わる、現場の運用と合わない、リリース後に改善が必要になる、といったことが必ず起きます。そのため、発注前には、技術力だけでなく、課題整理、進め方、運用後の改善姿勢まで確認することが重要です。',
    sections: [
      { heading: '要件が固まる前から相談できるか', body: '最初から詳細な仕様書があるプロジェクトばかりではありません。むしろ多くの場合、発注側が持っているのは「この業務を良くしたい」「この手作業を減らしたい」「新しいサービスを形にしたい」という段階の相談です。この段階で、開発会社が単に機能一覧を求めるだけなのか、現状の業務や目的を一緒に整理できるのかで、プロジェクトの質は大きく変わります。', points: ['課題の背景を聞いてくれるか', '業務フローを整理できるか', '作る前に選択肢を比較できるか', '要件が変わる前提で進められるか'] },
      { heading: '作らない選択肢も提案できるか', body: '良い開発会社は、必ずしもすべてを独自開発しようとはしません。既存SaaS、API連携、業務フロー変更、自動化ツールで足りる場合は、その方が合理的なこともあります。開発ありきで話が進むと、必要以上に大きなシステムになり、運用負荷も増えます。発注前には、作る・つなぐ・既存サービスを使うという選択肢を比較できる会社か確認するべきです。' },
      { heading: '見積もりよりも前提条件を見る', body: '見積もりの数字だけを比較しても、範囲や前提が違えば意味がありません。どこまでが要件定義なのか、デザインやテストは含むのか、外部連携やデータ移行は含むのか、リリース後の保守改善はどう扱うのかを確認する必要があります。安く見える見積もりでも、重要な作業が外れていれば、後から追加対応が増えます。', points: ['対象機能の範囲', 'テスト・検証の範囲', '外部連携・データ移行の扱い', '運用後の改善・保守の扱い'] },
      { heading: 'コミュニケーションの進め方を見る', body: '開発プロジェクトでは、発注側と開発側が継続的に判断を重ねます。そのため、定例の進め方、確認方法、課題管理、仕様変更の扱いが曖昧だと、後から認識違いが起きやすくなります。技術説明が分かりやすいか、判断材料を整理してくれるか、リスクを早めに共有してくれるかも重要な確認ポイントです。' },
      { heading: 'リリース後の改善まで見ているか', body: 'システムは公開して終わりではありません。実際に使い始めると、画面の使いづらさ、権限の追加、集計項目の変更、業務ルールの変更などが出てきます。リリース後の改善を前提に設計できる会社かどうかで、長く使えるシステムになるかが変わります。' },
    ],
    cta: '開発会社選びの相談をする',
  },
  'system-development-before-starting': {
    summary: 'システム開発を始める前に、目的、対象業務、利用者、運用体制、既存システムとの関係を整理しておくと、作るべきものと作らない方がよいものを判断しやすくなります。',
    target: 'システム開発を検討し始めた企業担当者',
    lead: 'システム開発の相談では、最初から完璧な仕様書が必要なわけではありません。一方で、何も整理しないまま「とりあえずシステムを作りたい」と進めると、作る範囲が広がりすぎたり、現場で使われない機能が増えたりします。開発前に重要なのは、作りたい機能を並べることではなく、今の業務で何が起きていて、何を変えたいのかを明確にすることです。',
    sections: [
      { heading: 'まず「何を作るか」ではなく「何を変えるか」を決める', body: 'システム開発の出発点は、画面や機能ではなく、業務上の変化です。たとえば「管理画面がほしい」という要望でも、背景には、確認作業を減らしたい、入力ミスを防ぎたい、担当者しか分からない状態をなくしたい、複数拠点の情報を一元化したい、といった目的があります。この目的が曖昧なままだと、機能は増えても課題が残る可能性があります。最初に、現状の困りごと、理想の状態、利用者、判断に必要な情報を整理することで、開発すべき範囲が見えやすくなります。', points: ['現在どの業務に時間がかかっているか', 'どの作業でミスや確認漏れが起きているか', '誰が、どのタイミングで、何を判断しているか', 'システム化後に減らしたい作業・増やしたい価値は何か'] },
      { heading: '利用者と運用者を分けて考える', body: 'システムを使う人と、システムを管理する人は同じとは限りません。現場担当者、管理者、経営側、外部パートナーなど、関係者によって見たい情報や操作したい内容は異なります。利用者の整理が不十分だと、権限設計や画面構成が曖昧になり、リリース後に運用しづらくなります。誰が毎日使うのか、誰が承認するのか、誰がデータを修正するのか、誰が問い合わせを受けるのかを事前に分けて考えることが重要です。', points: ['日常的に入力・確認する人', '承認・判断する人', 'マスターデータを管理する人', 'トラブル時に対応する人'] },
      { heading: '作る・つなぐ・既存サービスを使うを比較する', body: 'すべてを独自開発する必要はありません。既存SaaSで足りる部分、API連携で解決できる部分、独自開発すべき部分を分けることで、過剰な開発を避けられます。特に、会計、決済、メール配信、認証、ファイル管理などは、既存サービスを活用した方が合理的な場合があります。一方で、自社固有の業務ルールや複雑なワークフロー、既存データとの関係が重要な部分は、独自開発やカスタム連携が必要になることがあります。', points: ['既存SaaSで十分な業務', 'APIや自動化でつなげばよい業務', '自社固有ルールが強く独自開発が必要な業務', 'まず小さく検証すべき不確実な業務'] },
      { heading: '既存データと既存システムを確認する', body: '新しいシステムを作る場合でも、既存のExcel、スプレッドシート、業務SaaS、古い社内システム、顧客データなどとの関係を無視できません。どのデータを移行するのか、どのデータを正とするのか、更新タイミングをどう扱うのかを決めないまま開発すると、二重入力やデータ不整合が残ります。開発前には、現在どこにどの情報があり、誰が更新し、どの業務で使われているかを整理しておく必要があります。', points: ['現在使っているExcel・SaaS・社内システム', '移行すべきデータと残すデータ', '正しい情報の管理場所', '外部サービスとの連携要否'] },
      { heading: '最初から全部作らず、段階を分ける', body: '業務システムは、一度にすべての機能を作るより、重要な業務から段階的に作った方がうまく進むことがあります。最初の範囲を小さくすれば、現場で実際に使いながら改善点を見つけられます。反対に、最初から全機能を作ろうとすると、仕様調整に時間がかかり、完成時には業務が変わっていることもあります。最初のリリースで何を実現し、次の段階で何を追加するかを分けることが重要です。', points: ['最初に解決する業務を絞る', '後から追加できる機能を分ける', '検証が必要な機能はPoCにする', 'リリース後の改善サイクルを決める'] },
      { heading: '運用後に誰が使い、誰が改善するかを考える', body: 'システムはリリースして終わりではありません。運用後には、利用者からの問い合わせ、データ修正、権限変更、業務ルールの変更、機能改善の要望が出てきます。これらを誰が受け、どの優先順位で改善するのかを決めておかないと、せっかく作ったシステムが使いづらいまま放置されます。開発前から運用体制を考えることで、使われ続けるシステムに近づきます。', points: ['管理者と利用者の役割', 'データ登録・更新の責任', '権限・承認フロー', '改善要望の扱い方'] },
    ],
    cta: '開発前の整理を相談する',
  },
  'business-system-failure-reasons': {
    summary: '業務システム開発の失敗は、技術力不足だけでなく、現場業務の理解不足、要件の固定化、運用設計不足から起きます。',
    target: '業務システム開発を検討中の企業担当者',
    lead: '業務システム開発の失敗は、プログラムが動かないことだけではありません。むしろ、システム自体は完成しているのに現場で使われない、Excel運用に戻ってしまう、入力作業が増える、改善できずに古くなる、といった形で起こります。こうした失敗は、技術力だけでなく、業務理解、要件整理、運用設計の不足から生まれます。',
    sections: [
      { heading: '現場の例外業務を見ていない', body: '業務システムは、標準的なフローだけを見て作ると失敗しやすくなります。実際の現場には、例外対応、差し戻し、確認待ち、担当者ごとの判断、月末だけ発生する作業などがあります。これらを見ないまま設計すると、システム外の手作業が残り、結局Excelやメールが併用されます。', points: ['例外処理', '差し戻し・承認', '月次・年次の特殊処理', '担当者ごとの判断ルール'] },
      { heading: '画面から考え始めてしまう', body: '画面設計は重要ですが、最初から画面だけを考えると、業務の流れやデータの関係が抜けやすくなります。どの情報がどこで生まれ、誰が確認し、どの判断に使われるのかを整理したうえで画面に落とし込む必要があります。画面は業務を支える手段であり、目的ではありません。' },
      { heading: '要件を固定しすぎる', body: '開発前にすべてを決め切ろうとすると、現場で使い始めた後の学びを反映しづらくなります。特に業務システムでは、実際に触って初めて分かる改善点があります。最初から完璧を目指すより、重要な業務範囲を絞り、段階的に改善できる進め方が現実的です。' },
      { heading: '運用設計が不足している', body: '誰がデータを登録するのか、誰が承認するのか、間違いをどう修正するのか、権限変更を誰が行うのか。こうした運用設計がないと、リリース後に混乱します。システム開発では、機能だけでなく運用の責任分担まで決める必要があります。', points: ['管理者の役割', 'データ更新ルール', '権限変更の手順', '問い合わせ対応の流れ'] },
      { heading: '失敗を防ぐ進め方', body: '失敗を防ぐには、現場業務の整理、段階的な開発、運用後の改善設計が必要です。要件が固まっていない段階から課題を整理し、最初に作る範囲と後から改善する範囲を分けることで、実際に使われるシステムに近づきます。' },
    ],
    cta: '業務システム開発を相談する',
  },
  'excel-to-business-system': {
    summary: 'Excel管理は便利ですが、複数人利用・権限管理・集計・履歴管理・外部連携が必要になった時点でシステム化を検討すべきです。',
    target: 'Excel運用に限界を感じている企業担当者',
    lead: 'Excelは非常に便利な業務ツールです。小さな管理や一時的な集計であれば、専用システムより早く始められます。ただし、業務が大きくなり、複数人で同時に使い、履歴や権限、承認、外部連携が必要になると、Excelだけでは限界が出ます。システム化を検討すべきタイミングは、Excelを使っていること自体ではなく、Excel運用によって業務上の問題が出始めた時です。',
    sections: [
      { heading: '最新ファイルが分からなくなる', body: 'Excel運用でよく起きる問題は、どのファイルが最新なのか分からなくなることです。メール添付、ローカル保存、共有フォルダ、コピー版が増えると、同じ情報が複数の場所に存在します。この状態では、確認作業が増え、古いデータを見て判断するリスクがあります。', points: ['同じファイルのコピーが複数ある', '担当者ごとに更新内容が違う', 'メール添付で最新版が分からない', '集計前に確認作業が必要になる'] },
      { heading: '複数人での更新に向かない業務がある', body: '複数人が同時に更新する業務では、入力ルールのばらつき、上書き、重複、誤削除が起きやすくなります。クラウド表計算で改善できる部分もありますが、権限、承認、履歴、通知が必要な業務では、専用の仕組みを検討した方がよい場合があります。' },
      { heading: '集計や転記が毎月発生している', body: '毎月同じ集計、転記、確認、メール送信をしている場合、その業務はシステム化や自動化の候補です。特に、複数ファイルからデータを集める、担当者ごとの形式を揃える、手作業でレポートを作るといった処理は、時間とミスの原因になります。', points: ['毎月同じ集計をしている', '複数ファイルを手で統合している', '入力チェックを目視で行っている', '結果を別システムへ転記している'] },
      { heading: '全部を作り替える必要はない', body: 'Excel管理に限界があるからといって、すぐに大きなシステムへ置き換える必要はありません。まずは、入力フォーム、集計、自動通知、権限管理など、負荷が高い部分だけを切り出して改善できます。Excelを残す部分と、システム化すべき部分を分けることが現実的です。' },
      { heading: '判断基準', body: 'システム化の判断では、作業時間だけでなく、ミスの影響、属人性、確認負荷、データ活用の必要性を見ます。単なる表で足りる業務はExcelのままでよいですが、業務判断や顧客対応に関わる情報は、より安定した仕組みが必要になることがあります。' },
    ],
    cta: 'Excel業務の改善を相談する',
  },
  'generative-ai-business-introduction': {
    summary: '生成AI導入は、ツール選定よりも業務接続が重要です。対象業務、評価方法、セキュリティ、運用ルールを小さく検証してから進めます。',
    target: '生成AIを業務利用したい企業担当者',
    lead: '生成AIを業務に導入する時、最初に考えるべきことは「どのツールを使うか」ではありません。重要なのは、どの業務で、誰が、どの情報を使い、何を改善したいのかです。AIは便利な技術ですが、業務との接続が曖昧なまま導入すると、試して終わる、使う人が限られる、正確性を評価できない、といった状態になりやすくなります。',
    sections: [
      { heading: '対象業務を絞る', body: '生成AIは幅広い業務に使えますが、最初から全社的に広げるより、効果を確認しやすい業務から始める方が現実的です。文章作成、要約、問い合わせ対応、社内文書検索、分類、入力補助など、業務ごとに期待効果とリスクが異なります。', points: ['文章作成・要約', '社内文書検索', '問い合わせ対応', 'データ入力・分類補助'] },
      { heading: '精度よりも評価方法を決める', body: 'AIの回答が正しいかどうかは、業務によって判断基準が変わります。完全な正解が必要な業務なのか、人が確認する前提で補助に使うのか、回答候補を出せば十分なのかを決める必要があります。評価方法がないままPoCを行うと、良かったのか悪かったのか判断できません。' },
      { heading: 'データの扱いを決める', body: '生成AI導入では、どのデータを入力してよいか、社外サービスに渡してよいか、個人情報や機密情報をどう扱うかを整理する必要があります。社内文書を使う場合は、アクセス権限、参照範囲、回答に使うデータの鮮度も重要です。', points: ['入力してよい情報', '社外サービス利用の可否', '権限ごとの参照範囲', 'ログ・履歴の扱い'] },
      { heading: 'PoCで終わらせない', body: 'AI PoCは、技術的に動くかを見るだけでは不十分です。本番運用に進めるには、利用者、業務フロー、確認方法、例外対応、改善方法まで考える必要があります。PoCの時点で、本番化の条件を決めておくことが重要です。' },
      { heading: '既存システムとの接続を考える', body: '生成AIは単体ツールとして使うだけでなく、既存の業務システム、CRM、ナレッジベース、チャット、問い合わせ管理などと連携して初めて価値が出る場合があります。業務の流れの中でどこにAIを置くのかを設計することが重要です。' },
    ],
    cta: 'AI活用を相談する',
  },

  'ai-poc-before-development': {
    summary: 'AI PoCは、技術的に動くかだけでなく、本開発へ進める判断基準、データ条件、業務接続、運用責任を最初に決めておくことが重要です。',
    target: 'AI PoCを検討している企業担当者',
    lead: 'AI PoCは、不確実性の高い技術テーマを小さく検証するために有効です。ただし、PoCの目的が曖昧だと、デモはできたが本開発に進めない、精度が十分か判断できない、業務でどう使うか分からない、という状態になりがちです。PoCを本開発につなげるには、最初から検証条件と次の判断基準を決める必要があります。',
    sections: [
      { heading: 'PoCの目的を一つに絞る', body: 'AI PoCでは、あれもこれも確認しようとすると焦点がぼやけます。技術的に可能か、精度が出るか、業務時間を減らせるか、既存システムと連携できるかなど、最初に確認したい問いを絞ることが重要です。', points: ['技術的に実現できるか', '必要な精度が出るか', '業務で使える速度か', '本番化する価値があるか'] },
      { heading: 'データ条件を確認する', body: 'AIの結果は、利用するデータに大きく影響されます。画像、文書、ログ、問い合わせ履歴など、手元のデータ量、品質、形式、ラベルの有無を確認せずにPoCを始めると、検証結果が現実から離れることがあります。' },
      { heading: '成功条件を事前に決める', body: 'PoC後に判断できるようにするには、成功条件を事前に決めておく必要があります。精度だけでなく、業務時間の削減、確認負荷、利用者の受け入れやすさ、運用時のリスクも判断材料になります。', points: ['精度・再現率などの技術指標', '削減できる作業時間', '人による確認の必要性', '本番運用時のリスク'] },
      { heading: '業務フローのどこに入るかを考える', body: 'PoCでAI単体が動いても、業務のどこで使うかが決まっていなければ本開発につながりません。入力は誰が行うのか、結果を誰が確認するのか、間違った場合にどう修正するのかを考えておく必要があります。' },
      { heading: '本開発に進む条件を決める', body: 'PoCの終わり方を決めずに始めると、結果が出ても次に進みにくくなります。どの条件を満たせば本開発に進むのか、追加検証が必要なのか、見送るのかを事前に整理しておくことが重要です。' },
    ],
    cta: 'AI PoCを相談する',
  },
  'business-automation-checklist': {
    summary: '業務自動化は、手作業をそのまま機械化するのではなく、業務フロー、例外処理、人の判断、データの流れを整理してから進める必要があります。',
    target: '手作業や社内業務を自動化したい企業担当者',
    lead: '業務自動化というと、手作業をツールに置き換えることを想像しがちです。しかし、現状の業務をそのまま自動化すると、複雑さや例外処理までシステムに持ち込んでしまうことがあります。自動化の前には、業務を分解し、人が判断すべき部分と、ルール化できる部分を切り分ける必要があります。',
    sections: [
      { heading: '業務フローを見える化する', body: 'まず、誰が、いつ、どの情報を使い、何を判断しているかを整理します。作業名だけでなく、入力元、確認方法、出力先、例外対応まで見ることが重要です。業務フローが見えないまま自動化すると、抜け漏れや手戻りが起きやすくなります。', points: ['入力元', '処理内容', '確認・承認', '出力先', '例外対応'] },
      { heading: '繰り返し作業と判断作業を分ける', body: '自動化に向いているのは、ルールが明確で繰り返し発生する作業です。一方で、状況に応じた判断、顧客対応、例外処理は、人が確認する仕組みを残した方がよい場合があります。全部を自動化するのではなく、分けることが重要です。' },
      { heading: 'データの形式を揃える', body: '自動化では、データ形式のばらつきが大きな障害になります。入力項目、ファイル形式、命名ルール、必須項目が統一されていないと、自動処理の前に補正作業が必要になります。まずデータの入り口を整えることが重要です。' },
      { heading: '例外処理を設計する', body: '自動化で見落とされやすいのが例外処理です。データが不足している、条件に合わない、承認が必要、エラーが出たといった場合に、誰へ通知し、誰が修正するのかを決めておく必要があります。', points: ['入力不足', '条件外データ', '承認待ち', '外部サービス連携エラー'] },
      { heading: '小さく始めて改善する', body: '最初から広い範囲を自動化するより、効果が見えやすく、業務ルールが比較的明確なところから始めるのが現実的です。小さく始めて、実際の運用を見ながら範囲を広げる方が失敗しにくくなります。' },
    ],
    cta: '業務自動化を相談する',
  },
  'mvp-development-planning': {
    summary: 'MVP開発では、機能を削ることではなく、最初に検証すべき価値と利用体験を絞ることが重要です。',
    target: '新規サービスや新規プロダクトを検討している企業担当者',
    lead: 'MVP開発は、単に小さく作ることではありません。最初に検証すべき価値を決め、その価値がユーザーに届く最小の形を作ることです。機能を減らすだけでは、何を確かめたいのか分からないプロダクトになります。MVPでは、誰のどの課題を解くのか、最初にどの行動を起こしてほしいのかを明確にする必要があります。',
    sections: [
      { heading: '検証したい仮説を決める', body: 'MVPで確認すべきなのは、すべての機能が動くかではなく、サービスの価値が成立するかです。ユーザーが登録するか、予約するか、問い合わせるか、継続利用するかなど、最初に検証したい行動を決めます。', points: ['誰の課題を解くのか', 'どの行動を起こしてほしいのか', '価値を感じたと判断する条件', '検証に不要な機能'] },
      { heading: '最初の利用体験を設計する', body: 'MVPでも、ユーザーが価値を理解できる体験は必要です。管理機能や細かな設定を削ることはできますが、ユーザーが何をすればよいか分からない状態では検証になりません。最初の導線、入力、結果表示、問い合わせや購入までの流れを整理します。' },
      { heading: '作る範囲と作らない範囲を明確にする', body: 'MVP開発では、後から追加する機能を決めておくことも重要です。最初に作らない範囲を明確にすると、開発中の判断がしやすくなります。優先順位が曖昧だと、MVPのはずが通常開発と同じ規模になってしまいます。' },
      { heading: '運用で補う部分を決める', body: '初期段階では、すべてをシステム化せず、人手運用で補う方がよい場合があります。管理画面、通知、集計、審査などを最初から完全に作るのではなく、検証に必要な範囲だけを開発し、運用で対応する部分を分けます。' },
      { heading: '本番化を見据える', body: 'MVPは実験ですが、後から本番化する可能性があります。そのため、すぐに捨てる前提で雑に作るのではなく、検証後に拡張できる構造を意識する必要があります。特にデータ構造、認証、決済、外部連携は後から変更しにくいため注意が必要です。' },
    ],
    cta: 'MVP開発を相談する',
  },
  'legacy-system-modernization': {
    summary: '既存システム改善では、全面リニューアルする前に、残す部分、直す部分、置き換える部分を分けて判断することが重要です。',
    target: '既存システムの改善・リニューアルを検討している企業担当者',
    lead: '既存システムが使いづらくなった時、すぐに全面リニューアルを考える必要はありません。長年使われているシステムには、古い部分だけでなく、現場業務に合っている部分や重要なデータもあります。改善すべきなのは、システム全体なのか、画面なのか、データ構造なのか、外部連携なのかを分けて考えることが重要です。',
    sections: [
      { heading: 'まず問題を分類する', body: '既存システムの不満は、UI、性能、機能不足、データ活用、運用負荷、保守性など複数に分かれます。問題を分類せずにリニューアルすると、本当に困っていた部分が改善されないことがあります。', points: ['画面が使いづらい', '処理が遅い', '外部連携が不足している', '保守できる人が限られている', '業務ルールと合わなくなっている'] },
      { heading: '残す価値のある部分を確認する', body: '古いシステムでも、現場に定着した業務フローや、蓄積されたデータ、社内固有のルールを支えている場合があります。すべてを捨てる前に、残すべき業務知識やデータを確認する必要があります。' },
      { heading: '段階的な改善を検討する', body: '全面刷新は大きな判断です。場合によっては、画面だけを改善する、外部連携を追加する、一部機能を新しいシステムへ切り出す、データ基盤を整えるなど、段階的な改善の方が現実的です。' },
      { heading: '移行リスクを考える', body: '既存システムを置き換える場合、データ移行、利用者教育、並行運用、業務停止リスクを考える必要があります。特に日常業務に深く関わるシステムでは、移行計画が不十分だと現場に大きな負担がかかります。', points: ['データ移行', '並行運用', '利用者への説明', '切り替えタイミング'] },
      { heading: '改善後の運用体制を決める', body: 'リニューアルしても、運用後に改善できなければ再び古くなります。改善要望をどのように集めるか、誰が優先順位を決めるか、どの頻度で改修するかを決めておくことが重要です。' },
    ],
    cta: '既存システム改善を相談する',
  },
  'system-requirements-before-rfp': {
    summary: 'RFPや要件定義を作る前に、目的、業務範囲、利用者、制約、判断基準を整理しておくと、開発会社との認識違いを減らせます。',
    target: 'RFP・要件定義を準備している企業担当者',
    lead: 'RFPや要件定義書は、開発会社へ正確に情報を伝えるために有効です。ただし、機能一覧だけを作っても、プロジェクトの目的や業務背景が伝わらなければ、提案や見積もりの前提がずれます。RFPを作る前には、なぜ開発するのか、どの業務を対象にするのか、何を判断基準にするのかを整理する必要があります。',
    sections: [
      { heading: '目的と背景を言語化する', body: '最初に書くべきなのは機能ではなく、開発の目的です。なぜ今システムが必要なのか、現状で何が問題なのか、事業や業務にどのような変化を起こしたいのかを整理します。背景が分かると、開発会社も適切な代替案やリスクを提示しやすくなります。' },
      { heading: '対象業務と対象外業務を決める', body: 'RFPでは、対象範囲だけでなく対象外も重要です。すべてを含めようとすると、提案範囲が広がりすぎます。最初の開発範囲、将来対応する範囲、今回は扱わない範囲を分けることで、比較しやすくなります。', points: ['今回必ず扱う業務', '将来的に扱う可能性がある業務', '今回は対象外にする業務', '既存システムに残す業務'] },
      { heading: '利用者と権限を整理する', body: '誰が使うのか、誰が管理するのか、誰が承認するのかを整理します。利用者区分が曖昧だと、画面構成、権限設計、通知、承認フローの前提がずれます。' },
      { heading: '制約条件を共有する', body: '既存システム、利用中のSaaS、セキュリティ要件、社内ルール、希望スケジュール、運用体制などの制約は早めに共有するべきです。制約が後から出ると、設計変更や追加対応につながります。', points: ['既存システム・外部サービス', '社内セキュリティルール', '運用体制', 'スケジュール上の制約'] },
      { heading: '提案を比較する基準を決める', body: '複数の開発会社へ相談する場合、比較基準がないと価格や印象だけで判断しがちです。課題理解、実現方法、リスク説明、運用後の改善方針など、比較すべき観点を事前に決めておくことが重要です。' },
    ],
    cta: '要件整理を相談する',
  },
};


const seoServicePages: Record<string, { title: string; eyebrow: string; detail: ServiceDetail; imageKey: string }> = {
  'business-system-development': {
    title: 'システム開発・業務システム受託開発',
    eyebrow: 'Service',
    imageKey: 'business-systems',
    detail: {
      ...solutionDetails['business-systems'],
      intro: '企業向けの業務システム開発を、要件整理から設計・受託開発・既存システム連携・運用改善まで一貫して支援します。',
      context: 'システム開発では、機能だけでなく現場の業務フロー、利用者の権限、既存データや外部サービスとの連携、導入後の運用まで考えることが重要です。Specdestは新規構築だけでなく、既存システムの改修や段階的な改善も含め、課題に合う実装方法を選びます。',
      points: ['業務分析・要件定義と開発範囲の整理', '管理・予約・在庫・ワークフロー等の設計・開発', '既存システム・API連携と保守・継続改善'],
      deliverables: ['業務フロー・要件・画面・データ設計', '業務Webシステム・管理画面・権限管理', '外部連携・導入後の改善計画'],
      related: ['medical-shift-management','workflow-platform'],
    },
  },
  'ai-automation-development': {
    title: 'AIコンサルティング・生成AI導入支援',
    eyebrow: 'Service',
    imageKey: 'ai-technology',
    detail: {
      intro: '企業のAI活用方針から生成AI導入、業務自動化まで。業務分析・導入判断・PoC・AIシステム開発・運用改善を支援します。',
      context: 'AIコンサルティングでは、モデルを選ぶ前に対象業務、期待する効果、扱うデータ、精度・セキュリティ条件を整理します。既存の生成AIサービスで十分か、業務システム連携や独自開発が必要かを比較し、PoCで検証してから実装方針を決めます。',
      points: ['業務分析・AI活用テーマの優先順位と導入方針', '生成AI・既存サービス・独自開発の比較とPoC評価', 'AI機能の組み込み・業務自動化・運用改善'],
      deliverables: ['AI導入計画・対象業務と評価条件の整理', '生成AI・AI機能のPoCと検証結果', 'AI連携システム・運用ルール・改善計画'],
      related: ['ai-chatbot','line-chat-automation','dog-face-recognition-ai'],
    },
  },
  'web-system-development': {
    title: 'Webシステム開発',
    eyebrow: 'Service',
    imageKey: 'product-development',
    detail: {
      intro: '業務Webアプリ、管理画面、予約・在庫・顧客管理、外部サービス連携などを設計・開発します。',
      context: 'Webシステム開発では、画面だけでなく、データ構造、権限、運用、外部連携、保守改善まで見据えることが重要です。',
      points: ['業務・利用者・データの整理', 'Webアプリ・管理画面の設計開発', '外部サービス連携と運用改善'],
      deliverables: ['Webシステム / 管理画面', 'API・外部サービス連携', '運用後の改善開発'],
      related: ['workflow-platform','ecommerce-platform'],
    },
  },
  'mvp-development': {
    title: 'MVP開発・新規サービス開発',
    eyebrow: 'Service',
    imageKey: 'product-development',
    detail: solutionDetails['product-development'],
  },
};

type BuyerAnswer = { question: string; answer: string; link: { to: string; label: string } };

const serviceBuyerAnswers: Record<string, BuyerAnswer[]> = {
  'ai-automation-development': [
    {
      question: '業務自動化で、どこに生成AIを使うべきですか？',
      answer: '転記、通知、承認などのルールが決まっている作業は、まず既存ツールやシステム連携で自動化できるかを確認します。文書の読み取りや要約のように入力が一定でない工程は、生成AIの候補です。最初は一つの業務に絞り、AIの誤りを人が確認する工程と、処理を止める条件も決めます。',
      link: { to: '/cases/line-chat-automation', label: 'LINEの受付と後続処理を連携した開発事例' },
    },
    {
      question: '社内マニュアルを検索する生成AIチャットボットは、PoCから相談できますか？',
      answer: 'はい。まず一部の文書とよくある質問を使い、社内文書を探して回答に使う方式（RAG）を検証できます。回答の正しさ、参照元を示せるか、閲覧権限を守れるか、根拠がない質問に回答を控えられるかを評価してから、本開発の範囲を判断します。',
      link: { to: '/insights/internal-manual-search-guide', label: '社内マニュアル検索の進め方とAIを使う判断基準' },
    },
  ],
  'business-system-development': [
    {
      question: 'Excelで管理している受発注・在庫業務を、どこからWeb化すべきですか？',
      answer: 'すべての表を一度に置き換える必要はありません。受注と在庫の二重入力など、一番困っている工程を一つ選び、商品コードや数量の基準を揃えます。最初の移行範囲を決め、現行の表と件数・在庫残数を照合してから、対象を広げる方法があります。',
      link: { to: '/insights/excel-to-business-system', label: 'Excelを残す範囲とシステム化の判断基準' },
    },
    {
      question: '要件が固まっていなくても開発の相談はできますか？',
      answer: 'はい。最初の相談では、今の業務の流れ、困っている作業、例外対応が分かる資料があれば十分です。業務の目的を確認したうえで、既存ツールで対応する範囲と、新しく開発する範囲を切り分けます。',
      link: { to: '/insights/system-development-before-starting', label: 'システム開発の相談前に整理すること' },
    },
  ],
};

const challengeBuyerAnswers: Partial<Record<string, BuyerAnswer[]>> = {
  'ai-adoption': [
    {
      question: '社内資料がバラバラで、同じ質問が何度も来ます',
      answer: 'いきなりチャットボットを作るより、よく来る質問を一つ選び、答えの根拠になる最新版の資料と閲覧できる担当を確かめます。資料の置き場所や版が問題なら、先にそれを整理するだけで改善できる場合があります。',
      link: {to:'/insights/internal-manual-search-guide',label:'社内資料が探しづらいときの確認手順'},
    },
    {
      question: '生成AIを試したけれど、本当に仕事が楽になるか分かりません',
      answer: 'よくある作業を一つ選び、同じ入力を現行手順とAIを使う手順の両方で試します。作業時間だけでなく、回答を確かめる時間、修正回数、誤りの影響も記録します。確認や修正の負担が増えるなら、対象を絞るか見送ります。',
      link: {to:'/insights/ai-poc-evaluation-scorecard',label:'AIを続けるか見送るか判断する評価例'},
    },
  ],
};

function SeoServicePage({ slug }: { slug:string }) {
  const page = seoServicePages[slug];
  const relatedGuides: Record<string,{to:string;label:string}[]> = {
    'mvp-development': [
      { to: '/insights/mvp-development-planning', label: 'MVP開発で最初に決めること' },
    ],
    'business-system-development': [
      { to: '/insights/how-to-choose-system-development-company', label: 'システム開発会社の選び方' },
      { to: '/insights/system-development-before-starting', label: 'システム開発を始める前に考えること' },
      { to: '/services/ai-automation-development', label: 'AIコンサルティング・導入支援' },
    ],
    'ai-automation-development': [
      { to: '/insights/generative-ai-business-introduction', label: '生成AIを業務に導入する方法' },
      { to: '/insights/ai-implementation-faq', label: '企業の生成AI導入FAQ' },
      { to: '/insights/business-automation-faq', label: '業務自動化FAQ' },
      { to: '/insights/email-pdf-to-excel-automation', label: 'メール・PDFからExcelへの転記を自動化する方法' },
      { to: '/insights/ai-automation-implementation-flow', label: 'AI・業務自動化の導入フロー' },
      { to: '/insights/ai-poc-before-development', label: 'AI PoCを本開発につなげる進め方' },
      { to: '/insights/ai-poc-evaluation-scorecard', label: 'AI PoCの評価表と中止条件' },
      { to: '/insights/ai-implementation-quote-comparison', label: '生成AI導入の見積もりを比較する方法' },
      { to: '/services/business-system-development', label: 'システム開発・業務システム受託開発' },
    ],
  };
  return <StructuredDetailPage eyebrow={page.eyebrow} title={page.title} parentPath="/solutions" parentLabel="ソリューション" detail={page.detail} imageKey={page.imageKey} relatedGuides={relatedGuides[slug]} buyerAnswers={serviceBuyerAnswers[slug]} />;
}

// These are starting points, not simply the four most recently inserted guides.
const insightStartSlugs = [
  'ai-implementation-faq',
  'business-automation-faq',
  'ai-automation-implementation-flow',
  'ai-poc-evaluation-scorecard',
];

function InsightsPage() {
  const startArticles = insightStartSlugs.map((slug) => {
    const article = resourceArticles.find((item) => item.slug === slug);
    if (!article) throw new Error(`Missing starter guide: ${slug}`);
    return article;
  });
  const categories = Array.from(new Set(insightItems.map((item) => item.category)));
  return <main className="subpage insights-page">
    <section className="subhero menu-hero"><div className="shell"><div className="eyebrow">実務ガイド・導入事例</div><h1>AI・業務自動化の実務ガイド</h1><p>生成AIの導入、手作業の自動化、業務システム開発。よくある質問から、進め方と実際の取り組みまで探せます。</p></div></section>
    <section className="related-cases section"><div className="shell">
      <div className="section-head"><div><div className="eyebrow">Start Here</div><h2>AI・業務自動化を検討する方へ</h2></div><Link className="text-link" to="/cases">公開されている導入事例 ↗</Link></div>
      <div className="related-grid resource-grid">{startArticles.map(({slug,title,kind,summary})=><Link key={slug} to={'/insights/'+slug}><span>{kind}</span><h3>{title}</h3><p>{summary}</p><b>↗</b></Link>)}</div>
    </div></section>
    <section className="insight-index section"><div className="shell"><div className="section-head"><div><div className="eyebrow">お役立ち記事</div><h2>実務記事</h2></div><p>発注前の検討から導入・運用まで、今の課題に合った記事をお選びください。</p></div><div className="insight-category-nav">{categories.map((category)=><a key={category} href={`#${category}`}>{category}</a>)}</div>{categories.map((category)=><div className="insight-category-block" id={category} key={category}><h3>{category}</h3><div className="insight-list">{insightItems.filter((item)=>item.category===category).map((item,index)=><Link className="insight-row" key={item.slug} to={`/insights/${item.slug}`}><span>{String(index+1).padStart(2,'0')}</span><div><small>{item.category}</small><h3>{item.title}</h3><p>{insightDetails[item.slug].summary}</p></div><b>↗</b></Link>)}</div></div>)}</div></section>
    <SubContact />
  </main>;
}

// Point high-intent readers to the matching service rather than generic index pages.
const insightServiceLinks: Record<string,{to:string;label:string}[]> = {
  ...Object.fromEntries(resourceArticles.map(({slug,links})=>[slug,links])),
  'how-to-choose-system-development-company': [{ to:'/services/business-system-development', label:'業務システム開発・受託開発' },{ to:'/cases/medical-shift-management', label:'業務システムの開発事例' }],
  'system-development-before-starting': [{ to:'/services/business-system-development', label:'業務システム開発・受託開発' }],
  'business-system-failure-reasons': [{ to:'/services/business-system-development', label:'業務システム開発・受託開発' }],
  'excel-to-business-system': [{ to:'/services/business-system-development', label:'業務システム開発・受託開発' },{ to:'/solutions/automation', label:'業務改善・自動化' }],
  'generative-ai-business-introduction': [{ to:'/services/ai-automation-development', label:'AIコンサルティング・生成AI導入支援' }],
  'ai-poc-before-development': [{ to:'/services/ai-automation-development', label:'AIコンサルティング・生成AI導入支援' }],
  'business-automation-checklist': [{ to:'/services/ai-automation-development', label:'AIコンサルティング・業務自動化' }],
  'legacy-system-modernization': [{ to:'/services/business-system-development', label:'既存システムの改善・開発' }],
  'system-requirements-before-rfp': [{ to:'/services/business-system-development', label:'業務システム開発・受託開発' }],
  'mvp-development-planning': [{ to:'/services/mvp-development', label:'MVP開発・新規サービス開発' }],
};

function InsightDetailPage({ item }: { item:{slug:string;title:string} }) {
  const detail = insightDetails[item.slug];
  const dates = insightDates.get(item.slug);
  return <main className="subpage insight-detail-page">
    <section className="subhero detail-hero"><div className="shell"><div className="breadcrumb"><Link to="/insights">お役立ち記事</Link><span>/</span><span>{item.title}</span></div><div className="eyebrow">実務ガイド</div><h1>{item.title}</h1><p>{detail.summary}</p><div className="case-facts"><span>{detail.target}</span><span>発行：<Link to="/company/profile">Specdest株式会社</Link></span>{dates?.publishedAt && <span>公開日 <time dateTime={dates.publishedAt}>{dates.publishedAt.replace(/-/g,'.')}</time></span>}{dates?.updatedAt && <span>更新日 <time dateTime={dates.updatedAt}>{dates.updatedAt.replace(/-/g,'.')}</time></span>}</div></div></section>
    <section className="article-body section"><div className="shell article-layout"><aside><div className="eyebrow">Contents</div><nav className="article-toc" aria-label="この記事の目次">{detail.sections.map((section,index)=><a key={section.heading} href={`#section-${index+1}`}><span>{String(index+1).padStart(2,'0')}</span>{section.heading}</a>)}</nav><p>この記事は一般的な判断材料です。実際の進め方は、要件・業務内容・運用条件によって変わります。</p></aside><article>{detail.lead&&<p className="article-lead">{detail.lead}</p>}{detail.sections.map((section,index)=><section id={`section-${index+1}`} key={section.heading}><span>{String(index+1).padStart(2,'0')}</span><h2>{section.heading}</h2><p>{section.body}</p>{section.points && <ul>{section.points.map(point=><li key={point}>{point}</li>)}</ul>}{section.reference && <p>参考：<a className="text-link" href={section.reference.href}>{section.reference.label}</a></p>}</section>)}<div className="article-related"><strong>関連するページ</strong><div>{insightServiceLinks[item.slug]?.map(link=><Link key={link.to} to={link.to}>{link.label} ↗</Link>)}<Link to="/approach">ご支援の進め方 ↗</Link><Link to="/cases">導入事例 ↗</Link></div></div><div className="article-cta"><h2>要件が固まっていなくても相談できます。</h2><p>現状の業務・課題を伺い、システム化すべき部分、SaaSで足りる部分、AIや自動化が使える部分を整理します。</p><Link to="/contact">{detail.cta} ↗</Link></div></article></div></section>
  </main>;
}

function ProcessSection() {
  const steps=[['01','整理する','現状、目的、制約を確認し、何を解決すべきかを明確にします。'],['02','選ぶ','SaaS、AI、自動化、連携、独自開発など複数の選択肢を比較します。'],['03','つくる','必要な範囲を設計し、PoCや本番システムとして実装します。'],['04','改善する','運用後の変化や新しい課題に合わせて、継続的に改善します。']];
  return <section className="sub-process section"><div className="shell"><div className="section-head"><div><div className="eyebrow">How We Work</div><h2>考えるところから、<br/>実装後まで。</h2></div><p>プロジェクトの状況に合わせ、必要なフェーズから参加します。</p></div><div className="process-grid">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>;
}

function RelatedCases({ slugs }: { slugs:string[] }) {
  const items=slugs.map(slug=>caseItems.find(item=>item.slug===slug)).filter(Boolean) as {slug:string;title:string}[];
  return <section className="related-cases section"><div className="shell"><div className="section-head"><div><div className="eyebrow">Related Work</div><h2>関連する導入事例</h2></div><Link className="text-link" to="/cases">導入事例一覧 ↗</Link></div><div className="related-grid">{items.map(item=><Link key={item.slug} to={`/cases/${item.slug}`}><span>Case Study</span><h3>{item.title}</h3><p>{collectionDescriptions[item.slug]}</p><b>↗</b></Link>)}</div></div></section>;
}

function SubContact() {
  return <section className="sub-contact"><div className="shell sub-contact-inner"><div><div className="eyebrow blue">Contact</div><h2>課題がまだ整理されていなくても、<br/>そこから一緒に考えます。</h2></div><Link to="/contact">無料相談 ↗</Link></div></section>;
}

const businessDetailLinks: Partial<Record<string, {to:string;label:string}[]>> = {
  'business-systems': [
    {to:'/services/business-system-development',label:'業務システムの要件整理・受託開発'},
    {to:'/insights/how-to-choose-system-development-company',label:'システム開発会社を選ぶときの確認項目'},
  ],
  'system-improvement': [
    {to:'/services/business-system-development',label:'既存業務システムの改修・連携を相談する'},
    {to:'/insights/legacy-system-modernization',label:'既存システムを残す範囲と刷新する範囲の決め方'},
  ],
  'improve-existing-system': [
    {to:'/services/business-system-development',label:'既存業務システムの改修・連携を相談する'},
    {to:'/insights/legacy-system-modernization',label:'既存システムを段階的に改善する方法'},
  ],
  'reduce-manual-work': [
    {to:'/services/business-system-development',label:'手作業を減らす業務システム開発'},
    {to:'/insights/excel-to-business-system',label:'Excelで続ける業務とシステム化する業務の見分け方'},
  ],
};

function StructuredDetailPage({ eyebrow, title, parentPath, parentLabel, detail, imageKey, relatedGuides, buyerAnswers }: { eyebrow:string; title:string; parentPath:string; parentLabel:string; detail:ServiceDetail; imageKey:string; relatedGuides?: {to:string;label:string}[]; buyerAnswers?: BuyerAnswer[] }) {
  const guides = relatedGuides ?? businessDetailLinks[imageKey];
  const aiImage = imageKey === "ai-technology";
  return <main className="subpage">
    <section className="subhero detail-hero"><div className="shell"><div className="breadcrumb"><Link to={parentPath}>{parentLabel}</Link><span>/</span><span>{title}</span></div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{detail.intro}</p></div></section>
    <section className="detail-overview section"><div className="shell detail-visual-grid"><div className="detail-visual-copy"><div className="eyebrow">Why It Matters</div><h2>{(detail.perspectiveTitle ?? '技術の前に、\n目的と使い方を決める。').split('\n').map((line,i)=><span key={line}>{i>0&&<br/>}{line}</span>)}</h2><p className="lead">{detail.context}</p></div><div className="detail-visual-image"><img loading="lazy" decoding="async" src={siteImages[imageKey] ?? siteImages.challenges} srcSet={aiImage ? "/images/solutions/ai-technology-960.webp 960w, /images/solutions/ai-technology.webp 1920w" : undefined} sizes={aiImage ? "(max-width: 640px) calc(100vw - 30px), (max-width: 980px) calc(100vw - 56px), min(calc(55vw - 70px), 720px)" : undefined} alt={`${title}のサンプルイメージ`} /></div></div></section>
    <section className="detail-approach section"><div className="shell"><div className="section-head"><div><div className="eyebrow">What We Do</div><h2>支援内容</h2></div><p>必要な部分だけを切り出すことも、設計から実装まで一貫して進めることも可能です。</p></div><div className="detail-point-grid">{detail.points.map((point,index)=><article key={point}><span>{String(index+1).padStart(2,'0')}</span><h3>{point}</h3></article>)}</div></div></section>
    <section className="deliverables section"><div className="shell"><div className="sub-intro-grid"><div><div className="eyebrow">Deliverables</div><h2>プロジェクトに応じて、<br/>必要な形まで。</h2></div><div className="deliverable-list">{detail.deliverables.map(item=><p key={item}><span>→</span>{item}</p>)}</div></div></div></section>
    {buyerAnswers && <section className="service-guides service-buyer-answers section"><div className="shell">
      <h2>{parentPath === '/challenges' ? '困っている状況から考える' : 'ご相談前によくある質問'}</h2>
      {buyerAnswers.map(({question,answer,link})=><article key={question}>
        <h3>{question}</h3>
        <p>{answer}</p>
        <Link className="text-link" to={link.to}>{link.label} ↗</Link>
      </article>)}
    </div></section>}
    <ProcessSection />
    <RelatedCases slugs={detail.related}/>
    {guides && <section className="service-guides section"><div className="shell"><div className="eyebrow">Further Reading</div><h2>関連するサービス・実務記事</h2><div className="service-guide-links">{guides.map(link=><Link key={link.to} to={link.to}>{link.label}<span>↗</span></Link>)}</div></div></section>}
    <SubContact />
  </main>;
}

// Connect demonstrated project work to the corresponding existing service pages.
const caseServicePaths: Record<string, {path:string;label:string}[]> = {
  'workflow-platform': [{path:'/services/business-system-development',label:'業務システム・プラットフォーム開発'}],
  'dog-face-recognition-ai': [{path:'/services/ai-automation-development',label:'AIコンサルティング・AI開発'}],
  'content-optimization': [{path:'/services/web-system-development',label:'Webシステム開発・改善'}],
  'ai-chatbot': [{path:'/services/ai-automation-development',label:'生成AI導入・AI機能開発'}],
  'ecommerce-platform': [{path:'/services/web-system-development',label:'Webシステム・EC開発'}],
  'ios-search-ads-optimization': [{path:'/services/ai-automation-development',label:'AI活用・技術検証'}],
  'advanced-rd-poc': [{path:'/services/ai-automation-development',label:'AI PoC・研究開発'}],
  'shift-scheduling-system': [{path:'/services/business-system-development',label:'業務システム受託開発'}],
  'line-chat-automation': [{path:'/services/ai-automation-development',label:'業務自動化・システム連携'}],
  'video-cv-platform': [{path:'/services/mvp-development',label:'新規サービス・プロダクト開発'}],
  'stroller-sharing': [{path:'/services/mvp-development',label:'新規サービス・プロダクト開発'}],
  'medical-shift-management': [{path:'/services/business-system-development',label:'医療・シフト管理システム開発'}],
};

const caseGuideLinks: Partial<Record<string, {to:string;label:string}[]>> = {
  'advanced-rd-poc': [{to:'/insights/ai-poc-evaluation-scorecard',label:'別の架空例で見る、AI PoCの評価項目と中止条件'}],
  'ai-chatbot': [{to:'/insights/ai-chatbot-product-integration-notes',label:'既存Webサービスに生成AIを組み込むときの確認項目'}],
  'line-chat-automation': [{to:'/insights/line-intake-automation-design',label:'LINE受付を業務システムにつなぐ設計ノート'}],
};

const publicCaseFlows: Partial<Record<string, { label: string; detail: string }[]>> = {
  'line-chat-automation': [
    {label:'利用者',detail:'これまでと同じLINE窓口を使う。'},
    {label:'LINEで受け付け',detail:'チャットの内容を受け付ける。'},
    {label:'業務システムへ連携',detail:'受付内容を後続のシステム処理につなぐ。'},
  ],
};

function CaseDetailPage({ item }: { item:{slug:string;title:string} }) {
  const detail=caseDetails[item.slug];
  const guides=caseGuideLinks[item.slug];
  const flow=publicCaseFlows[item.slug];
  return <main className="subpage case-detail">
    <section className="subhero detail-hero"><div className="shell"><div className="breadcrumb"><Link to="/cases">導入事例</Link><span>/</span><span>{item.title}</span></div><div className="eyebrow">Case Study</div><h1>{item.title}</h1><p>{detail.intro}</p><div className="case-facts">{detail.facts.map(fact=><span key={fact}>{fact}</span>)}</div></div></section>
    <section className="case-summary"><div className="shell case-summary-grid"><div><span>Client</span><strong>{detail.client}</strong></div><div><span>Scope</span><strong>{detail.scope}</strong></div><div><span>Technology</span><strong>{detail.technology}</strong></div>{detail.engagement&&<div><span>Engagement</span><strong>{detail.engagement}</strong></div>}</div></section>
    <section className="case-story case-story-compact"><div className="shell case-visual"><figure className="case-visual-image"><img loading="lazy" decoding="async" src={siteImages[item.slug] ?? siteImages.cases} alt={`${item.title}のサンプルイメージ`} /><figcaption>イメージ写真（実際の画面・現場ではありません）</figcaption></figure><div className="case-story-copy"><div className="story-label">01 / Background</div><h2>背景と課題</h2><p className="lead">{detail.background}</p><p>{detail.backgroundMore}</p><div className="story-divider"/><div className="story-label">02 / Approach</div><h2>取り組み</h2><p className="lead">{detail.approach}</p><p>{detail.approachMore}</p>{flow && <section className="case-project-flow"><h3>受付から後続処理まで</h3><ol>{flow.map(({label,detail})=><li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol><p>公開情報に基づく流れです。顧客固有の設定や構成は含みません。</p></section>}</div></div></section>
    <section className="case-development"><div className="shell case-development-grid"><div><div className="story-label">03 / Development</div><h2>開発内容</h2><p>プロジェクトの目的に合わせ、必要な技術・機能を組み合わせて実装しました。</p></div><div className="case-built-grid">{detail.built.map((x,index)=><article key={x}><span>{String(index+1).padStart(2,'0')}</span><strong>{x}</strong></article>)}</div></div></section>
    <section className="case-value"><div className="shell case-value-grid"><div><div className="eyebrow">What This Case Shows</div><h2>この事例が示すこと</h2></div><div><p className="lead">{detail.value}</p>{detail.evidenceScope&&<p className="case-evidence-scope">{detail.evidenceScope}</p>}{detail.team&&<div className="case-team"><span>Project Structure</span><strong>{detail.team}</strong></div>}</div></div></section>
    <section className="case-service-paths section"><div className="shell"><div className="eyebrow">Related Services</div><h2>関連する開発・技術支援</h2><div className="service-guide-links">{caseServicePaths[item.slug].map(service=><Link key={service.path} to={service.path}>{service.label}<span>↗</span></Link>)}</div></div></section>
    {guides && <section className="service-guides section"><div className="shell"><div className="eyebrow">Further Reading</div><h2>この事例に関連する実務ガイド</h2><div className="service-guide-links">{guides.map(guide=><Link key={guide.to} to={guide.to}>{guide.label}<span>↗</span></Link>)}</div></div></section>}
    <section className="related-cases section"><div className="shell"><div className="section-head"><div><div className="eyebrow">More Work</div><h2>その他の導入事例</h2></div><Link className="text-link" to="/cases">すべて見る ↗</Link></div><div className="related-grid">{caseItems.filter(x=>x.slug!==item.slug).slice(0,2).map(x=><Link key={x.slug} to={`/cases/${x.slug}`}><span>Case Study</span><h3>{x.title}</h3><p>{collectionDescriptions[x.slug]}</p><b>↗</b></Link>)}</div></div></section>
    <SubContact />
  </main>;
}

function PhilosophyPage() {
  return <main className="subpage philosophy-page">
    <section className="subhero philosophy-hero"><div className="shell"><div className="eyebrow">Our Philosophy</div><h1>Technology is a means,<br/>not the objective.</h1><p>テクノロジーを目的にせず、実現したい変化から必要な方法を選ぶ。それがSpecdestの基本姿勢です。</p></div></section>
    <section className="philosophy-manifesto section"><div className="shell"><div className="philosophy-manifesto-copy"><div className="eyebrow">How We Think</div><h2>先に決めるのは、<br/>技術ではなく変えたいこと。</h2><p className="lead">AI、SaaS、自動化、システム連携、独自開発。選択肢が多いほど、最初に必要なのは「何を使うか」ではなく「何を良くしたいか」を明確にすることです。</p><p>目的、現場、制約を理解したうえで選択肢を比較し、必要なものだけを使います。実装が必要なら、その判断を実際に動く仕組みまでつなげます。</p></div><div className="philosophy-manifesto-image"><img loading="lazy" decoding="async" src={siteImages['company-philosophy']} alt="技術を選択し実装につなげるイメージ" /></div></div></section>
    <section className="philosophy-values section"><div className="shell"><div className="section-head"><div><div className="eyebrow">Three Principles</div><h2>Specdestが大切にする<br/>3つの判断基準。</h2></div></div><div className="philosophy-value-grid"><article><span>01</span><h3>Purpose before technology</h3><p>新しさではなく、事業や業務に生まれる変化を基準に技術を選びます。</p></article><article><span>02</span><h3>Compare before building</h3><p>SaaS、API、AI、既存資産、独自開発を比較し、作らない選択肢も含めて判断します。</p></article><article><span>03</span><h3>Decision through delivery</h3><p>判断を提案だけで終わらせず、必要なら設計・実装・改善まで一つの責任として担います。</p></article></div></div></section>
    <section className="philosophy-next section"><div className="shell"><div><div className="eyebrow">From Thinking to Delivery</div><h2>考え方を、<br/>プロジェクトの進め方へ。</h2></div><div><p>課題整理、技術選定、PoC、設計・開発、継続改善。プロジェクトの現在地に合わせて必要なフェーズから支援します。</p><Link className="text-link" to="/approach">ご支援の進め方 ↗</Link></div></div></section>
    <SubContact />
  </main>;
}

function CompanyDetailPage({ item }: { item:{slug:string;title:string} }) {
  if(item.slug==='profile') return <main className="subpage"><section className="subhero"><div className="shell"><div className="eyebrow">Company</div><h1>会社概要</h1><p>Specdest株式会社の基本情報です。</p></div></section><section className="section company-profile"><div className="shell"><div className="company-profile-image"><img loading="lazy" decoding="async" src={siteImages['company-profile']} alt="オフィスのサンプルイメージ" /></div><div className="profile-table"><div><span>会社名</span><p>Specdest株式会社</p></div><div><span>設立</span><p>2022年</p></div><div><span>所在地</span><p>東京都港区南青山3-1-36 青山丸竹ビル6F</p></div><div><span>電話</span><p>050-5896-5929</p></div><div><span>メール</span><p>info@specdest.com</p></div><div><span>Web</span><p>www.specdest.com</p></div></div></div></section><SubContact /></main>;
  const philosophy=item.slug==='philosophy';
  return <Navigate to="/company" replace />;
}

function ApproachPage() {
  const phases = [
    ['01','課題整理・構想','現状、目的、制約を整理し、何を変えるべきかを明確にします。まだ要件書がない段階でも進められます。'],
    ['02','技術選定','SaaS、AI、自動化、システム連携、独自開発などを比較し、目的に対して合理的な方法を選びます。'],
    ['03','PoC・技術検証','不確実性が高い場合は、小さな検証から始めます。実現可能性や制約を確認し、本開発の判断材料を作ります。'],
    ['04','設計・開発','必要な範囲を設計し、Web、モバイル、業務システム、AI機能などとして実装します。'],
    ['05','運用・継続改善','リリース後の運用や事業変化を見ながら、必要な改善・追加開発を継続します。'],
  ];
  return <main className="subpage">
    <section className="subhero"><div className="shell"><div className="eyebrow">How We Work</div><h1>ご支援の進め方</h1><p>仕様が完成してからではなく、課題整理や技術選定の段階から参加できます。必要なフェーズだけでも、構想から継続改善まで一貫してでも支援します。</p></div></section>
    <section className="approach-lead section"><div className="shell sub-intro-grid"><div><div className="eyebrow">Our Role</div><h2>考えるところと、<br/>つくるところを分断しない。</h2></div><div><p className="lead">技術的な判断を提案だけで終わらせず、その判断を実際のプロダクトや業務システムとして形にするところまで担います。</p><p>プロジェクトの状況によって、最初から全フェーズを行う必要はありません。必要なところから入り、次の判断ができる状態を作りながら進めます。</p></div></div></section>
    <section className="approach-phases section"><div className="shell"><div className="section-head"><div><div className="eyebrow">Project Flow</div><h2>5つのフェーズ</h2></div><p>案件ごとに順序や範囲を調整します。</p></div><div className="phase-list">{phases.map(([n,t,d]) => <article key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></div></section>
    <section className="approach-visual section"><div className="shell"><img loading="lazy" decoding="async" src={siteImages.approach} alt="プロジェクト設計のイメージ"/><div className="approach-caption"><div className="eyebrow">Flexible Engagement</div><h2>必要なフェーズから。</h2><p>相談、技術検証、開発、改善。プロジェクトの現在地に合わせて支援範囲を設計します。</p></div></div></section>
    <SubContact />
  </main>;
}


function PrivacyPage() {
  return <main className="subpage legal-page">
    <section className="subhero legal-hero"><div className="shell"><div className="eyebrow">Privacy Policy</div><h1>プライバシーポリシー</h1><p>Specdest株式会社における個人情報その他の利用者情報の取扱いについて定めます。</p></div></section>
    <section className="section legal-content"><div className="shell legal-layout"><aside><span>制定日</span><strong>2026年9月21日</strong><p>Specdest株式会社</p></aside><article>
      <p className="legal-lead">Specdest株式会社（以下「当社」といいます。）は、当社が運営するWebサイト（以下「当サイト」といいます。）において取得する個人情報その他の利用者情報を、以下の方針に基づき取り扱います。</p>
      <section><span>01</span><h2>取得する情報</h2><p>当社は、お問い合わせやメールでのご連絡等に際して、氏名、会社名、メールアドレス、電話番号、お問い合わせ内容その他利用者が提供する情報を取得する場合があります。</p><p>また、当サイトではアクセス解析のため、Cookie、端末・ブラウザに関する情報、閲覧ページ、アクセス日時、おおよその地域情報等が取得される場合があります。</p></section>
      <section><span>02</span><h2>利用目的</h2><ul><li>お問い合わせへの回答および連絡のため</li><li>提案、見積り、契約、サービス提供およびプロジェクト遂行のため</li><li>当社サービスおよび当サイトの改善、利用状況の分析のため</li><li>不正利用の防止、セキュリティ確保のため</li><li>法令上必要な対応を行うため</li></ul></section>
      <section><span>03</span><h2>お問い合わせフォームについて</h2><p>当サイトの問い合わせフォームに入力した内容は、当サイトのサーバーには保存されません。送信操作を行うと利用者の端末のメールアプリが起動し、利用者がメールを送信した時点で、そのメールに含まれる情報を当社が受領します。</p></section>
      <section><span>04</span><h2>Google Analytics・Cookie等</h2><p>当サイトでは、利用状況の把握と改善のためGoogle LLCが提供するGoogle Analyticsを利用しています。Google AnalyticsはCookie等を使用し、ユーザー数、セッション情報、おおよその位置情報、ブラウザ・端末情報等を収集する場合があります。</p><p>Googleによるデータの取扱いについては、<a href="https://policies.google.com/privacy?hl=ja" target="_blank" rel="noreferrer">Google プライバシーポリシー ↗</a>および<a href="https://support.google.com/analytics/answer/11593727?hl=ja" target="_blank" rel="noreferrer">Google Analytics のデータ収集に関する説明 ↗</a>をご確認ください。</p></section>
      <section><span>05</span><h2>第三者提供</h2><p>当社は、本人の同意がある場合または法令に基づく場合等を除き、個人データを第三者に提供しません。業務上必要な範囲で取扱いを委託する場合は、適切な委託先の選定および必要な監督を行います。</p></section>
      <section><span>06</span><h2>安全管理</h2><p>当社は、取り扱う個人情報への不正アクセス、漏えい、滅失または毀損等を防止するため、必要かつ適切な安全管理措置を講じます。</p></section>
      <section><span>07</span><h2>開示・訂正・利用停止等</h2><p>当社が保有する個人データについて、法令に基づく開示、訂正、追加、削除、利用停止等の請求があった場合は、本人確認のうえ、法令に従い対応します。</p></section>
      <section><span>08</span><h2>本ポリシーの変更</h2><p>当社は、法令の改正、サービス内容の変更その他必要に応じて本ポリシーを変更することがあります。変更後の内容は当サイトへの掲載その他適切な方法によりお知らせします。</p></section>
      <section><span>09</span><h2>お問い合わせ窓口</h2><p>個人情報の取扱いに関するお問い合わせは、<a href="mailto:info@specdest.com">info@specdest.com</a>までご連絡ください。</p></section>
    </article></div></section>
  </main>;
}

function TermsPage() {
  return <main className="subpage legal-page">
    <section className="subhero legal-hero"><div className="shell"><div className="eyebrow">Website Terms</div><h1>サイト利用規約</h1><p>Specdest株式会社が運営するWebサイトをご利用いただく際の条件を定めます。</p></div></section>
    <section className="section legal-content"><div className="shell legal-layout"><aside><span>制定日</span><strong>2026年9月21日</strong><p>Specdest株式会社</p></aside><article>
      <p className="legal-lead">本利用規約（以下「本規約」といいます。）は、Specdest株式会社（以下「当社」といいます。）が運営するWebサイト（以下「当サイト」といいます。）の利用条件を定めるものです。当サイトを利用する方は、本規約の内容をご確認のうえご利用ください。</p>
      <section><span>01</span><h2>適用範囲</h2><p>本規約は、当サイトの閲覧その他当サイトの利用に適用されます。当社が当サイト上で個別の条件を定めた場合、当該条件も本規約の一部を構成します。</p></section>
      <section><span>02</span><h2>知的財産権</h2><p>当サイトに掲載される文章、画像、デザイン、ロゴ、プログラムその他のコンテンツに関する著作権、商標権その他の知的財産権は、当社または正当な権利を有する第三者に帰属します。法令で認められる場合を除き、権利者の許可なく複製、転載、改変、配布等を行うことはできません。</p></section>
      <section><span>03</span><h2>禁止事項</h2><ul><li>法令または公序良俗に反する行為</li><li>当社または第三者の権利・利益を侵害する行為</li><li>当サイトの運営を妨害し、または過度な負荷を与える行為</li><li>不正アクセス、脆弱性の悪用、その他セキュリティを害する行為</li><li>当社または第三者になりすます行為</li><li>その他、当社が不適切と合理的に判断する行為</li></ul></section>
      <section><span>04</span><h2>掲載情報</h2><p>当社は、当サイトに掲載する情報の正確性や最新性の確保に努めますが、すべての情報について完全性、正確性、適時性、特定目的への適合性を保証するものではありません。掲載内容は予告なく変更または削除される場合があります。</p></section>
      <section><span>05</span><h2>外部サイト</h2><p>当サイトからリンクされた外部サイトは、それぞれの運営者の責任により管理されています。当社は、外部サイトの内容、サービスまたは安全性を保証するものではありません。</p></section>
      <section><span>06</span><h2>当サイトの変更・停止</h2><p>当社は、保守、障害、セキュリティ対応その他必要な場合に、事前の通知なく当サイトの全部または一部を変更、中断または終了することがあります。</p></section>
      <section><span>07</span><h2>免責</h2><p>当サイトの利用または利用不能により生じた損害について、当社に故意または重過失がある場合その他法令上責任を免れることができない場合を除き、当社は法令上許容される範囲で責任を負いません。</p></section>
      <section><span>08</span><h2>個人情報</h2><p>当サイトにおける個人情報その他の利用者情報の取扱いについては、当社の<Link to="/privacy">プライバシーポリシー</Link>をご確認ください。</p></section>
      <section><span>09</span><h2>本規約の変更</h2><p>当社は、必要に応じて本規約を変更することがあります。変更後の内容は当サイトへの掲載その他適切な方法によりお知らせします。</p></section>
      <section><span>10</span><h2>準拠法・管轄</h2><p>本規約は日本法に準拠します。当サイトの利用に関して当社と利用者との間で紛争が生じた場合は、法令に別段の定めがある場合を除き、東京地方裁判所を第一審の専属的合意管轄裁判所とします。</p></section>
    </article></div></section>
  </main>;
}

declare global {
  interface Window {
    hcaptcha?: {
      render: (container: HTMLElement, params: Record<string, unknown>) => string | number;
      reset: (widgetId?: string | number) => void;
      remove?: (widgetId?: string | number) => void;
    };
  }
}

const WEB3FORMS_HCAPTCHA_SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

function ContactPage() {
  const [form, setForm] = useState({ company:'', name:'', email:'', topic:'構想段階', message:'' });
  const [botcheck, setBotcheck] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'captcha'>('idle');
  const pending = useRef(false);
  const captchaContainerRef = useRef<HTMLDivElement | null>(null);
  const captchaWidgetIdRef = useRef<string | number | null>(null);
  useEffect(() => {
    let cancelled = false;
    const renderWidget = () => {
      if (cancelled || !captchaContainerRef.current || !window.hcaptcha || captchaWidgetIdRef.current !== null) return;
      captchaWidgetIdRef.current = window.hcaptcha.render(captchaContainerRef.current, {
        sitekey: WEB3FORMS_HCAPTCHA_SITE_KEY,
        callback: (token: string) => {
          setCaptchaToken(token);
          setStatus(current => (current === 'captcha' ? 'idle' : current));
        },
        'expired-callback': () => setCaptchaToken(''),
        'error-callback': () => setCaptchaToken(''),
      });
    };
    if (window.hcaptcha) {
      renderWidget();
    } else {
      const scriptSrc = 'https://js.hcaptcha.com/1/api.js?render=explicit&hl=ja';
      let script = document.querySelector(`script[src="${scriptSrc}"]`) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.src = scriptSrc;
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', renderWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener('load', renderWidget);
        if (captchaWidgetIdRef.current !== null && window.hcaptcha?.remove) {
          window.hcaptcha.remove(captchaWidgetIdRef.current);
          captchaWidgetIdRef.current = null;
        }
      };
    }
    return () => {
      cancelled = true;
      if (captchaWidgetIdRef.current !== null && window.hcaptcha?.remove) {
        window.hcaptcha.remove(captchaWidgetIdRef.current);
        captchaWidgetIdRef.current = null;
      }
    };
  }, []);
  const update = (key:string, value:string) => {
    if (pending.current) return;
    setForm(current => ({ ...current, [key]: value }));
    setStatus('idle');
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending.current || botcheck) return;
    if (!captchaToken) {
      setStatus('captcha');
      return;
    }
    pending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '81cbe5cc-9d96-4cc1-824f-140802c16f9b',
          subject: 'Specdest Webサイトからの無料相談',
          from_name: 'Specdest Website',
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          topic: form.topic,
          message: form.message.trim(),
          botcheck,
          'h-captcha-response': captchaToken,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error('Web3Forms rejected submission');
      trackEvent('contact_submit', { method: 'web3forms' });
      setStatus('success');
      setForm({ company:'', name:'', email:'', topic:'構想段階', message:'' });
    } catch {
      setStatus('error');
    } finally {
      pending.current = false;
      setCaptchaToken('');
      if (captchaWidgetIdRef.current !== null) window.hcaptcha?.reset(captchaWidgetIdRef.current);
    }
  };
  return <main className="subpage"><section className="subhero"><div className="shell"><div className="eyebrow">Contact</div><h1>無料相談</h1><p>要件が固まっていない段階でも構いません。現在の課題、検討状況、実現したいことをお聞かせください。</p></div></section><section className="section contact-content"><div className="shell contact-form-layout"><div><div className="eyebrow">Project Inquiry</div><h2>お問い合わせ内容を、<br/>直接送信。</h2><p className="lead">フォームからお問い合わせを送信できます。メールアプリを開く必要はありません。</p><p>初回のご相談に、機密情報や個人情報を含む資料の原本は不要です。課題の概要だけでもご相談いただけます。</p><div className="contact-direct"><a href="mailto:info@specdest.com">info@specdest.com ↗</a><a href="tel:+815058965929">050-5896-5929</a></div></div><form className="inquiry-form" onSubmit={submit}><input className="form-botcheck" type="text" name="botcheck" value={botcheck} onChange={e=>setBotcheck(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" /><label>会社名<input disabled={status === 'sending'} value={form.company} onChange={e=>update('company',e.target.value)} autoComplete="organization" /></label><label><span className="field-label">お名前 <span className="required-badge">必須</span></span><input disabled={status === 'sending'} required value={form.name} onChange={e=>update('name',e.target.value)} autoComplete="name" /></label><label><span className="field-label">メールアドレス <span className="required-badge">必須</span></span><input disabled={status === 'sending'} required type="email" value={form.email} onChange={e=>update('email',e.target.value)} autoComplete="email" /></label><label>現在の検討状況<select disabled={status === 'sending'} value={form.topic} onChange={e=>update('topic',e.target.value)}><option>構想段階</option><option>要件を整理している</option><option>開発会社を探している</option><option>既存システムを改善したい</option><option>AI・自動化を検討している</option><option>その他</option></select></label><label><span className="field-label">相談内容 <span className="required-badge">必須</span></span><textarea disabled={status === 'sending'} required rows={7} value={form.message} onChange={e=>update('message',e.target.value)} placeholder="現在の課題、実現したいこと、希望時期など"></textarea></label><div className="form-captcha" ref={captchaContainerRef} /><button type="submit" disabled={status === 'sending'}>{status === 'sending' ? '送信中...' : '相談内容を送信する ↗'}</button><div className={`form-feedback${status === 'success' || status === 'error' || status === 'captcha' ? ` form-feedback--${status}` : ''}`} role={status === 'error' || status === 'captcha' ? 'alert' : 'status'} aria-live="polite">{status === 'captcha' && <><strong>認証が必要です</strong><span>送信前に上の hCaptcha 認証を完了してください。</span></>}{status === 'success' && <><strong>お問い合わせを送信しました</strong><span>ありがとうございます。内容を確認のうえ、担当者よりご連絡いたします。</span></>}{status === 'error' && <><strong>送信できませんでした</strong><span>時間をおいて再度お試しいただくか、<a href="mailto:info@specdest.com">info@specdest.com</a> まで直接メールでお問い合わせください。</span></>}</div><small>送信前に<Link to="/privacy">プライバシーポリシー</Link>をご確認ください。</small></form></div></section></main>;
}

export function App() {
  useSeo();
  return <><Header /><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/solutions" element={<SolutionsPage />} />
    {solutionItems.map((item)=><Route key={item.slug} path={`/solutions/${item.slug}`} element={<StructuredDetailPage eyebrow="Solution" title={item.title} parentPath="/solutions" parentLabel="ソリューション" detail={solutionDetails[item.slug]} imageKey={item.slug} relatedGuides={solutionGuideLinks[item.slug]} />} />)}
    <Route path="/challenges" element={<ChallengesPage />} />
    {challengeItems.map((item)=><Route key={item.slug} path={`/challenges/${item.slug}`} element={<StructuredDetailPage eyebrow="Challenge" title={item.title} parentPath="/challenges" parentLabel="課題から探す" detail={challengeDetails[item.slug]} imageKey={item.slug} buyerAnswers={challengeBuyerAnswers[item.slug]} />} />)}
    <Route path="/approach" element={<ApproachPage />} />
    <Route path="/cases" element={<CasesPage />} />
    {caseItems.map((item)=><Route key={item.slug} path={`/cases/${item.slug}`} element={<CaseDetailPage item={item} />} />)}
    <Route path="/insights" element={<InsightsPage />} />
    {insightItems.map((item)=><Route key={item.slug} path={`/insights/${item.slug}`} element={<InsightDetailPage item={item} />} />)}
    <Route path="/company" element={<CompanyPage />} />
    <Route path="/company/about" element={<Navigate to="/company" replace />} />
    <Route path="/company/philosophy" element={<PhilosophyPage />} />
    {companyItems.filter((item)=>item.slug==='profile').map((item)=><Route key={item.slug} path={`/company/${item.slug}`} element={<CompanyDetailPage item={item} />} />)}
    <Route path="/services/business-system-development" element={<SeoServicePage slug="business-system-development" />} />
    <Route path="/services/ai-automation-development" element={<SeoServicePage slug="ai-automation-development" />} />
    <Route path="/services/web-system-development" element={<SeoServicePage slug="web-system-development" />} />
    <Route path="/services/mvp-development" element={<SeoServicePage slug="mvp-development" />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/privacy" element={<PrivacyPage />} />
    <Route path="/terms" element={<TermsPage />} />
  </Routes><Footer /></>;
}
