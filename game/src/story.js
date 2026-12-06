// Story state and puzzle logic for The Lighthouse Keeper's Last Lamp.
// Every action returns the dialogue line Mara speaks and any state change.

export function freshState() {
  return {
    scene: 'cottage',
    inventory: [],
    selected: null,
    gateOiled: false,
    gateOpen: false,
    lampOiled: false,
    lensClean: false,
    crankFitted: false,
    lit: false,
    catTalks: 0,
    noteRead: false,
    gullFed: false,
  };
}

export const ITEM_NAMES = {
  oil: 'Oil can',
  rag: 'Linen rag',
  crank: 'Crank handle',
};

export const HOTSPOT_WALK = {
  stove: [300, 560], shelf: [225, 470], table: [615, 560], cat: [830, 580],
  sink: [1040, 540], door: [1120, 560],
  barrel: [260, 560], sign: [460, 560], gull: [600, 540], gate: [900, 540],
  crank: [1080, 560], lighthouseDoor: [1100, 540], cottageDoor: [140, 540],
  lens: [640, 520], reservoir: [640, 540], crankSocket: [760, 540],
  lever: [360, 540], logbook: [1040, 560], stairs: [220, 560],
};

function take(state, item) {
  if (!state.inventory.includes(item)) state.inventory.push(item);
}

export function actOn(state, hotspot) {
  const held = state.selected;
  state.selected = null;
  if (held) return combine(state, held, hotspot);
  switch (hotspot) {
    case 'stove':
      return { speaker: 'Mara', line: 'Still warm. The kettle can wait — the lamp cannot.' };
    case 'shelf':
      if (state.inventory.includes('oil')) return { speaker: 'Mara', line: 'Jars, twine, and last winter\'s jam. Nothing else the lamp wants.' };
      take(state, 'oil');
      return { speaker: 'Mara', line: 'The oil can — full enough. One down.', gained: 'oil' };
    case 'table':
      state.noteRead = true;
      return { speaker: 'Note', line: '“Lamp wants three kindnesses: oil in her belly, a clean lens, and the crank to turn her. — M.”' };
    case 'cat': {
      state.catTalks += 1;
      if (state.lit) return { speaker: 'Biscuit', line: 'Mrrp. (Translation: the light suits you.)' };
      if (state.gateOpen) return { speaker: 'Biscuit', line: 'Mrow. (Translation: you smell of gate oil. The crank is by the barrel, keeper.)' };
      if (state.catTalks === 1) return { speaker: 'Biscuit', line: 'Mew. (Translation: the gate hinge screamed again this morning. Oil it, keeper.)' };
      return { speaker: 'Biscuit', line: 'Prrp. (Translation: I supervise. You fetch.)' };
    }
    case 'sink':
      if (state.inventory.includes('rag')) return { speaker: 'Mara', line: 'Cold water and yesterday\'s cup. The rag is already in my satchel.' };
      take(state, 'rag');
      return { speaker: 'Mara', line: 'A clean linen rag. The lens will thank me.', gained: 'rag' };
    case 'door':
      state.scene = 'garden';
      return { speaker: 'Mara', line: 'Out into the wet grass, then.', scene: 'garden' };
    case 'barrel':
      if (state.gateOpen && !state.inventory.includes('crank'))
        return { speaker: 'Mara', line: 'Something glints behind the barrel — the crank handle!' };
      return { speaker: 'Mara', line: 'Rainwater, cold enough to make the gull jealous.' };
    case 'sign':
      return { speaker: 'Mara', line: '“Mind the gull.” Sound advice since 1911.' };
    case 'gull':
      if (state.gullFed) return { speaker: 'Gull', line: 'Kek-kek. (Translation: acceptable tribute, keeper.)' };
      state.gullFed = true;
      return { speaker: 'Gull', line: 'Kek! (Translation: the gate only opens for keepers who oil it. Also, biscuits.)' };
    case 'gate':
      if (state.gateOpen) return { speaker: 'Mara', line: 'Open and quiet. The path to the lamp is mine.' };
      if (state.gateOiled) {
        state.gateOpen = true;
        return { speaker: 'Mara', line: 'It swings without a scream. Through we go — wait, what glints by the barrel?' };
      }
      return { speaker: 'Mara', line: 'Rusted shut. It wants oil before it wants force.' };
    case 'crank':
      take(state, 'crank');
      return { speaker: 'Mara', line: 'The crank handle, hiding behind the barrel all along.', gained: 'crank' };
    case 'lighthouseDoor':
      if (!state.gateOpen) return { speaker: 'Mara', line: 'The gate bars the path. Oil first, heroics second.' };
      state.scene = 'lamp';
      return { speaker: 'Mara', line: 'Up the iron stairs. The boat is already counting the dark.', scene: 'lamp' };
    case 'cottageDoor':
      state.scene = 'cottage';
      return { speaker: 'Mara', line: 'Back inside, where it is warm and Biscuit judges me.', scene: 'cottage' };
    case 'lens':
      if (state.lensClean) return { speaker: 'Mara', line: 'Clear as a held breath. Now she can shine properly.' };
      return { speaker: 'Mara', line: 'Salt and soot. The lens wants a cloth, not a wish.' };
    case 'reservoir':
      if (state.lampOiled) return { speaker: 'Mara', line: 'Full and gleaming. She drinks deep tonight.' };
      return { speaker: 'Mara', line: 'Nearly dry. An empty lamp is just a tall candle holder.' };
    case 'crankSocket':
      if (state.crankFitted) return { speaker: 'Mara', line: 'Fitted true. The mechanism is ready to turn.' };
      return { speaker: 'Mara', line: 'An empty socket. The crank handle belongs here.' };
    case 'lever': {
      const missing = [];
      if (!state.lampOiled) missing.push('oil');
      if (!state.lensClean) missing.push('a clean lens');
      if (!state.crankFitted) missing.push('the crank');
      if (missing.length) return { speaker: 'Mara', line: `Not yet. She still wants ${missing.join(', ')}.` };
      state.lit = true;
      return { speaker: 'Mara', line: 'There. Burn bright, old girl. The mail boat will find her way home.', won: true };
    }
    case 'logbook':
      return { speaker: 'Logbook', line: '“Day 4,812. Wind rising. Biscuit promoted to supervisor. Lamp lit by hand, as always.”' };
    case 'stairs':
      state.scene = 'garden';
      return { speaker: 'Mara', line: 'Down to the garden, then.', scene: 'garden' };
    default:
      return { speaker: 'Mara', line: 'Nothing there but weather.' };
  }
}

export function combine(state, item, hotspot) {
  if (item === 'oil' && hotspot === 'gate') {
    if (state.gateOpen) return { speaker: 'Mara', line: 'Already open. Save the oil for the lamp.' };
    state.gateOiled = true;
    return { speaker: 'Mara', line: 'Oil on the hinge, patience in the wrist. Now — pull.' };
  }
  if (item === 'oil' && hotspot === 'reservoir') {
    if (state.lampOiled) return { speaker: 'Mara', line: 'Full already. Any more and she\'ll wear it.' };
    state.lampOiled = true;
    return { speaker: 'Mara', line: 'Oil in her belly. One kindness done.' };
  }
  if (item === 'rag' && hotspot === 'lens') {
    if (state.lensClean) return { speaker: 'Mara', line: 'Already clear. I can see the boat thinking about it.' };
    state.lensClean = true;
    return { speaker: 'Mara', line: 'Round and round, salt gone. A clean lens — second kindness.' };
  }
  if (item === 'crank' && hotspot === 'crankSocket') {
    if (state.crankFitted) return { speaker: 'Mara', line: 'Fitted already. She turns when I say so.' };
    state.crankFitted = true;
    state.inventory = state.inventory.filter((i) => i !== 'crank');
    return { speaker: 'Mara', line: 'The crank seats with a click. Third kindness — now the lever.' };
  }
  if (item === 'rag' && hotspot === 'cat') return { speaker: 'Biscuit', line: 'Mrrp. (Translation: I am not a lens, keeper.)' };
  if (item === 'oil' && hotspot === 'gull') return { speaker: 'Gull', line: 'Kek! (Translation: absolutely not.)' };
  return { speaker: 'Mara', line: `The ${ITEM_NAMES[item].toLowerCase()} won't help there.` };
}

export function objectiveFor(state) {
  if (state.lit) return 'The lamp is lit. The mail boat is safe. Night kept.';
  const parts = [];
  if (!state.inventory.includes('oil') && !state.lampOiled) parts.push('find the oil can');
  if (!state.inventory.includes('rag') && !state.lensClean) parts.push('find a cloth');
  if (!state.gateOpen) parts.push('oil and open the garden gate');
  if (state.gateOpen && !state.inventory.includes('crank') && !state.crankFitted) parts.push('fetch the crank handle');
  if (!state.lampOiled) parts.push('fill the lamp');
  if (!state.lensClean) parts.push('clean the lens');
  if (!state.crankFitted) parts.push('fit the crank');
  if (!parts.length) return 'All three kindnesses done — pull the ignition lever.';
  return `Still to do: ${parts.join(' · ')}.`;
}
