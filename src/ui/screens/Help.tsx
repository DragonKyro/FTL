import { setOverlay } from '../game';

export function HelpOverlay() {
  return (
    <div className="overlay-dim" onClick={() => setOverlay(null)}>
      <div className="event panel" onClick={(e) => e.stopPropagation()}>
        <div className="event-head">
          <div className="event-title">How to fly</div>
        </div>
        <div className="help-grid">
          <b>Star map</b>
          <span>Click a linked beacon to jump (1 fuel). Story beacons glow in your campaign's colour. The Collapse creeps in from the left — beacons it swallows go dark.</span>
          <b>Power</b>
          <span>Left-click a system to add a bar, right-click to remove one. Weapons: click a card to arm/aim, right-click to unpower.</span>
          <b>Weapons</b>
          <span>
            Click a weapon (or press <kbd>1</kbd>–<kbd>4</kbd>), then click an enemy room. Beams: press on a room and drag the sweep. <kbd>A</kbd> toggles auto-fire on the last weapon.
          </span>
          <b>Crew</b>
          <span>Click or drag-select crew; right-click a room to send them. Crew man stations, repair, fight fires and boarders in the room they stand in.</span>
          <b>Doors</b>
          <span>Click a door to hold it open or shut. Venting rooms starves fires (and boarders) of air.</span>
          <b>Time</b>
          <span>
            <kbd>Space</kbd> pauses. Give orders while paused. <kbd>F</kbd> toggles fast-forward.
          </span>
          <b>Jump</b>
          <span>When the FTL drive is charged (needs a pilot and engines), you can jump away — at a price, in some campaigns.</span>
        </div>
        <div className="choices">
          <button className="choice" onClick={() => setOverlay(null)}>
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
