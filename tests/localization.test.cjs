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
function loadTypeScript(file) {
  file = resolve(__dirname, '..', file);
  if (!existsSync(file) || statSync(file).isDirectory()) {
    file = ['.ts', '.tsx', '/index.ts'].map(ext => file + ext).find(existsSync);
  }
  if (!file) throw new Error('Module not found');
  if (cache.has(file)) return cache.get(file).exports;
  const output = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2017,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  }).outputText;
  const module = { exports: {} };
  cache.set(file, module);
  const nodeRequire = createRequire(file);
  const requireSource = specifier => specifier.startsWith('.')
    ? loadTypeScript(resolve(dirname(file), specifier))
    : nodeRequire(specifier);
  new Function('require', 'module', 'exports', output)(requireSource, module, module.exports);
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
    const skills = html.slice(html.indexOf('<section id="skills"'), html.indexOf('</main>'));
    assert.match(skills, /id="skills-grid"/);
    assert.equal([...skills.matchAll(/class="skill-card /g)].length, 7);
    assert.equal([...skills.matchAll(/aria-controls="skills-grid"/g)].length, 8);
    assert.equal([...skills.matchAll(/aria-pressed="true"/g)].length, 1);
    assert.match(skills, /id="filter-status"[^>]*role="status"/);
    assert.match(skills, /id="ai-engineering-heading"/);
    const localizedHeadings = locale === 'ja'
      ? ['現在の開発の土台', 'AIを活用した開発', '検証する']
      : ['My current engineering foundation.', 'AI-Assisted Engineering', 'Validate'];
    for (const heading of localizedHeadings) assert.ok(skills.includes(heading));
    const education = html.slice(html.indexOf('<section id="education"'), html.indexOf('<section id="certifications"'));
    const credentials = html.slice(html.indexOf('<section id="certifications"'), html.indexOf('<section id="work"'));
    assert.match(education, /href="#thesis"/);
    assert.match(education, locale === 'ja' ? /理学士（電子工学・計測）.*2019年7月〜2024年2月/ : /Bachelor of Science.*July 2019 – February 2024/);
    assert.match(credentials, locale === 'ja' ? /インドネシア語.*母語/ : /Indonesian.*Native/);
    assert.match(credentials, locale === 'ja' ? /JLPT N3に向けて学習中/ : /Studying for JLPT N3/);
    const thesis = html.slice(html.indexOf('id="thesis"'), html.indexOf('<section id="skills"'));
    assert.match(thesis, /Simulasi Deteksi Mobil menggunakan Algoritma YOLO/);
    assert.match(thesis, /YOLOv5s.*width:76\.5%.*76\.5%/);
    assert.match(thesis, /YOLOv5l.*width:78\.1%.*78\.1%/);
    assert.match(thesis, /href="https:\/\/etd.repository.ugm.ac.id\/penelitian\/detail\/233753"/);
    const hero = html.slice(html.indexOf('<section class="hero '), html.indexOf('<section id="achievements"'));
    assert.match(hero, locale === 'ja' ? /2024年から本番環境で稼働するアプリケーション/ : /production applications since 2024/);
    assert.match(hero, /datetime="2024-04"/i);
    const achievements = html.slice(html.indexOf('<section id="achievements"'), html.indexOf('<section id="about"'));
    const experience = html.slice(html.indexOf('<section id="experience"'), html.indexOf('<section id="education"'));
    const evaluationName = locale === 'ja' ? '360度評価SaaS' : '360° Employee Evaluation SaaS';
    assert.ok(achievements.includes(evaluationName) && experience.includes(evaluationName));
    assert.ok(achievements.includes('href="#experience-360-evaluation"'));
    assert.doesNotMatch(achievements, /Employee Evaluation Platform|proxy sign-in/);
    assert.match(experience, /Stripe.*Laravel Reverb/);
    const navigation = html.slice(html.indexOf('<nav id="main-navigation"'), html.indexOf('</nav>'));
    const contact = html.slice(html.indexOf('<section id="contact"'), html.indexOf('</main>'));
    const [experienceLabel, resumeLabel, availability, requestSubject] = locale === 'ja'
      ? ['職務経歴を見る', '応募書類のご案内', 'ご希望に応じて、英語・日本語の応募書類をお送りします。', '応募書類の送付依頼']
      : ['View my experience', 'View résumé options', 'Available in English and Japanese upon request.', 'Résumé request'];
    assert.ok(hero.includes(`href="#experience">${experienceLabel}`));
    assert.ok(hero.includes(`href="#contact">${resumeLabel}`));
    assert.ok(hero.includes('href="mailto:fayadin.work@gmail.com"'));
    assert.ok(hero.includes('href="https://github.com/fadiyaha30"'));
    assert.ok(navigation.includes('href="#contact"'));
    assert.ok(html.indexOf('<section id="skills"') < html.indexOf('<section id="contact"'));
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
    assert.ok(html.indexOf('Futari · ふたり') > -1);
    assert.ok(html.indexOf('Travel Log') > html.indexOf('Futari · ふたり'));
    assert.doesNotMatch(html, /JP-Dict|Cycling Pit Stops/);
    for (const url of [
      'https://futari-benkyoukai-n3.vercel.app',
      'https://github.com/fadiyaha30/futari',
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
      for (const text of ['フルスタックエンジニア', 'キャリアの歩み', '2022年5月〜7月', '妊娠中の体重管理', '二人で学ぶ日本語', 'プライベートな旅行日記', '開発中', 'スキルのカテゴリで絞り込み']) {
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
  }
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
