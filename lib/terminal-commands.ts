import type { CollectionCard } from './collection-types';
export type TerminalView = 'collection' | 'grails' | 'megacracks' | 'help';
export type TerminalFilter = 'all' | 'club' | 'argentina' | 'mgk' | 'color-match' | 'signed' | 'numbered';
export type TerminalSort = 'narrative' | 'year' | 'newest' | 'value' | 'population';
export interface TerminalState {
  view: TerminalView;
  filter: TerminalFilter;
  sort: TerminalSort;
  condition: 'all' | 'raw' | 'graded';
  query: string;
  selectedId: string | null;
  layout: 'cards' | 'list' | 'focus';
  checklist: 'base' | 'all';
}
export interface CommandResult {
  state: TerminalState;
  message: string;
  effect?: 'clear' | 'minimize' | 'owner-login' | 'rain-on' | 'rain-off' | 'flip' | 'logout';
  tone?: 'normal' | 'warning';
}
export const initialTerminalState: TerminalState = {
  view: 'collection', filter: 'all', sort: 'narrative', condition: 'all', query: '', selectedId: null, layout: 'cards', checklist: 'base',
};
/** Public links open the same terminal views used by touch controls and commands. */
export function terminalStateFromQuery(query: Record<string, string>, cards: readonly CollectionCard[]): TerminalState {
  return {
    ...initialTerminalState,
    view: query.section === 'megacracks' ? 'megacracks' : 'collection',
    query: query.q ?? '',
    filter: ['international', 'argentina'].includes(query.filter) ? 'argentina' : ['megacracks', 'mgk'].includes(query.filter) ? 'mgk' : query.filter === 'club' ? 'club' : 'all',
    sort: query.sort === 'oldest' ? 'year' : ['newest', 'value', 'population'].includes(query.sort) ? query.sort as TerminalSort : 'narrative',
    condition: ['raw', 'graded'].includes(query.condition) ? query.condition as TerminalState['condition'] : 'all',
    layout: query.view === 'focus' ? 'focus' : query.view === 'list' ? 'list' : 'cards',
    checklist: query.checklist === 'all' ? 'all' : 'base',
    selectedId: cards.find(card => card.slug === query.card)?.id ?? null,
  };
}
export const terminalCommands = ['collection', 'find', 'filter', 'sort', 'open', 'grails', 'megacracks', 'next', 'prev', 'back', 'flip', 'logout', 'view', 'rain', 'clear', 'minimize', 'help'];
function normalized(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
export function cardMatches(card: CollectionCard, query: string): boolean {
  const text = normalized([card.title, card.id, card.slug, card.season, card.club, card.era, card.gradeLabel,
  card.series === 'megacracks' ? 'megacracks mgk' : '', card.tags.join(' '),
  card.population?.atGrade !== undefined ? `pop ${card.population.atGrade}` : '',
  ].join(' '));
  const compact = text.replace(/[^a-z0-9]/g, '');
  return normalized(query).trim().split(/\s+/).filter(Boolean).every(word => text.includes(word) || compact.includes(word.replace(/[^a-z0-9]/g, '')));
}
export function getTerminalCards(cards: readonly CollectionCard[], state: TerminalState): CollectionCard[] {
  return cards.filter(card => {
    if (state.view === 'grails' && !card.grail)
      return false;
    if (state.view === 'megacracks' && (card.series !== 'megacracks' || card.checklistGroup === 'commemorative'))
      return false;
    if (state.filter === 'club' && card.team !== 'club')
      return false;
    if (state.filter === 'argentina' && card.team !== 'international')
      return false;
    if (state.filter === 'mgk' && card.series !== 'megacracks')
      return false;
    if (state.filter === 'color-match' && !card.tags.includes('Color match'))
      return false;
    if (state.filter === 'signed' && !card.tags.includes('Signed'))
      return false;
    if (state.filter === 'numbered' && !card.serial)
      return false;
    if (state.condition !== 'all' && card.condition !== state.condition)
      return false;
    return cardMatches(card, state.query);
  }).sort((a, b) => {
    if (state.sort === 'year')
      return a.year - b.year || a.narrativeOrder - b.narrativeOrder;
    if (state.sort === 'newest')
      return b.year - a.year || a.narrativeOrder - b.narrativeOrder;
    if (state.sort === 'value')
      return a.valueOrder - b.valueOrder;
    if (state.sort === 'population')
      return (a.population?.total ?? Infinity) - (b.population?.total ?? Infinity) || a.narrativeOrder - b.narrativeOrder;
    return a.narrativeOrder - b.narrativeOrder;
  });
}
/** A small collection language. Commands operate on data; nothing is passed to a shell. */
export function executeTerminalCommand(input: string, current: TerminalState, cards: readonly CollectionCard[]): CommandResult {
  const trimmed = input.trim();
  const [verb = '', ...tokens] = trimmed.split(/\s+/);
  const command = verb.toLowerCase();
  const args = tokens.join(' ');
  const state = { ...current };
  const reply = (message: string, options: Partial<CommandResult> = {}): CommandResult => ({ state, message, ...options });
  const count = () => getTerminalCards(cards, state).length;
  const resetView = (view: TerminalView) => Object.assign(state, initialTerminalState, { view });
  if (!trimmed)
    return reply('Enter a command, or type help.');
  // Deliberately omitted from help and autocomplete. This only opens sign-in.
  if (command === 'vault' && !args)
    return reply('Opening owner access…', { effect: 'owner-login' });
  if (['ls', 'dir', 'collection', 'reset'].includes(command)) {
    resetView('collection');
    return reply(`${cards.length} records mounted. Select a card to inspect it.`);
  }
  if (['grails', 'pinned'].includes(command)) {
    resetView('grails');
    return reply(`${count()} pinned records. The true rookie. The one of one.`);
  }
  if (['megacracks', 'mgk', 'run'].includes(command) || command === 'cd' && ['mgk', '/mgk', 'megacracks', '/megacracks'].includes(args.toLowerCase())) {
    resetView('megacracks');
    state.checklist = args.toLowerCase() === 'full' ? 'all' : 'base';
    return reply(`${count()} main-set holdings documented. Raw holdings and the complete target checklist are awaiting reconciliation.`);
  }
  if (command === 'cd' && ['/', '~', '/collection', 'collection'].includes(args)) {
    resetView('collection');
    return reply(`${cards.length} records mounted.`);
  }
  if (command === 'help' || command === '?') {
    resetView('help');
    return reply('Command reference opened.');
  }
  if (command === 'view') {
    const option = args.toLowerCase().replace(/^--/, '');
    if (!['cards', 'list', 'focus'].includes(option))
      return reply('Usage: view --cards | view --list | view --focus', { tone: 'warning' });
    state.layout = option as TerminalState['layout'];
    return reply(`Index view: ${option}.`);
  }
  if (command === 'logout')
    return reply('Closing owner session…', { effect: 'logout' });
  if (command === 'clear')
    return reply('Terminal cleared. Collection state preserved.', { effect: 'clear' });
  if (command === 'minimize' && !args)
    return reply('Command bar minimized. Press / or click the prompt to restore it.', { effect: 'minimize' });
  if (command === 'rain') {
    const option = args.toLowerCase().replace(/^--/, '');
    if (!['on', 'off'].includes(option))
      return reply('Usage: rain --on | rain --off', { tone: 'warning' });
    return reply(`Digital rain ${option === 'on' ? 'enabled' : 'disabled'}. Reduced-motion preferences are always respected.`, { effect: option === 'on' ? 'rain-on' : 'rain-off' });
  }
  if (['back', 'close', 'esc'].includes(command)) {
    state.selectedId = null;
    return reply('Record closed. Back at the index.');
  }
  if (command === 'flip') {
    if (!state.selectedId)
      return reply('Open a record first: open 71bis', { tone: 'warning' });
    return reply('Card side changed.', { effect: 'flip' });
  }
  if (['next', 'prev', 'previous'].includes(command)) {
    if (!state.selectedId)
      return reply('Open a record first, or select one from the index.', { tone: 'warning' });
    const visible = getTerminalCards(cards, state);
    const index = visible.findIndex(c => c.id === state.selectedId);
    const card = visible[index + (command === 'next' ? 1 : -1)];
    if (!card)
      return reply('End of the current result set.', { tone: 'warning' });
    state.selectedId = card.id;
    return reply(`Opened ${card.title}.`);
  }
  if (command === 'filter') {
    const aliases: Record<string, TerminalFilter> = { all: 'all', club: 'club', argentina: 'argentina', international: 'argentina', arg: 'argentina', mgk: 'mgk', megacracks: 'mgk', 'color-match': 'color-match', 'color match': 'color-match', signed: 'signed', numbered: 'numbered' };
    if (args.toLowerCase() === 'raw' || args.toLowerCase() === 'graded') {
      state.condition = args.toLowerCase() as 'raw' | 'graded';
      state.filter = 'all';
    }
    else if (aliases[args.toLowerCase()]) {
      state.filter = aliases[args.toLowerCase()];
      state.condition = 'all';
    }
    else
      return reply('Filters: all, club, argentina, mgk, raw, graded, color-match, signed, numbered.', { tone: 'warning' });
    state.view = 'collection';
    state.selectedId = null;
    return reply(state.condition === 'raw' && count() === 0 ? 'Raw holdings have not been indexed yet. Ownership is unknown for unlisted cards.' : `${count()} records match the current filters.`);
  }
  if (command === 'sort' || command === '/sort') {
    const aliases: Record<string, TerminalSort> = { narrative: 'narrative', year: 'year', chronological: 'year', oldest: 'year', newest: 'newest', value: 'value', population: 'population', pop: 'population' };
    const option = args.toLowerCase().replace(/^--/, '');
    if (!Object.hasOwn(aliases, option))
      return reply('Usage: sort --narrative | sort --oldest | sort --newest | sort --value | sort --pop', { tone: 'warning' });
    state.sort = aliases[option];
    return reply(state.sort === 'value' ? 'Sorted by value order. Dollar amounts remain private.' : state.sort === 'population' ? 'Sorted by total population across graders, lowest first. Unknown totals appear last.' : state.sort === 'year' ? 'Sorted by oldest first.' : `Sorted by ${state.sort}.`);
  }
  if (['open', 'show', 'inspect'].includes(command)) {
    if (!args)
      return reply('Usage: open <name, card number, or result number>', { tone: 'warning' });
    const visible = getTerminalCards(cards, state);
    let matches: CollectionCard[];
    if (/^\d{1,2}$/.test(args))
      matches = visible[Number(args) - 1] ? [visible[Number(args) - 1]] : [];
    else if (['71bis', 'rookie'].includes(args.toLowerCase().replace(/\s+/g, '')))
      matches = cards.filter(c => c.grail === 'rookie');
    else if (['1/1', '1of1', 'oneofone', 'grail'].includes(args.toLowerCase().replace(/\s+/g, '')))
      matches = cards.filter(c => c.grail === 'one-of-one');
    else
      matches = cards.filter(c => cardMatches(c, args));
    if (matches.length === 0)
      return reply('No matching record. Try find <year or set>.', { tone: 'warning' });
    if (matches.length > 1)
      return reply(`${matches.length} records match. Use a more specific name, or find ${args} then open <result number>.`, { tone: 'warning' });
    state.selectedId = matches[0].id;
    if (!visible.some(c => c.id === matches[0].id))
      Object.assign(state, initialTerminalState, { selectedId: matches[0].id });
    return reply(`Opened ${matches[0].title}.`);
  }
  // Plain text is useful on a phone: a year or card name works without a verb.
  state.query = command === 'find' || command === 'search' ? args : trimmed;
  state.selectedId = null;
  if (state.view === 'help')
    state.view = 'collection';
  return reply(`${count()} ${count() === 1 ? 'record' : 'records'} found${state.query ? ` for “${state.query}”` : ''}.`);
}
