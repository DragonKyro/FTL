import { useEffect } from 'react';
import { unlockAudio } from '@/audio/audio';
import { initCloud } from '@/net/cloud';
import { applyPrefs } from '@/store/prefs';
import { Codex } from './screens/Codex';
import { Gallery } from './screens/Gallery';
import { CombatScreen } from './screens/Combat';
import { EndingScreen, GameOverScreen } from './screens/Ending';
import { Hangar } from './screens/Hangar';
import { Intro } from './screens/Intro';
import { MapScreen } from './screens/MapScreen';
import { Settings } from './screens/Settings';
import { Title } from './screens/Title';
import { devStart } from './dev';
import { useGame } from './game';

export function App() {
  const screen = useGame((s) => s.screen);
  useEffect(() => {
    applyPrefs();
    initCloud();
    devStart();
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);
  const gallery = import.meta.env.DEV ? new URLSearchParams(location.search).get('gallery') : null;
  if (gallery !== null) return <Gallery kind={gallery} />;
  return (
    <div className="app" onContextMenu={(e) => e.preventDefault()}>
      {screen === 'title' && <Title />}
      {screen === 'hangar' && <Hangar />}
      {screen === 'intro' && <Intro />}
      {screen === 'map' && <MapScreen />}
      {screen === 'combat' && <CombatScreen />}
      {screen === 'ending' && <EndingScreen />}
      {screen === 'gameover' && <GameOverScreen />}
      {screen === 'codex' && <Codex />}
      {screen === 'settings' && <Settings />}
    </div>
  );
}
