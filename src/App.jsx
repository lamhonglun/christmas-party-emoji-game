import { useMemo, useState } from 'react';
import questions from './data/questions.json';
import GoldFrame from './components/GoldFrame.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import GamePage from './pages/GamePage.jsx';
import { unlockAudio } from './utils/playAlert.js';

export default function App() {
  const [screen, setScreen] = useState('settings');
  const [selectedIds, setSelectedIds] = useState(() => questions.slice(0, 10).map((item) => item.id));
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [timerPreset, setTimerPreset] = useState(30);
  const [customTimer, setCustomTimer] = useState('');
  const [noTimer, setNoTimer] = useState(false);
  const [audioAlert, setAudioAlert] = useState(true);
  const [scoringEnabled, setScoringEnabled] = useState(false);
  const [spoilerMask, setSpoilerMask] = useState(false);

  const timerSeconds = useMemo(() => {
    if (noTimer) return null;
    const custom = Number.parseInt(customTimer, 10);
    if (customTimer !== '' && Number.isFinite(custom) && custom > 0) return custom;
    return timerPreset;
  }, [noTimer, customTimer, timerPreset]);

  const pool = useMemo(
    () => questions.filter((item) => selectedIds.includes(item.id)),
    [selectedIds],
  );

  return (
    <GoldFrame>
      {screen === 'settings' ? (
        <SettingsPage
          questions={questions}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          timerPreset={timerPreset}
          setTimerPreset={setTimerPreset}
          customTimer={customTimer}
          setCustomTimer={setCustomTimer}
          noTimer={noTimer}
          setNoTimer={setNoTimer}
          audioAlert={audioAlert}
          setAudioAlert={setAudioAlert}
          scoringEnabled={scoringEnabled}
          setScoringEnabled={setScoringEnabled}
          spoilerMask={spoilerMask}
          setSpoilerMask={setSpoilerMask}
          onStart={() => {
            if (pool.length === 0) return;
            unlockAudio();
            setScreen('game');
          }}
        />
      ) : (
        <GamePage
          key={`${selectedIds.join('|')}-${timerSeconds}-${scoringEnabled}-${audioAlert}`}
          pool={pool}
          timerSeconds={timerSeconds}
          audioAlert={audioAlert}
          scoringEnabled={scoringEnabled}
          onBackToSettings={() => setScreen('settings')}
        />
      )}
    </GoldFrame>
  );
}
