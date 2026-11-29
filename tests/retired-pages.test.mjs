import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file, dependencies = {}) {
  const code = ts.transpileModule(readFileSync(new URL(file, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const context = { exports: {}, URLSearchParams, require: name => {
    assert.ok(Object.hasOwn(dependencies, name), `Unexpected dependency: ${name}`);
    return dependencies[name];
  } };
  vm.runInNewContext(code, context);
  return context.exports;
}
const { collection } = load('../data/collection.ts');
const navigation = {
  permanentRedirect: destination => { throw Object.assign(new Error('redirect'), { status: 308, destination }); },
  notFound: () => { throw Object.assign(new Error('not found'), { status: 404 }); },
};
const { default: cardPage } = load('../app/cards/[slug]/page.tsx', {
  'next/navigation': navigation,
  '@/lib/collection': { getCollection: () => collection },
});
const { default: megacracksPage } = load('../app/megacracks/page.tsx', { 'next/navigation': navigation });
const cardRequest = (slug, query = {}) => cardPage({ params: Promise.resolve({ slug }), searchParams: Promise.resolve(query) });

test('every retired card page permanently redirects to its terminal record', async () => {
  for (const card of collection) {
    await assert.rejects(cardRequest(card.slug), error => error.status === 308 && error.destination === `/?${new URLSearchParams({ card: card.slug })}`);
  }
});
test('unknown card paths remain 404s instead of redirecting to guessed records', async () => {
  for (const slug of ['does-not-exist', 'https://example.test', '../10']) {
    await assert.rejects(cardRequest(slug), error => error.status === 404);
  }
});
test('retired owner card links preserve only the request to verify the owner session', async () => {
  const card = collection[0];
  await assert.rejects(cardRequest(card.slug, { owner: '1', redirect: 'https://example.test' }), error => {
    const url = new URL(error.destination, 'https://messicards.com');
    return error.status === 308 && url.origin === 'https://messicards.com' && url.searchParams.get('card') === card.slug && url.searchParams.get('owner') === '1' && !url.searchParams.has('redirect');
  });
  await assert.rejects(cardRequest(card.slug, { owner: 'anything-else' }), error => !error.destination.includes('owner'));
});
test('the retired Megacracks page permanently redirects to the terminal run', () => {
  assert.throws(megacracksPage, error => error.status === 308 && error.destination === '/?section=megacracks#collection');
});
