import { getLevelsForWorld, LEVELS } from '../data/levels';
import type { GameSettings, LevelConfig, PersistedGameData, WorldId } from '../types/game';

export const STORAGE_KEY = 'edu_kid_adventure_v1';
export const TOTAL_LEVELS = LEVELS.length;

export const WORLD_MAX_LEVELS: Record<WorldId, number> = {
  animals: getLevelsForWorld('animals').length,
  colors: getLevelsForWorld('colors').length,
  numbers: getLevelsForWorld('numbers').length,
};

export const DEFAULT_GAME_DATA: PersistedGameData = {
  version: 1,
  unlockedLevel: 1,
  unlockedByWorld: {
    animals: 1,
    colors: 1,
    numbers: 1,
  },
  starsByLevel: {},
  settings: {
    language: 'vi',
    visualStyle: 'cartoon',
    soundEnabled: true,
    bgmEnabled: false,
  },
};

let memoryFallback: PersistedGameData = structuredClone(DEFAULT_GAME_DATA);

function clampWorldUnlock(world: WorldId, val: unknown): number {
  const n = typeof val === 'number' && Number.isFinite(val) ? Math.floor(val) : 1;
  return Math.min(WORLD_MAX_LEVELS[world], Math.max(1, n));
}

export function loadProgress(): PersistedGameData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_GAME_DATA);
    const parsed = JSON.parse(raw) as Partial<PersistedGameData> | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return structuredClone(DEFAULT_GAME_DATA);
    }

    const legacyUnlockedAll = typeof parsed.unlockedLevel === 'number' && parsed.unlockedLevel >= 12;
    const rawByWorld = parsed.unlockedByWorld;

    const unlockedByWorld: Record<WorldId, number> = rawByWorld
      ? {
          animals: clampWorldUnlock('animals', rawByWorld.animals),
          colors: clampWorldUnlock('colors', rawByWorld.colors),
          numbers: clampWorldUnlock('numbers', rawByWorld.numbers),
        }
      : legacyUnlockedAll
        ? { ...WORLD_MAX_LEVELS }
        : {
            animals: clampWorldUnlock('animals', parsed.unlockedLevel ?? 1),
            colors: 1,
            numbers: 1,
          };

    const rawSettings = parsed.settings;
    return {
      version: 1,
      unlockedLevel: unlockedByWorld.animals + unlockedByWorld.colors + unlockedByWorld.numbers - 2,
      unlockedByWorld,
      starsByLevel: parsed.starsByLevel && typeof parsed.starsByLevel === 'object' ? { ...parsed.starsByLevel } : {},
      settings: {
        language:
          rawSettings?.language === 'en' || rawSettings?.language === 'bilingual'
            ? rawSettings.language
            : 'vi',
        visualStyle: rawSettings?.visualStyle === 'real' ? 'real' : 'cartoon',
        soundEnabled: rawSettings?.soundEnabled !== false,
        bgmEnabled: rawSettings?.bgmEnabled === true,
      },
    };
  } catch {
    return structuredClone(memoryFallback);
  }
}

export function saveProgress(data: PersistedGameData): void {
  memoryFallback = structuredClone(data);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or Safari Private Mode errors gracefully
  }
}

export function isLevelUnlocked(data: PersistedGameData, level: LevelConfig): boolean {
  return level.orderInWorld <= (data.unlockedByWorld[level.world] ?? 1);
}

export function recordLevelVictory(
  prev: PersistedGameData,
  level: LevelConfig,
  stars: 1 | 2 | 3,
): PersistedGameData {
  const prevStars = prev.starsByLevel[level.id] ?? 0;
  const bestStars = Math.max(prevStars, stars) as 1 | 2 | 3;
  const currentWorldUnlocked = prev.unlockedByWorld[level.world] ?? 1;
  const nextWorldUnlocked = Math.min(
    WORLD_MAX_LEVELS[level.world],
    Math.max(currentWorldUnlocked, level.orderInWorld + 1),
  );

  const unlockedByWorld = {
    ...prev.unlockedByWorld,
    [level.world]: nextWorldUnlocked,
  };

  const next: PersistedGameData = {
    ...prev,
    unlockedLevel: unlockedByWorld.animals + unlockedByWorld.colors + unlockedByWorld.numbers - 2,
    unlockedByWorld,
    starsByLevel: {
      ...prev.starsByLevel,
      [level.id]: bestStars,
    },
  };
  saveProgress(next);
  return next;
}

export function updateGameSettings(
  prev: PersistedGameData,
  partial: Partial<GameSettings>,
): PersistedGameData {
  const next: PersistedGameData = {
    ...prev,
    settings: {
      ...prev.settings,
      ...partial,
    },
  };
  saveProgress(next);
  return next;
}

export function unlockAllLevelsData(prev: PersistedGameData): PersistedGameData {
  const next: PersistedGameData = {
    ...prev,
    unlockedLevel: TOTAL_LEVELS,
    unlockedByWorld: { ...WORLD_MAX_LEVELS },
  };
  saveProgress(next);
  return next;
}

export function resetAllProgress(): PersistedGameData {
  const fresh = structuredClone(DEFAULT_GAME_DATA);
  saveProgress(fresh);
  return fresh;
}

export function getWorldStars(data: PersistedGameData, worldId: WorldId): number {
  return getLevelsForWorld(worldId).reduce((sum, lvl) => sum + (data.starsByLevel[lvl.id] ?? 0), 0);
}

export function getTotalStars(data: PersistedGameData): number {
  return LEVELS.reduce((sum, lvl) => sum + (data.starsByLevel[lvl.id] ?? 0), 0);
}

export function getTotalUnlockedCount(data: PersistedGameData): number {
  return (
    (data.unlockedByWorld.animals ?? 1) +
    (data.unlockedByWorld.colors ?? 1) +
    (data.unlockedByWorld.numbers ?? 1)
  );
}
