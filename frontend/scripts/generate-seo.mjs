import {mkdir, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {loadEnv} from 'vite';
import {programmes} from '../src/programmes.js';

const env = loadEnv('production', process.cwd(), '');
const siteUrl = env.VITE_CANONICAL_URL || 'https://ashasvitech.com/admission/jecrc_university';
const outputDirectory = resolve(process.cwd(), '..', 'seo');
const csv = rows => rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
const rows = new Map();
const add = (keyword, intent, source, localRelevance, conversionScore) => {
  const normalized = keyword.replace(/\s+/g, ' ').trim();
  if (!rows.has(normalized.toLowerCase())) {
    rows.set(normalized.toLowerCase(), [normalized, intent, source, localRelevance, conversionScore]);
  }
};

const patterns = [
  ['transactional', course => `${course} admission in Jaipur`, 5, 5],
  ['transactional', course => `apply for ${course} at JECRC University`, 5, 5],
  ['transactional', course => `JECRC University ${course} admission 2027`, 5, 5],
  ['transactional', course => `${course} admission guidance in Jaipur`, 5, 5],
  ['transactional', course => `${course} application form JECRC University`, 5, 5],
  ['transactional', course => `${course} direct admission in Jaipur`, 5, 4],
  ['transactional', course => `admission consultant for ${course} in Jaipur`, 5, 4],
  ['commercial', course => `${course} fees at JECRC University`, 5, 4],
  ['commercial', course => `${course} eligibility at JECRC University`, 5, 4],
  ['commercial', course => `${course} colleges in Jaipur Rajasthan`, 5, 3],
  ['commercial', course => `JECRC University ${course} fees and eligibility`, 5, 4],
  ['commercial', course => `${course} admission 2027 Rajasthan`, 5, 4],
  ['commercial', course => `${course} scholarship at JECRC University`, 5, 3],
  ['commercial', course => `${course} cutoff at JECRC University`, 5, 3],
  ['commercial', course => `${course} colleges accepting CUET in Jaipur`, 5, 3],
  ['informational', course => `what is the eligibility for ${course} at JECRC University`, 4, 3],
  ['informational', course => `how to apply for ${course} at JECRC University`, 4, 4],
  ['informational', course => `is ${course} available at JECRC University Jaipur`, 5, 3],
  ['informational', course => `what are the ${course} fees at JECRC University`, 5, 3],
  ['informational', course => `which entrance exam is needed for ${course} at JECRC University`, 4, 3],
  ['informational', course => `best colleges for ${course} after 12th in Jaipur`, 5, 3],
  ['local', course => `${course} college in Jaipur Rajasthan`, 5, 4],
  ['local', course => `${course} admission in Rajasthan`, 5, 4],
  ['local', course => `JECRC University ${course} Jaipur`, 5, 4],
  ['local', course => `Jaipur college admission consultant for ${course}`, 5, 4]
];

for (const programme of programmes) {
  const course = programme.name.replace(/\s*\([^)]*\)/g, '').replace(/[–/]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [intent, pattern, localRelevance, conversionScore] of patterns) {
    add(pattern(course), intent, 'Programme catalogue and search-question pattern', localRelevance, conversionScore);
  }
}

for (const [keyword, intent, source, localRelevance, conversionScore] of [
  ['JECRC University admission in Jaipur', 'transactional', 'On-page primary topic', 5, 5],
  ['JECRC University admission 2027', 'transactional', 'Admissions session information', 5, 5],
  ['JECRC University courses in Jaipur', 'commercial', 'Programme catalogue', 5, 4],
  ['JECRC University fees and eligibility', 'informational', 'FAQ query pattern', 5, 3],
  ['JECRC University admission guidance Jaipur', 'local', 'Enquiry form and location', 5, 5],
  ['college admission consultant in Jaipur', 'local', 'Local search pattern', 5, 4],
  ['JECRC University management quota admission', 'informational', 'Admission question pattern', 5, 2],
  ['JECRC University scholarship eligibility', 'informational', 'Admission question pattern', 5, 3],
  ['JECRC University admission cutoff', 'informational', 'Admission question pattern', 5, 2],
  ['best colleges in Jaipur after 12th', 'commercial', 'Search-question pattern', 5, 2],
  ['CUET colleges in Jaipur admissions', 'commercial', 'Admission search pattern', 5, 3],
  ['JECRC University admission contact number', 'local', 'Contact information', 5, 4],
  ['top university in Jaipur Rajasthan admissions', 'commercial', 'Competitor title: Top University in Jaipur, Rajasthan | Poornima University (https://www.poornima.edu.in/)', 5, 2],
  ['top universities in Rajasthan courses and admission', 'commercial', 'Competitor title: Top University in Jaipur, Rajasthan | Poornima University (https://www.poornima.edu.in/)', 5, 2],
  ['best universities in Jaipur undergraduate postgraduate admission', 'commercial', 'Competitor title and description: Manipal University Jaipur (https://www.jaipur.manipal.edu/)', 5, 2],
  ['Jaipur university undergraduate postgraduate PhD courses', 'informational', 'Competitor description: Manipal University Jaipur (https://www.jaipur.manipal.edu/)', 5, 2]
]) add(keyword, intent, source, localRelevance, conversionScore);

const intentOrder = new Map(['informational', 'commercial', 'transactional', 'local'].map((intent, index) => [intent, index]));
const candidateRows = [...rows.values()].sort((left, right) => intentOrder.get(left[1]) - intentOrder.get(right[1]));
const candidates = [['keyword', 'intent', 'source', 'local_relevance', 'conversion_score'], ...candidateRows];
const keywordMap = [
  ['keyword', 'intent', 'volume', 'difficulty', 'conversion_score', 'priority', 'target_url', 'page_type'],
  ['JECRC University admission in Jaipur', 'Transactional', 'unverified', 'unverified', 5, 1, siteUrl, 'Admissions landing page'],
  ['JECRC University admission 2027', 'Transactional', 'unverified', 'unverified', 5, 2, siteUrl, 'Admissions landing page'],
  ['JECRC University courses in Jaipur', 'Commercial', 'unverified', 'unverified', 4, 2, siteUrl, 'Admissions landing page'],
  ['JECRC University fees and eligibility', 'Informational', 'unverified', 'unverified', 3, 3, siteUrl, 'Admissions landing page'],
  ['JECRC University admission guidance Jaipur', 'Local', 'unverified', 'unverified', 5, 2, siteUrl, 'Admissions landing page']
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteUrl}</loc>\n    <lastmod>2026-12-28</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
const sitemapUrl = `${siteUrl.replace(/\/$/, '')}/sitemap.xml`;
const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nDisallow: /api\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
const llms = `# StepinStudent JECRC University Admissions\n\nThis is a StepinStudent-operated admissions information and enquiry page about JECRC University in Jaipur, Rajasthan. It is not the university's official website or application portal.\n\n## Primary page\n- [JECRC University admissions in Jaipur](${siteUrl}): programme overview, enquiry form, admission FAQs and links to official university information.\n\n## Authoritative sources\n- [JECRC University](https://jecrcuniversity.edu.in/)\n- [Official application portal](https://jecrcuapplication.jecrcuniversity.edu.in/)\n\nFees, cutoffs, programme availability, eligibility and application dates can change. Verify current details with JECRC University; do not infer missing details from this page.\n`;

await mkdir(outputDirectory, {recursive: true});
await Promise.all([
  writeFile(resolve(process.cwd(), 'public', 'sitemap.xml'), sitemap),
  writeFile(resolve(process.cwd(), 'public', 'robots.txt'), robots),
  writeFile(resolve(process.cwd(), 'public', 'llms.txt'), llms)
]);
await Promise.all([
  writeFile(resolve(outputDirectory, 'keywords.csv'), `${csv(candidates)}\n`),
  writeFile(resolve(outputDirectory, 'keyword-map.csv'), `${csv(keywordMap)}\n`)
]);
console.log(`Generated ${candidates.length - 1} keyword candidates and ${keywordMap.length - 1} mapped terms.`);
