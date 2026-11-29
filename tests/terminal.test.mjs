import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function readModule(file) {
  const output = ts.transpileModule(readFileSync(new URL(file, import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const context = { exports: {} };
  vm.runInNewContext(output, context);
  return context.exports;
}
const { executeTerminalCommand: execute, getTerminalCards: visible, initialTerminalState: initial, terminalCommands } = readModule('../lib/terminal-commands.ts');
const { collection } = readModule('../data/collection.ts');
const { valueOrder } = readModule('../data/value-order.ts');
const cards = collection.map(card => ({ ...card, valueOrder: valueOrder.indexOf(card.id) }));

test('find by set and year returns the correct owned copy', () => {
  const result = execute('find mgk 2011', initial, cards);
  const matches = visible(cards, result.state);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].id, '2011-12_mgk');
  assert.equal(matches[0].grade, '6');
});
test('plain phone search and punctuation-insensitive rookie lookup work', () => {
  assert.equal(visible(cards, execute('2011 mgk', initial, cards).state)[0].id, '2011-12_mgk');
  assert.equal(execute('open 71bis', initial, cards).state.selectedId, '1_04megacracks_71bis');
  assert.equal(execute('open 1/1', initial, cards).state.selectedId, '7_oneofone');
});
test('result-number lookup respects the active search and sorting', () => {
  let state = execute('filter argentina', initial, cards).state;
  state = execute('sort newest', state, cards).state;
  const expected = visible(cards, state)[0];
  assert.equal(execute('open 1', state, cards).state.selectedId, expected.id);
  assert.equal(execute('open 0', state, cards).state.selectedId, null);
});
test('only the two designated cards are grails', () => {
  const matches = visible(cards, execute('grails', initial, cards).state);
  assert.equal(matches.length, 2);
  assert.equal(matches.some(card => card.id === '5_2021obsidianauto'), false);
});
test('the main Megacracks run excludes commemorative sets but the MGK filter includes them', () => {
  assert.equal(visible(cards, execute('megacracks', initial, cards).state).length, 9);
  assert.equal(visible(cards, execute('filter mgk', initial, cards).state).length, 11);
  assert.equal(execute('megacracks full', initial, cards).state.checklist, 'all');
});
test('raw filter reports an unindexed inventory rather than asserting missing ownership', () => {
  const result = execute('filter RAW', initial, cards);
  assert.equal(visible(cards, result.state).length, 0);
  assert.match(result.message, /not been indexed/);
  assert.match(result.message, /unknown/);
});
test('population sorting leaves unknown counts last and preserves the source array', () => {
  const order = cards.map(card => card.id).join(',');
  const matches = visible(cards, execute('sort population', initial, cards).state);
  assert.equal(matches[0].population.atGrade, 2);
  assert.equal(matches.at(-1).population, undefined);
  assert.equal(cards.map(card => card.id).join(','), order);
});
test('value order is available without exposing prices', () => {
  const result = execute('sort value', initial, cards);
  assert.equal(visible(cards, result.state)[0].id, '7_oneofone');
  assert.match(result.message, /Dollar amounts remain private/);
  for (const card of visible(cards, result.state)) {
    assert.equal(Object.hasOwn(card, 'value'), false);
    assert.equal(Object.hasOwn(card, 'cost'), false);
  }
});
test('owner and display commands request explicit effects without private data', () => {
  assert.equal(execute('logout', initial, cards).effect, 'logout');
  assert.equal(execute('rain off', initial, cards).effect, 'rain-off');
  assert.equal(execute('view list', initial, cards).state.layout, 'list');
  assert.equal(execute('clear', initial, cards).state.query, '');
});
test('the hidden owner keyword only requests navigation and is absent from autocomplete', () => {
  for(const input of ['vault', ' VAULT ']) {
    const result=execute(input, initial, cards);
    assert.equal(result.effect,'owner-login');
    assert.deepEqual(result.state,initial);
    assert.equal(Object.hasOwn(result,'records'),false);
  }
  assert.equal(terminalCommands.includes('vault'),false);
  assert.equal(terminalCommands.includes('owner'),false);
  assert.equal(execute('owner',initial,cards).effect,undefined);
  assert.equal(execute('login',initial,cards).effect,undefined);
  assert.equal(execute('vault card',initial,cards).effect,undefined);
});
test('opening, flipping, and closing a record preserve the current result set', () => {
  const search = execute('find mgk 2011', initial, cards).state;
  const opened = execute('open 1', search, cards).state;
  assert.equal(execute('flip', opened, cards).effect, 'flip');
  const closed = execute('back', opened, cards).state;
  assert.equal(closed.selectedId, null);
  assert.equal(closed.query, 'mgk 2011');
  assert.equal(visible(cards, closed).length, 1);
  assert.equal(initial.query, '');
});
