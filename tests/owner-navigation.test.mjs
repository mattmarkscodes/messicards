import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const code = ts.transpileModule(readFileSync(new URL('../lib/owner-navigation.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const context = { exports: {}, URLSearchParams };
vm.runInNewContext(code, context);
const { OWNER_ACCESS_PATH, ownerCallbackDestination: destination } = context.exports;

test('the owner entry route is /10', () => {
  assert.equal(OWNER_ACCESS_PATH, '/10');
});
test('homepage invitation and recovery callbacks preserve their token fragments', () => {
  for (const hash of ['#invite_token=fixture-invite', '#recovery_token=fixture-recovery']) {
    assert.equal(destination('/', hash), '/10' + hash);
  }
});
test('the retired owner URL never redirects, including links containing a token', () => {
  for (const pathname of ['/owner', '/owner/', '/owner/login']) {
    for (const hash of ['', '#invite_token=fixture-invite', '#recovery_token=fixture-recovery']) {
      assert.equal(destination(pathname, hash), null);
    }
  }
});
test('ordinary navigation and callbacks already at /10 do not redirect', () => {
  assert.equal(destination('/', '#collection'), null);
  assert.equal(destination('/', '#invite_token='), null);
  assert.equal(destination('/10', '#recovery_token=fixture-recovery'), null);
  assert.equal(destination('/cards/example', '#invite_token=fixture-invite'), null);
});
