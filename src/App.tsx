import { useEffect, useState } from 'react';
import { audioEngine } from './audio/AudioEngine';
import { ExploreDeck } from './components/ExploreDeck';
import { GameStage } from './components/GameStage';
import { ParentGateModal } from './components/ParentGateModal';
import { SplashScreen } from './components/SplashScreen';
import { TopicHubMap } from './components/TopicHubMap';
import { VictoryModal } from './components/VictoryModal';
import { WorldMap } from './components/WorldMap';
import { getLevelsForWorld } from './data/levels';
import {
  getTotalUnlockedCount,
  loadProgress,
  recordLevelVictory,
  resetAllProgress,
  unlockAllLevelsData,
  updateGameSettings,
} from './storage/progressStorage';
import type { GameSettings, LevelConfig, PersistedGameData, WorldId } from './types/game';

type ScreenState = 'splash' | 'hub' | 'world' | 'play';

export function App() {
  const [progress, setProgress] = useState<PersistedGameData>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenState>('splash');
  const [selectedWorld, setSelectedWorld] = useState<WorldId>('animals');
  const [activeLevel, setActiveLevel] = useState<LevelConfig | null>(null);
  const [victoryStars, setVictoryStars] = useState<1 | 2 | 3 | null>(null);
  const [showExplore, setShowExplore] = useState(false);
  const [showParentGate, setShowParentGate] = useState(false);

  useEffect(() => {
    audioEngine.setSoundEnabled(progress.settings.soundEnabled);
    audioEngine.setBgmEnabled(progress.settings.bgmEnabled);
  }, [progress.settings.soundEnabled, progress.settings.bgmEnabled]);

  const handleUpdateSettings = (partial: Partial<GameSettings>) => {
    setProgress((prev) => updateGameSettings(prev, partial));
  };

  const handleToggleVisualStyle = () => {
    audioEngine.playSfx('tap');
    handleUpdateSettings({
      visualStyle: progress.settings.visualStyle === 'cartoon' ? 'real' : 'cartoon',
    });
  };

  const handleToggleSound = () => {
    handleUpdateSettings({ soundEnabled: !progress.settings.soundEnabled });
  };

  const handleStartFromSplash = () => {
    audioEngine.unlock();
    audioEngine.playSfx('star');
    void audioEngine.speakKey(
      'welcome',
      'Chào mừng bé đến với Đảo Nhí Phiêu Lưu!',
      'Welcome to Kid Adventure Island!',
      progress.settings.language,
    );
    setScreen('hub');
  };

  const handleSelectWorld = (worldId: WorldId) => {
    audioEngine.unlock();
    audioEngine.playSfx('tap');
    setSelectedWorld(worldId);
    setScreen('world');
  };

  const handleSelectLevel = (lvl: LevelConfig) => {
    audioEngine.unlock();
    audioEngine.playSfx('tap');
    setVictoryStars(null);
    setActiveLevel(lvl);
    setScreen('play');
  };

  const handleLevelComplete = (stars: 1 | 2 | 3) => {
    if (!activeLevel) return;
    setProgress((prev) => recordLevelVictory(prev, activeLevel, stars));
    setVictoryStars(stars);
  };

  const nextLevelInWorld: LevelConfig | null = activeLevel
    ? getLevelsForWorld(activeLevel.world).find(
        (l) => l.orderInWorld === activeLevel.orderInWorld + 1,
      ) ?? null
    : null;

  const handleNextLevel = () => {
    setVictoryStars(null);
    if (nextLevelInWorld) {
      setActiveLevel(nextLevelInWorld);
    } else {
      setActiveLevel(null);
      setScreen('world');
    }
  };

  return (
    <>
      {screen === 'splash' && (
        <SplashScreen
          visualStyle={progress.settings.visualStyle}
          onStart={handleStartFromSplash}
        />
      )}

      {screen === 'hub' && (
        <TopicHubMap
          progress={progress}
          onSelectWorld={handleSelectWorld}
          onOpenExplore={() => {
            audioEngine.unlock();
            audioEngine.playSfx('tap');
            setShowExplore(true);
          }}
          onOpenParentGate={() => {
            audioEngine.playSfx('tap');
            setShowParentGate(true);
          }}
          onToggleVisualStyle={handleToggleVisualStyle}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'world' && (
        <WorldMap
          worldId={selectedWorld}
          progress={progress}
          onBackToHub={() => {
            audioEngine.playSfx('tap');
            setScreen('hub');
          }}
          onSelectLevel={handleSelectLevel}
          onOpenExplore={() => {
            audioEngine.unlock();
            audioEngine.playSfx('tap');
            setShowExplore(true);
          }}
          onOpenParentGate={() => {
            audioEngine.playSfx('tap');
            setShowParentGate(true);
          }}
          onToggleVisualStyle={handleToggleVisualStyle}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'play' && activeLevel && (
        <GameStage
          key={activeLevel.id}
          level={activeLevel}
          settings={progress.settings}
          onExit={() => {
            setVictoryStars(null);
            setActiveLevel(null);
            setScreen('world');
          }}
          onToggleVisualStyle={handleToggleVisualStyle}
          onComplete={handleLevelComplete}
        />
      )}

      {victoryStars !== null && activeLevel && (
        <VictoryModal
          level={activeLevel}
          nextLevel={nextLevelInWorld}
          stars={victoryStars}
          language={progress.settings.language}
          onNextLevel={handleNextLevel}
          onBackToMap={() => {
            setVictoryStars(null);
            setActiveLevel(null);
            setScreen('world');
          }}
        />
      )}

      {showExplore && (
        <ExploreDeck
          settings={progress.settings}
          onClose={() => setShowExplore(false)}
          onToggleVisualStyle={handleToggleVisualStyle}
        />
      )}

      {showParentGate && (
        <ParentGateModal
          settings={progress.settings}
          unlockedTotalCount={getTotalUnlockedCount(progress)}
          onUpdateSettings={handleUpdateSettings}
          onUnlockAll={() => setProgress((prev) => unlockAllLevelsData(prev))}
          onResetProgress={() => {
            setProgress(resetAllProgress());
            setShowParentGate(false);
          }}
          onClose={() => setShowParentGate(false)}
        />
      )}
    </>
  );
}

export default App;
