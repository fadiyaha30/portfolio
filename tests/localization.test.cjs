const assert = require('node:assert/strict');
const { readFileSync, existsSync, statSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const { createRequire } = require('node:module');
const { test } = require('node:test');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

// Compile the actual shared components so both languages are tested before a build.
const cache = new Map();
function loadTypeScript(file, environment) {
  file = resolve(__dirname, '..', file);
  if (!existsSync(file) || statSync(file).isDirectory()) {
    file = ['.ts', '.tsx', '/index.ts'].map(ext => file + ext).find(existsSync);
  }
  if (!file) throw new Error('Module not found');
  if (!environment && cache.has(file)) return cache.get(file).exports;
  const output = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2017,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText;
  const module = { exports: {} };
  if (!environment) cache.set(file, module);
  const nodeRequire = createRequire(file);
  const requireSource = specifier => specifier.startsWith('.')
    ? loadTypeScript(resolve(dirname(file), specifier))
    : specifier === 'react' && environment ? environment.react : nodeRequire(specifier);
  new Function('require', 'module', 'exports', 'window', 'document', output)(
    requireSource, module, module.exports, environment?.window, environment?.document);
  return module.exports;
}

const Portfolio = loadTypeScript('components/Portfolio.tsx').default;
const Document = loadTypeScript('components/Document.tsx').default;
const { getMetadata } = loadTypeScript('lib/i18n/metadata.ts');

for (const locale of ['en', 'ja']) {
  test(`${locale} renders a complete localized portfolio and accessible language links`, () => {
    const html = renderToStaticMarkup(React.createElement(Document, { locale },
      React.createElement(Portfolio, { locale })));
    assert.ok(html.includes(`<html lang="${locale}">`));
    const skills = html.slice(html.indexOf('<section id="skills"'), html.indexOf('<section id="education"'));
    const [technologyGrid, aiEngineering] = skills.split('<section aria-labelledby="ai-engineering-heading"');
    assert.match(technologyGrid, /skills-grid grid grid-cols-2 .*compact:grid-cols-1/);
    assert.doesNotMatch(technologyGrid, /<button|filter-status|Core expertise|Broader engineering experience/);
    const cards = [...technologyGrid.matchAll(/class="skill-card [^"]*">(.*?)<\/div>/g)].map(match => match[1]);
    const categories = locale === 'ja'
      ? ['言語', 'フロントエンド', 'バックエンド・データ', 'インフラ・デプロイ', 'テスト・開発ツール', '分析・外部連携']
      : ['Languages', 'Frontend', 'Backend &amp; data', 'Infrastructure &amp; delivery', 'Testing &amp; tools', 'Analytics &amp; integrations'];
    const technologies = [
      'TypeScript · JavaScript · PHP · Python · SQL · HTML · CSS',
      'React · Next.js · Tailwind CSS · Inertia.js',
      'Laravel · Next.js API Routes · NextAuth.js · GraphQL · Supabase (Realtime) · Prisma · Strapi · MySQL · PostgreSQL · SQLite · Laravel Sanctum · Laravel Reverb',
      'AWS (EC2, S3) · Vercel · Coolify · Cloudinary · Heroku · Docker · GitHub Actions · Render · Neon · LocalStack',
      'Git · Playwright · Vitest · Pest',
      'GA4 · Looker Studio · SEO · Stripe',
    ];
    assert.deepEqual(cards.map(card => card.match(/<h3[^>]*>(.*?)<\/h3>/)[1]), categories);
    for (const [index, card] of cards.entries()) {
      const parts = [...card.matchAll(/<span class="whitespace-nowrap">([^<]+)<\/span>/g)];
      assert.equal(parts.map(match => match[1].replace(/ ·$/, '')).join(' · ').replace(', · ', ', '), technologies[index]);
    }
    assert.match(cards[0], /font-semibold[^>]*><span[^>]*>TypeScript ·<\/span> <span[^>]*>JavaScript<\/span>/);
    assert.match(cards[1], /font-semibold[^>]*><span[^>]*>React ·<\/span> <span[^>]*>Next\.js<\/span>/);
    assert.match(aiEngineering, locale === 'ja' ? /AIを活用した開発.*検証する/ : /AI-Assisted Engineering.*Validate/);
    const education = html.slice(html.indexOf('<section id="education"'), html.indexOf('<section id="certifications"'));
    const credentials = html.slice(html.indexOf('<section id="certifications"'), html.indexOf('<section id="contact"'));
    assert.match(education, /href="#thesis"/);
    assert.match(education, locale === 'ja' ? /理学士（電子工学・計測）.*2019年7月〜2024年2月/ : /Bachelor of Science.*July 2019 – February 2024/);
    assert.match(credentials, locale === 'ja' ? /インドネシア語.*母語/ : /Indonesian.*Native/);
    assert.match(credentials, locale === 'ja' ? /JLPT N3に向けて学習中/ : /Studying for JLPT N3/);
    const thesis = html.slice(html.indexOf('id="thesis"'), html.indexOf('<section id="certifications"'));
    const [thesisLabel, thesisTitle, researchDescription, methodology, results, ...flow] = locale === 'ja'
      ? ['卒業研究', '画像認識による車両検出と自動遮断機の制御', 'コンピュータビジョンとハードウェアを組み合わせ、車両を検出して遮断機を自動制御する試作機を開発しました。研究では、模型車両を使った実験環境で検証を行いました。', '研究手法', '模型車両60台のデータセットを用いてYOLOv5sとYOLOv5lを比較しました。論文で報告された精度はそれぞれ76.5%と78.1%で、より高い精度を示したYOLOv5lを試作機に採用しました。', 'ESP32-CAMで撮影', 'YOLOv5で物体検出', 'Arduinoで制御', 'サーボで遮断機を開閉']
      : ['UNDERGRADUATE THESIS', 'Computer Vision-Based Vehicle Detection and Automatic Barrier System', 'Developed a prototype that integrates computer vision and hardware to detect vehicles and automatically control a barrier, using toy cars in a controlled research environment.', 'Research methodology', 'Compared YOLOv5s and YOLOv5l using a dataset of 60 toy cars. YOLOv5l achieved a higher reported accuracy of 78.1% compared with 76.5% and was selected for the prototype.', 'ESP32-CAM image capture', 'YOLOv5 object detection', 'Arduino control', 'Servo-operated barrier'];
    const [overview, details] = thesis.split('<details');
    assert.equal([...thesis.matchAll(/<details\b/g)].length, 1);
    for (const copy of [thesisLabel, thesisTitle, researchDescription]) assert.ok(overview.includes(copy));
    const diagram = overview.match(/<figure\b[^>]*>.*?<\/figure>/)[0];
    assert.deepEqual([...diagram.matchAll(/<li\b.*?<\/li>/g)].map(match => match[0].replace(/<[^>]+>|→/g, '')), flow);
    const tags = overview.slice(overview.indexOf('</figure>'));
    assert.deepEqual([...tags.matchAll(/<span[^>]*>([^<]+)<\/span>/g)].map(match => match[1]), ['Python', 'YOLOv5', 'Arduino C/C++', 'ESP32-CAM']);
    assert.doesNotMatch(overview, /Simulasi Deteksi Mobil|76\.5%|78\.1%/);
    assert.doesNotMatch(details.split('>')[0], /\bopen=/);
    assert.ok(details.includes(`>${methodology} `));
    assert.ok(details.includes(results));
    assert.match(thesis, /href="https:\/\/etd.repository.ugm.ac.id\/penelitian\/detail\/233753"/);
    const hero = html.slice(html.indexOf('<section class="hero '), html.indexOf('<section id="achievements"'));
    assert.match(hero, locale === 'ja' ? /2024年から本番環境で稼働するアプリケーション/ : /production applications since 2024/);
    assert.match(hero, /datetime="2024-04"/i);
    const achievements = html.slice(html.indexOf('<section id="achievements"'), html.indexOf('<section id="about"'));
    const experience = html.slice(html.indexOf('<section id="experience"'), html.indexOf('<section id="work"'));
    const evaluationName = locale === 'ja' ? '360度評価SaaS' : '360° Employee Evaluation SaaS';
    assert.ok(experience.includes(evaluationName));
    const [achievementHeading, projectAction, ...achievementTitles] = locale === 'ja'
      ? ['主な実績', 'プロジェクトを見る', '月間ページビュー', 'SaaSの管理機能', '単独開発']
      : ['Selected Achievements', 'View project', 'Monthly Page Views', 'SaaS Administration', 'Independent Development'];
    assert.match(achievements, /grid grid-cols-3 .*compact:grid-cols-1/);
    assert.ok(achievements.includes(`>${achievementHeading}</h2>`));
    assert.doesNotMatch(achievements, /Engineering with real-world impact|現場で役立つ仕組みをつくる/);
    const achievementCards = [...achievements.matchAll(/<article[^>]*>(.*?)<\/article>/gs)].map(match => match[1]);
    assert.deepEqual(achievementCards.map(card => card.match(/<h3[^>]*>(.*?)<\/h3>/)[1]), achievementTitles);
    const projectNames = ['Aeta', evaluationName, 'PIARY FAQ'];
    const achievementTargets = ['experience-aeta', 'experience-360-evaluation', 'experience-piary-faq'];
    for (const [index, card] of achievementCards.entries()) {
      assert.ok(card.includes(`href="#${achievementTargets[index]}"`));
      assert.ok(card.includes(`>${projectAction}<span class="sr-only"> — ${projectNames[index]}</span>`));
    }
    const companyProjects = [...experience.matchAll(/<article\b[^>]*class="nested-project [^"]*"[^>]*>(.*?)<\/article>/gs)];
    assert.equal(companyProjects.length, 5);
    const contributions = locale === 'ja'
      ? [/月間ページビューランキングで1位/, /単独で設計・実装/, /設計から実装・テスト・公開まで一人で/, /開発・リリースフローを復旧/, /既存の管理システムの引き継ぎ/]
      : [/reached #1 in Aeta/, /Independently designed and implemented the Operator Admin area/, /Independently designed, built, tested, and released/, /restoring the development and release workflow/, /Taking ownership of the existing management system/];
    for (const [index, [, card]] of companyProjects.entries()) {
      const [overview, details] = card.split('<details');
      assert.match(overview, /<h4.*?<\/h4>.*project-role.*project-context.*class="tags /);
      assert.doesNotMatch(overview, contributions[index]);
      assert.doesNotMatch(details.split('>')[0], /\bopen=/);
      assert.match(details, contributions[index]);
    }
    const [enkaiOverview, enkaiDetails] = companyProjects[4][1].split('<details');
    const [enkaiRole, enkaiPeriod, enkaiTeam, enkaiLabel, ...enkaiResponsibilities] = locale === 'ja'
      ? ['メイン開発担当兼プロジェクトマネージャー', '2026年11月〜現在', '2名体制', '担当したこと', '2名体制で開発を主導し、プロジェクト管理も担当しています。', '既存の管理システムの引き継ぎを進めています。', '既存のコードベースを確認し、システムが支える業務フローを把握しています。', '関係者と要件をすり合わせ、開発の優先順位を調整しています。']
      : ['Primary Developer &amp; Project Manager', 'Nov 2026 — Present', 'Team of 2', 'My contributions', 'Leading development and managing the project within a two-person team.', 'Taking ownership of the existing management system.', 'Reviewing the existing codebase and learning the business workflows it supports.', 'Coordinating requirements and development priorities with the relevant stakeholders.'];
    for (const meta of [enkaiRole, enkaiPeriod, enkaiTeam]) assert.ok(enkaiOverview.includes(meta));
    for (const copy of [enkaiLabel, ...enkaiResponsibilities]) assert.ok(enkaiDetails.includes(copy));
    const [aetaOverview, aetaDetails] = companyProjects[0][1].split('<details');
    assert.match(aetaOverview, /href="https:\/\/www.aeta-baby.jp\/"/);
    assert.doesNotMatch(aetaOverview, /weight-calculation/);
    assert.match(aetaDetails, /href="https:\/\/www.aeta-baby.jp\/weight-calculation"/);
    for (const target of ['experience-aeta', 'experience-360-evaluation', 'experience-piary-faq']) {
      assert.ok(achievements.includes(`href="#${target}"`) && experience.includes(`id="${target}"`));
    }
    assert.match(experience, /Stripe.*Laravel Reverb/);
    const navigation = html.slice(html.indexOf('<nav id="main-navigation"'), html.indexOf('</nav>'));
    const contact = html.slice(html.indexOf('<section id="contact"'), html.indexOf('</main>'));
    const [experienceLabel, resumeLabel, availability, requestSubject] = locale === 'ja'
      ? ['職務経歴を見る', '応募書類のご案内', '英語・日本語の応募書類は、ご希望に応じてお送りします。', '応募書類の送付依頼']
      : ['View my experience', 'View résumé options', 'Available in English and Japanese upon request.', 'Résumé request'];
    assert.ok(hero.includes(`href="#experience">${experienceLabel}`));
    assert.ok(hero.includes(`href="#contact">${resumeLabel}`));
    assert.ok(hero.includes('href="mailto:fayadin.work@gmail.com"'));
    assert.ok(hero.includes('href="https://github.com/fadiyaha30"'));
    const sectionOrder = ['home', 'achievements', 'about', 'experience', 'work', 'skills', 'education', 'certifications', 'contact'];
    assert.deepEqual([...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]), sectionOrder);
    assert.deepEqual([...navigation.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), sectionOrder.slice(2));
    const numbers = [...html.matchAll(/class="number [^"]+" aria-hidden="true">(\d{2})<\/span>/g)];
    assert.deepEqual(numbers.map(match => match[1]), ['01', '02', '03', '04', '05', '06']);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.equal(ids.filter(id => id === target).length, 1, `Anchor #${target} must have one target`);
    }
    assert.match(hero, /srcSet="[^"]*faya-480\.webp 480w, [^"]*faya-800\.webp 800w"/i);
    assert.match(hero, /fetchPriority="high"/i);
    const [contactHeading, contactDescription] = locale === 'ja'
      ? ['お問い合わせ', 'お仕事や共同開発のご相談など、お気軽にご連絡ください。']
      : ['Let&#x27;s connect.', 'Feel free to reach out for opportunities, collaborations, or just to say hello.'];
    assert.ok(contact.includes(`>${contactHeading}</h2>`));
    assert.ok(contact.includes(contactDescription));
    assert.doesNotMatch(contact, /Get in touch|build something meaningful/);
    assert.ok(contact.includes(availability));
    assert.ok(contact.includes('href="mailto:fayadin.work@gmail.com"'));
    assert.ok(contact.includes('href="https://github.com/fadiyaha30"'));
    assert.ok(contact.includes('href="https://www.wantedly.com/id/faya"'));
    assert.ok(contact.includes(`href="mailto:fayadin.work@gmail.com?subject=${encodeURIComponent(requestSubject)}"`));
    assert.doesNotMatch(contact, /\bdownload=|href="[^"]+\.pdf/);
    assert.match(html, /Fadiyah/);
    assert.match(html, /Adiningsih/);
    assert.match(html, /mailto:fayadin.work@gmail.com/);
    assert.match(html, /https:\/\/github.com\/fadiyaha30/);
    const work = html.slice(html.indexOf('<section id="work"'), html.indexOf('<section id="skills"'));
    const projectGrid = work.match(/class="(personal-projects [^"]+)"/)[1];
    assert.match(projectGrid, /\bgrid-cols-3\b.*\bitems-stretch\b.*\bmenu:grid-cols-1\b/);
    assert.doesNotMatch(projectGrid, /details\[open\]/);
    const projectCards = [...work.matchAll(/<article class="([^"]+)">(.*?)<\/article>/g)];
    assert.deepEqual(projectCards.map(card => card[2].match(/<h3[^>]*>(.*?)<\/h3>/)[1]),
      ['Futari · ふたり', 'JP-Dict', 'Travel Log']);
    assert.equal(new Set(projectCards.map(card => card[1])).size, 1);
    assert.doesNotMatch(work, /id="thesis"|Featured project|注目のプロジェクト|<img/);
    const descriptions = [...work.matchAll(/<details\b([^>]*)>/g)];
    assert.equal(descriptions.length, 3);
    assert.ok(descriptions.every(detail => !/\bopen=/.test(detail[1])));
    const expectedProjects = locale === 'ja' ? [
      ['公開中', '二人で学ぶ日本語', '別々の端末で学習内容を同期し、二人で練習できるJLPT N3向けの学習アプリです。', '公開アプリを見る'],
      ['公開中', '日本語辞書・学習アプリ', '辞書検索、文法レッスン、クイズ、学習記録などの個人向け機能を備えた日本語学習アプリです。', '公開アプリを見る'],
      ['開発中', 'プライベートな旅行日記', '旅先でのメモや写真、食事の思い出をまとめ、選んだ旅行だけを共有できるように設計したプライベートな旅行日記です。', 'プレビューを見る'],
    ] : [
      ['Live', 'Collaborative Japanese Learning', 'An interactive JLPT N3 study app for two people, with synchronized learning activities across separate devices.', 'Live app'],
      ['Live', 'Japanese Dictionary &amp; Learning App', 'A Japanese learning app combining dictionary search, grammar lessons, quizzes, and personalized study tools.', 'Live app'],
      ['In development', 'Private Travel Diary', 'A private travel diary designed to keep notes, photos, and food memories together, with selective trip sharing.', 'Preview'],
    ];
    const projectStacks = [
      ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vitest'],
      ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Mantine', 'NextAuth.js', 'SQLite'],
      ['Next.js', 'TypeScript', 'Laravel', 'Sanctum', 'PostgreSQL', 'Docker', 'Pest'],
    ];
    const travelArchitecture = locale === 'ja' ? /PostgreSQLを使うLaravel API.*同一オリジン.*Sanctum/ : /Laravel API.*PostgreSQL.*same origin.*Sanctum/;
    const technicalEvidence = [/Supabase Realtime/, /JMdict.*Kuroshiro/, travelArchitecture];
    for (const [index, [, , card]] of projectCards.entries()) {
      const [status, subtitle, description, linkLabel] = expectedProjects[index];
      const [overview, expandable] = card.split('<details');
      const [details, actions] = expandable.split('</details>');
      for (const copy of [status, subtitle, description]) assert.ok(overview.includes(`>${copy}<`));
      assert.deepEqual([...overview.matchAll(/<span[^>]*bg-\[#e1e9f273\][^>]*>([^<]+)<\/span>/g)].map(match => match[1]), projectStacks[index]);
      assert.doesNotMatch(overview, technicalEvidence[index]);
      assert.match(details, technicalEvidence[index]);
      assert.ok(actions.includes(`>${linkLabel}<`));
    }
    assert.ok(education.includes('id="thesis"'));
    assert.match(work, locale === 'ja' ? /実機2台での受け入れテストは今後の課題です。/ : /Two-phone acceptance testing is still pending./);
    assert.doesNotMatch(html, /Cycling Pit Stops/);
    for (const url of [
      'https://futari-benkyoukai-n3.vercel.app',
      'https://github.com/fadiyaha30/futari',
      'https://jp-dict-five.vercel.app/',
      'https://github.com/fadiyaha30/jp-dict',
      'https://travel-log-lake-omega.vercel.app',
      'https://github.com/fadiyaha30/travel-log',
    ]) {
      assert.ok(html.includes(`href="${url}"`));
    }
    for (const id of ['about', 'experience', 'education', 'certifications', 'work', 'skills', 'contact']) {
      assert.ok(html.includes(`id="${id}"`));
    }
    assert.match(html, /href="\/" lang="en" hrefLang="en"/);
    assert.match(html, /href="\/ja" lang="ja" hrefLang="ja"/);
    assert.ok(html.includes(`href="${locale === 'ja' ? '/ja' : '/'}" lang="${locale}" hrefLang="${locale}" aria-label="${locale === 'ja' ? '日本語' : 'English'}" aria-current="page"`));
    if (locale === 'ja') {
      for (const text of ['フルスタックエンジニア', 'キャリアの歩み', '2022年5月〜7月', '妊娠中の体重管理', '二人で学ぶ日本語', 'プライベートな旅行日記', '開発中']) {
        assert.ok(html.includes(text), `Missing Japanese content: ${text}`);
      }
      for (const text of ['View my experience', 'View résumé options', 'My contributions', 'In development']) {
        assert.ok(!html.includes(text), `Untranslated content: ${text}`);
      }
    } else {
      assert.ok(html.includes('Full Stack Developer'));
      assert.ok(html.includes('View my experience'));
      assert.ok(html.includes('May — Jul 2022 · Internship'));
      assert.ok(html.includes('In development'));
    }
  });
}

test('language metadata has distinct canonical URLs and reciprocal language alternatives', () => {
  for (const locale of ['en', 'ja']) {
    const metadata = getMetadata(locale);
    assert.equal(metadata.alternates.canonical, locale === 'ja' ? '/ja' : '/');
    assert.deepEqual(metadata.alternates.languages, { en: '/', ja: '/ja', 'x-default': '/' });
    assert.ok(metadata.title.includes(locale === 'ja' ? 'ソフトウェアエンジニア' : 'Software Engineer'));
    assert.match(metadata.title, /Fadiyah Adiningsih \(Faya\)/);
    assert.equal(metadata.openGraph.title, metadata.title);
    assert.equal(metadata.openGraph.description, metadata.description);
    assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
    assert.equal(metadata.openGraph.locale, locale === 'ja' ? 'ja_JP' : 'en_US');
    assert.equal(metadata.twitter.card, 'summary_large_image');
    for (const image of [metadata.openGraph.images[0], metadata.twitter.images[0]]) {
      assert.ok(existsSync(resolve(__dirname, '../public' + image.url)));
    }
  }
});

test('language switcher keeps known fragments across locales and drops unknown fragments', () => {
  let anchor = '';
  let effect;
  const listeners = new Map();
  const window = {
    location: { hash: '#thesis' },
    addEventListener: (type, callback) => listeners.set(type, callback),
    removeEventListener: type => listeners.delete(type),
  };
  const document = { getElementById: id => ['thesis', 'experience-aeta'].includes(id) ? {} : null };
  const react = {
    useState: () => [anchor, value => { anchor = value; }],
    useEffect: callback => { effect = callback; },
  };
  const Switcher = loadTypeScript('components/LanguageSwitcher.tsx', {window, document, react}).default;
  const render = locale => renderToStaticMarkup(Switcher({locale}));
  assert.match(render('en'), /href="\/ja"/);
  const cleanup = effect();
  assert.match(render('en'), /href="\/ja#thesis"/);
  window.location.hash = '#experience-aeta';
  listeners.get('hashchange')();
  assert.match(render('ja'), /href="\/#experience-aeta"/);
  window.location.hash = '#unknown';
  listeners.get('hashchange')();
  assert.match(render('en'), /href="\/ja"/);
  cleanup();
  assert.equal(listeners.size, 0);
});

test('header tracks anchor offsets and closes its mobile menu on Escape or navigation', () => {
  const values = [];
  let hook = 0;
  let frame;
  let focused;
  const listeners = new Map();
  const effects = [];
  const tops = { home: -1000, about: 96, experience: 400, work: 900 };
  const document = {
    documentElement: { scrollHeight: 2400 },
    getElementById: id => ({
      getBoundingClientRect: () => ({ top: tops[id] ?? 1000 }),
      focus: options => { focused = { id, options }; },
    }),
    addEventListener: (type, callback) => listeners.set(type, callback),
    removeEventListener: type => listeners.delete(type),
  };
  const window = {
    innerHeight: 300,
    scrollY: 2000,
    getComputedStyle: () => ({ scrollPaddingTop: '100px' }),
    requestAnimationFrame: callback => { frame = callback; return 1; },
    cancelAnimationFrame() {},
    addEventListener: document.addEventListener,
    removeEventListener: document.removeEventListener,
  };
  const react = {
    useState: initial => {
      const index = hook++;
      if (!(index in values)) values[index] = initial;
      return [values[index], next => { values[index] = typeof next === 'function' ? next(values[index]) : next; }];
    },
    useEffect: callback => { effects.push(callback); },
    useRef: () => ({ current: { focus: () => { focused = { id: 'menu' }; } } }),
  };
  const Header = loadTypeScript('components/Header.tsx', {react, window, document}).default;
  const render = () => {
    hook = 0;
    effects.length = 0;
    return Header({locale: 'en'}).props.children;
  };
  let children = render();
  const unsubscribeScroll = effects[1]();
  const menu = children => children.find(child => child.type === 'button');
  const nav = children => children.find(child => child.type === 'nav').props.children;
  const current = children => nav(children).find(a => a.props['aria-current'])?.props.href;
  assert.equal(current(render()), '#about');
  tops.about = -300;
  tops.experience = 96;
  listeners.get('scroll')();
  frame();
  assert.equal(current(render()), '#experience');
  window.scrollY = 2100;
  listeners.get('scroll')();
  frame();
  children = render();
  assert.equal(current(children), '#contact');

  menu(children).props.onClick();
  children = render();
  assert.equal(menu(children).props['aria-expanded'], true);
  const unsubscribeEscape = effects[0]();
  listeners.get('keydown')({key: 'Escape'});
  assert.deepEqual(focused, {id: 'menu'});
  unsubscribeEscape();
  children = render();
  assert.equal(menu(children).props['aria-expanded'], false);

  menu(children).props.onClick();
  children = render();
  nav(children).find(a => a.props.href === '#education').props.onClick({});
  assert.deepEqual(focused, {id: 'education', options: {preventScroll: true}});
  assert.equal(menu(render()).props['aria-expanded'], false);
  unsubscribeScroll();
  assert.equal(listeners.size, 0);
});

test('indexing routes publish both locales under the production origin', () => {
  const sitemap = loadTypeScript('app/sitemap.ts').default();
  const robots = loadTypeScript('app/robots.ts').default();
  const en = 'https://faya-portfolio.vercel.app/';
  const ja = en + 'ja';
  assert.deepEqual(sitemap.map(entry => entry.url), [en, ja]);
  for (const entry of sitemap) assert.deepEqual(entry.alternates.languages, {en, ja, 'x-default': en});
  assert.deepEqual(robots.rules, { userAgent: '*', allow: '/' });
  assert.equal(robots.sitemap, en + 'sitemap.xml');
});

test('years of experience counts completed years since April 2024', () => {
  const { yearsOfExperience } = loadTypeScript('lib/career.ts');
  assert.equal(yearsOfExperience(new Date(2024, 3, 1)), 0);
  assert.equal(yearsOfExperience(new Date(2026, 2, 31)), 1);
  assert.equal(yearsOfExperience(new Date(2026, 3, 1)), 2);
  assert.equal(yearsOfExperience(new Date(2026, 10, 3)), 2);
  assert.equal(yearsOfExperience(new Date(2027, 2, 31)), 2);
  assert.equal(yearsOfExperience(new Date(2027, 3, 1)), 3);
});
