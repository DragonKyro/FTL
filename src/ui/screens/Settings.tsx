import { signIn, signOut, useCloud } from '@/net/cloud';
import { setPref, usePrefs } from '@/store/prefs';
import { resetProgress, setSetting, useSave } from '@/store/saveStore';
import { abandonRun, go, useGame } from '../game';

export function Settings() {
  const prefs = usePrefs();
  const doc = useSave((s) => s.doc);
  const cloud = useCloud();
  const run = useGame((s) => s.run) ?? doc.run;
  return (
    <div className="overlay-dim" style={{ background: 'radial-gradient(circle at 30% 30%, #16203a, #05070d)' }}>
      <div className="event panel" style={{ width: 'min(640px, 94vw)' }}>
        <div className="modal-head">
          <div className="title-font" style={{ fontSize: 20 }}>
            Settings
          </div>
          <button className="btn" onClick={() => go('title')}>
            Done
          </button>
        </div>
        <div className="col" style={{ padding: 18, gap: 14 }}>
          {(['master', 'sfx', 'music'] as const).map((k) => (
            <label key={k} className="row" style={{ justifyContent: 'space-between' }}>
              <span style={{ textTransform: 'capitalize' }}>{k} volume</span>
              <input type="range" min={0} max={1} step={0.05} value={prefs[k]} onChange={(e) => setPref(k, Number(e.target.value))} />
            </label>
          ))}
          <label className="row" style={{ justifyContent: 'space-between' }}>
            <span>Screen shake</span>
            <input type="checkbox" checked={prefs.shake} onChange={(e) => setPref('shake', e.target.checked)} />
          </label>
          <label className="row" style={{ justifyContent: 'space-between' }}>
            <span>Pause on boss phase changes</span>
            <input type="checkbox" checked={prefs.autoPause} onChange={(e) => setPref('autoPause', e.target.checked)} />
          </label>
          <label className="row" style={{ justifyContent: 'space-between' }}>
            <span>
              Story mode: unlock every ship
              <div className="dim" style={{ fontSize: 13 }}>
                Play any campaign without earning it first.
              </div>
            </span>
            <input type="checkbox" checked={doc.settings.unlockAll} onChange={(e) => setSetting('unlockAll', e.target.checked)} />
          </label>
          <div className="panel" style={{ padding: 12 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span>
                <b>Cloud save</b>
                <div className="dim" style={{ fontSize: 13 }}>
                  {cloud.user ? `${cloud.user.email} · ${cloud.status}` : 'Sign in with Google to sync your progress between devices.'}
                </div>
                {cloud.error && <div className="chip bad" style={{ marginTop: 6 }}>{cloud.error}</div>}
              </span>
              {cloud.user ? (
                <button className="btn small" onClick={() => void signOut()}>
                  Sign out
                </button>
              ) : (
                <button className="btn small primary" onClick={() => void signIn()}>
                  Sign in
                </button>
              )}
            </div>
          </div>
          <div className="row" style={{ gap: 8 }}>
            {run && (
              <button className="btn danger small" onClick={() => confirm('Abandon the current voyage?') && abandonRun()}>
                Abandon voyage
              </button>
            )}
            <button className="btn danger small" onClick={() => confirm('Erase all progress, unlocks and the current voyage?') && (resetProgress(), go('title'))}>
              Reset all progress
            </button>
          </div>
          <div className="dim" style={{ fontSize: 12 }}>
            {doc.stats.voyages} voyages · {doc.stats.victories} victories · {doc.stats.defeats} defeats · {doc.stats.jumps} jumps · {doc.stats.kills} ships beaten
          </div>
        </div>
      </div>
    </div>
  );
}
