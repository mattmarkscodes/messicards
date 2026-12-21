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
const { executeTerminalCommand: execute, getTerminalCards: visible, initialTerminalState: initial, terminalStateFromQuery: fromQuery, terminalCommands } = readModule('../lib/terminal-commands.ts');
const { collection } = readModule('../data/collection.ts');
const { valueOrder } = readModule('../data/value-order.ts');
const cards = collection.map((card, index) => ({ ...card, valueOrder: valueOrder.includes(card.id) ? valueOrder.indexOf(card.id) : valueOrder.length + index }));

test('public card links open the matching terminal inspector for every card', () => {
  for (const card of cards) {
    const state = fromQuery({ card: card.slug }, cards);
    assert.equal(state.selectedId, card.id);
    assert.equal(state.view, 'collection');
    assert.equal(visible(cards, state).length, cards.length);
    assert.equal(execute('back', state, cards).state.selectedId, null);
  }
  assert.deepEqual(fromQuery({}, cards), initial);
  assert.deepEqual(fromQuery({ card: 'not-a-card', owner: '1' }, cards), initial);
});
test('Megacracks links open the terminal checklist with the requested scope', () => {
  const base = fromQuery({ section: 'megacracks' }, cards);
  assert.equal(base.view, 'megacracks');
  assert.equal(base.checklist, 'base');
  assert.equal(visible(cards, base).length, 15);
  assert.equal(visible(cards, base).some(card => card.id === '2020-21_mgk'), true);
  assert.equal(fromQuery({ section: 'megacracks', checklist: 'all' }, cards).checklist, 'all');
});
test('existing public search links preserve filters, sort, condition, and list view', () => {
  const state = fromQuery({ q: 'topps', filter: 'international', sort: 'oldest', condition: 'graded', view: 'list' }, cards);
  assert.equal(state.query, 'topps');
  assert.equal(state.filter, 'argentina');
  assert.equal(state.sort, 'year');
  assert.equal(state.condition, 'graded');
  assert.equal(state.layout, 'list');
  assert.equal(fromQuery({ filter: 'megacracks' }, cards).filter, 'mgk');
});

test('find by set and year returns the correct owned copy', () => {
  const result = execute('find mgk 2011-12 #53', initial, cards);
  const matches = visible(cards, result.state);
  assert.equal(matches.length, 1);
  assert.equal(matches[0].id, '2011-12_mgk');
  assert.equal(matches[0].grade, '6');
});
test('plain phone search and punctuation-insensitive rookie lookup work', () => {
  assert.equal(visible(cards, execute('2011-12 mgk #53', initial, cards).state)[0].id, '2011-12_mgk');
  assert.equal(visible(cards, execute('2011-12 mgk', initial, cards).state).length, 3);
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
test('sort flags order filtered results without changing the search or filters', () => {
  const current = execute('find topps', execute('filter argentina', initial, cards).state, cards).state;
  const comparisons = {
    narrative: (a, b) => a.narrativeOrder - b.narrativeOrder,
    oldest: (a, b) => a.year - b.year || a.narrativeOrder - b.narrativeOrder,
    newest: (a, b) => b.year - a.year || a.narrativeOrder - b.narrativeOrder,
    value: (a, b) => a.valueOrder - b.valueOrder,
  };
  const original = visible(cards, current);
  assert.ok(original.length > 1);
  for (const [option, compare] of Object.entries(comparisons)) {
    const result = execute(`sort --${option}`, current, cards);
    assert.equal(result.tone, undefined);
    assert.equal(result.state.query, current.query);
    assert.equal(result.state.filter, current.filter);
    assert.equal(
      visible(cards, result.state).map(card => card.id).join(','),
      [...original].sort(compare).map(card => card.id).join(','),
    );
  }
});
test('missing or invalid sort flags explain usage and preserve collection state', () => {
  for (const command of ['sort', 'sort --unknown', 'sort --oldest --newest']) {
    const result = execute(command, initial, cards);
    assert.equal(result.tone, 'warning');
    assert.match(result.message, /sort --oldest/);
    assert.deepEqual(result.state, initial);
  }
});
test('only the two designated cards are grails', () => {
  const matches = visible(cards, execute('grails', initial, cards).state);
  assert.equal(matches.length, 2);
  assert.equal(matches.some(card => card.id === '5_2021obsidianauto'), false);
});
test('the main Megacracks run excludes commemorative sets but the MGK filter includes them', () => {
  assert.equal(visible(cards, execute('megacracks', initial, cards).state).length, 15);
  assert.equal(visible(cards, execute('filter mgk', initial, cards).state).length, 17);
  assert.equal(execute('megacracks full', initial, cards).state.checklist, 'all');
});
test('raw filter reports an unindexed inventory rather than asserting missing ownership', () => {
  const result = execute('filter RAW', initial, cards);
  assert.equal(visible(cards, result.state).length, 0);
  assert.match(result.message, /not been indexed/);
  assert.match(result.message, /unknown/);
});
test('switching filters clears the previous raw or graded restriction', () => {
  for (const condition of ['raw', 'graded']) {
    const restricted = execute(`filter ${condition}`, initial, cards).state;
    for (const filter of ['all', 'club', 'argentina', 'mgk', 'color-match', 'signed', 'numbered']) {
      const next = execute(`filter ${filter}`, restricted, cards).state;
      const expected = execute(`filter ${filter}`, initial, cards).state;
      assert.equal(next.condition, 'all');
      assert.ok(visible(cards, next).length > 0);
      assert.deepEqual(next, expected);
    }
  }
});
test('raw and graded filters replace the previous category while preserving search and sort', () => {
  const current = execute('sort --newest', execute('find topps', execute('filter signed', initial, cards).state, cards).state, cards).state;
  for (const condition of ['raw', 'graded']) {
    const next = execute(`filter ${condition}`, current, cards).state;
    assert.equal(next.filter, 'all');
    assert.equal(next.condition, condition);
    assert.equal(next.query, current.query);
    assert.equal(next.sort, current.sort);
  }
});
test('population sorting leaves unknown counts last and preserves the source array', () => {
  const sample = [
    { ...cards[0], population: { atGrade: 1, total: 100, kind: 'card' } },
    { ...cards[1], population: { atGrade: 3, kind: 'card' } },
    { ...cards[2], population: { atGrade: 2, total: 12, kind: 'card' } },
  ];
  const order = sample.map(card => card.id).join(',');
  const state = execute('sort --pop', initial, sample).state;
  const matches = visible(sample, state);
  assert.equal(matches[0].population.total, 12);
  assert.equal(matches.at(-1).population.total, undefined);
  assert.deepEqual(execute('sort --population', initial, sample).state, state);
  assert.equal(sample.map(card => card.id).join(','), order);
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
test('rain and view accept flags for both directions and reject invalid options', () => {
  assert.equal(execute('rain --off', initial, cards).effect, 'rain-off');
  assert.equal(execute('rain --on', initial, cards).effect, 'rain-on');
  const list = execute('view --list', initial, cards).state;
  assert.equal(list.layout, 'list');
  assert.equal(execute('view --cards', list, cards).state.layout, 'cards');
  for (const command of ['rain --unknown', 'rain --on --off', 'view --unknown', 'view --list --cards']) {
    const result = execute(command, initial, cards);
    assert.equal(result.tone, 'warning');
    assert.equal(result.effect, undefined);
    assert.deepEqual(result.state, initial);
  }
});
test('focus view works from commands and links and preserves the current results', () => {
  const current = execute('sort --newest', execute('find topps', execute('filter argentina', initial, cards).state, cards).state, cards).state;
  for (const command of ['view --focus', 'view focus']) {
    const result = execute(command, current, cards);
    assert.equal(result.tone, undefined);
    assert.deepEqual({ ...result.state }, { ...current, layout: 'focus' });
    assert.equal(visible(cards, result.state).map(card => card.id).join(','), visible(cards, current).map(card => card.id).join(','));
    assert.equal(execute('view --list', result.state, cards).state.layout, 'list');
    assert.equal(execute('view --cards', result.state, cards).state.layout, 'cards');
  }
  assert.equal(fromQuery({ view: 'focus' }, cards).layout, 'focus');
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
  const search = execute('find mgk 2011-12 #53', initial, cards).state;
  const opened = execute('open 1', search, cards).state;
  assert.equal(execute('flip', opened, cards).effect, 'flip');
  const closed = execute('back', opened, cards).state;
  assert.equal(closed.selectedId, null);
  assert.equal(closed.query, 'mgk 2011-12 #53');
  assert.equal(visible(cards, closed).length, 1);
  assert.equal(initial.query, '');
});
