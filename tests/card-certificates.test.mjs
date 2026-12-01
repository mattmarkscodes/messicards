import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
function load(file, dependencies = {}) {
  const code = ts.transpileModule(readFileSync(new URL(file, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const context = { exports: {}, URL, require: name => dependencies[name] ?? require(name) };
  vm.runInNewContext(code, context);
  return context.exports;
}
const certificates = load('../lib/card-certificates.ts');
const { getPsaCertUrl: url } = certificates;
const { CardCertificate } = load('../components/terminal/CardCertificate.tsx', { '@/lib/card-certificates': certificates });
const card = { condition: 'graded', gradingCompany: 'PSA', certNumber: '12345678' };
const render = value => renderToStaticMarkup(createElement(CardCertificate, { card: value }));

test('a PSA number produces an official cert link, preserving leading zeros', () => {
  assert.equal(url(card), 'https://www.psacard.com/cert/12345678/psa');
  assert.equal(url({ ...card, certNumber: '00123456' }), 'https://www.psacard.com/cert/00123456/psa');
  assert.equal(url({ ...card, gradingCompany: 'PSA/DNA Auto' }), 'https://www.psacard.com/cert/12345678/psa');
  assert.equal(url({ ...card, certUrl: 'https://www.psacard.com/cert/12345678' }), 'https://www.psacard.com/cert/12345678');
});
test('invalid URLs, mismatched certificates, and non-PSA grades never link to PSA', () => {
  for (const certUrl of ['javascript:alert(1)', 'http://www.psacard.com/cert/12345678/psa', 'https://psacard.com.example.test/cert/12345678/psa', 'https://www.psacard.com/cert/87654321/psa', 'https://www.psacard.com/support', 'https://user:pass@www.psacard.com/cert/12345678/psa', 'https://www.psacard.com:444/cert/12345678/psa'])
    assert.equal(url({ ...card, certUrl }), null, certUrl);
  assert.equal(url({ ...card, gradingCompany: 'BGS' }), null);
  assert.equal(url({ ...card, condition: 'raw' }), null);
  for (const certNumber of [undefined, '', 'unknown', '123', '12345678/psa'])
    assert.equal(url({ ...card, certNumber }), null);
});
test('the inspector cert number is accessible and opens a new tab without a referrer', () => {
  const html = render(card);
  assert.match(html, /href="https:\/\/www.psacard.com\/cert\/12345678\/psa"/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
  assert.match(html, /aria-label="View PSA certificate 12345678 \(opens in a new tab\)"/);
  assert.match(html, />12345678<\/a>/);
});
test('unrecorded certs remain hidden and BGS certificates remain plain text', () => {
  assert.equal(render({ ...card, certNumber: undefined }), '');
  assert.equal(render({ ...card, condition: 'raw' }), '');
  const html = render({ ...card, gradingCompany: 'BGS' });
  assert.match(html, /12345678/);
  assert.doesNotMatch(html, /<a\b/);
});
