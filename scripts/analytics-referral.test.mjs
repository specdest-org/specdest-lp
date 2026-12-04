import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../src/analytics.ts', import.meta.url), 'utf8');
const javascript = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(javascript).toString('base64');
let sequence = 0;

async function record(t, referrer, search = '') {
  const originalWindow = globalThis.window;
  const originalDocument = globalThis.document;
  t.after(() => { globalThis.window = originalWindow; globalThis.document = originalDocument; });
  const events = [];
  globalThis.window = { location: { origin: 'https://specdest.com', search }, gtag: (...args) => events.push(args) };
  globalThis.document = { referrer };
  const { trackPageView } = await import(moduleUrl + '#' + ++sequence);
  trackPageView('/insights/example', 'Landing');
  trackPageView('/contact', 'Contact');
  return events.filter(([, name]) => name === 'ai_referral').map(([, , value]) => value);
}

test('identifies provider host referrals without emitting raw referrer or duplicate event', async (t) => {
  for (const [host, expected] of [
    ['chat.openai.com', 'chatgpt'], ['a.chatgpt.com', 'chatgpt'], ['gemini.google.com', 'gemini'],
    ['www.perplexity.ai', 'perplexity'], ['copilot.microsoft.com', 'copilot'], ['claude.ai', 'claude'],
  ]) await t.test(host, async (sub) => {
    assert.deepEqual(await record(sub, 'https://' + host + '/chat/private?secret=a'), [{
      referral_source: expected,
      attribution_method: 'referrer',
      landing_page: '/insights/example',
    }]);
  });
});

test('preserves explicit recognized tags, taking priority over the referrer', async (t) => {
  assert.deepEqual(await record(t, 'https://claude.ai/', '?utm_source=Gemini&source=chatgpt&personal=ignored'), [{
    referral_source: 'gemini',
    attribution_method: 'url_parameter',
    landing_page: '/insights/example',
  }]);
});

test('does not label generic search, spoofed hosts, or unknown tags as AI referrals', async (t) => {
  for (const host of ['google.com', 'www.bing.com', 'claude.ai.example.test', 'evilchatgpt.com', '']) {
    await t.test(host || 'direct', async (sub) => {
      assert.deepEqual(await record(sub, host ? 'https://' + host + '/' : '', '?source=unknown'), []);
    });
  }
});
