// DOM engine: renders scenes, walks Mara, binds hotspots and the satchel.
import { cottageScene, gardenScene, lampScene, maraFigure, itemIcon } from './art.js';
import { freshState, actOn, objectiveFor, ITEM_NAMES, HOTSPOT_WALK } from './story.js';

const PAINTERS = { cottage: cottageScene, garden: gardenScene, lamp: lampScene };
const SCENE_WALK = { cottage: [640, 590], garden: [420, 580], lamp: [640, 580] };

export function bootGame() {
  const sceneEl = document.getElementById('scene');
  const walkerEl = document.getElementById('walker');
  const verbEl = document.getElementById('verb-line');
  const speakerEl = document.getElementById('speaker');
  const lineEl = document.getElementById('line');
  const objectiveEl = document.getElementById('objective');
  const inventoryEl = document.getElementById('inventory');
  const stageEl = document.getElementById('stage');

  let state = freshState();
  walkerEl.innerHTML = maraFigure();

  function say(result) {
    speakerEl.textContent = result.speaker;
    lineEl.textContent = result.line;
  }

  function placeWalker(x, y) {
    const rect = stageEl.getBoundingClientRect();
    walkerEl.style.left = `${(x / 1280) * rect.width}px`;
    walkerEl.style.top = `${(y / 720) * rect.height}px`;
  }

  function renderInventory() {
    inventoryEl.innerHTML = '';
    if (!state.inventory.length) {
      const li = document.createElement('li');
      li.className = 'empty-note';
      li.textContent = 'Empty — for now.';
      inventoryEl.appendChild(li);
      return;
    }
    for (const item of state.inventory) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.item = item;
      if (state.selected === item) btn.classList.add('selected');
      btn.innerHTML = `${itemIcon(item)}<span>${ITEM_NAMES[item]}</span>`;
      btn.addEventListener('click', () => {
        state.selected = state.selected === item ? null : item;
        verbEl.textContent = state.selected
          ? `Use the ${ITEM_NAMES[item].toLowerCase()} with…`
          : 'Look around.';
        renderInventory();
      });
      li.appendChild(btn);
      inventoryEl.appendChild(li);
    }
  }

  function render() {
    sceneEl.innerHTML = PAINTERS[state.scene](state);
    objectiveEl.textContent = objectiveFor(state);
    renderInventory();
    const [wx, wy] = SCENE_WALK[state.scene];
    placeWalker(wx, wy);
    for (const spot of sceneEl.querySelectorAll('.hotspot')) {
      const id = spot.dataset.hotspot;
      const label = spot.getAttribute('aria-label');
      spot.addEventListener('mouseenter', () => {
        verbEl.textContent = state.selected
          ? `Use the ${ITEM_NAMES[state.selected].toLowerCase()} with the ${label.toLowerCase()}`
          : label;
      });
      spot.addEventListener('click', () => {
        const [x, y] = HOTSPOT_WALK[id] || SCENE_WALK[state.scene];
        placeWalker(x, y);
        window.setTimeout(() => {
          const result = actOn(state, id);
          say(result);
          verbEl.textContent = result.won ? 'The lamp is lit.' : label;
          render();
        }, 320);
      });
    }
  }

  stageEl.addEventListener('click', (event) => {
    if (event.target.closest('.hotspot')) return;
    const rect = stageEl.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1280;
    const y = Math.max(470, ((event.clientY - rect.top) / rect.height) * 720);
    placeWalker(Math.min(1240, Math.max(40, x)), y);
  });

  document.getElementById('restart').addEventListener('click', () => {
    state = freshState();
    say({ speaker: 'Mara', line: 'One more night. One more light. Let\'s get to it.' });
    verbEl.textContent = 'Look around the cottage.';
    render();
  });

  window.addEventListener('resize', () => {
    const [wx, wy] = SCENE_WALK[state.scene];
    placeWalker(wx, wy);
  });

  render();
  return { getState: () => state };
}
