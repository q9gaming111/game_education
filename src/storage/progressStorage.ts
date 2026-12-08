import { getLevelsForWorld, LEVELS } from '../data/levels';
import type { GameSettings, LevelConfig, PersistedGameData, WorldId } from '../types/game';

export const STORAGE_KEY = 'edu_kid_adventure_v1';
export const TOTAL_LEVELS = LEVELS.length;

export const WORLD_MAX_LEVELS: Record<WorldId, number> = {
  animals: getLevelsForWorld('animals').length,
  colors: getLevelsForWorld('colors').length,
  numbers: getLevelsForWorld('numbers').length,
  shapes: getLevelsForWorld('shapes').length,
};

export const DEFAULT_GAME_DATA: PersistedGameData = {
  version: 1,
  unlockedLevel: 1,
  unlockedByWorld: {
    animals: 1,
    colors: 1,
    numbers: 1,
    shapes: 1,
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

function sumUnlocked(byWorld: Record<WorldId, number>): number {
  return (byWorld.animals ?? 1) + (byWorld.colors ?? 1) + (byWorld.numbers ?? 1) + (byWorld.shapes ?? 1);
}

export function loadProgress(): PersistedGameData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_GAME_DATA);
    const parsed = JSON.parse(raw) as Partial<PersistedGameData> | null;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return structuredClone(DEFAULT_GAME_DATA);
    }

    const legacyUnlockedAll = typeof parsed.unlockedLevel === 'number' && parsed.unlockedLevel >= TOTAL_LEVELS;
    const rawByWorld = parsed.unlockedByWorld as Partial<Record<WorldId, number>> | undefined;

    const unlockedByWorld: Record<WorldId, number> = rawByWorld
      ? {
          animals: clampWorldUnlock('animals', rawByWorld.animals),
          colors: clampWorldUnlock('colors', rawByWorld.colors),
          numbers: clampWorldUnlock('numbers', rawByWorld.numbers),
          shapes: clampWorldUnlock('shapes', rawByWorld.shapes),
        }
      : legacyUnlockedAll
        ? { ...WORLD_MAX_LEVELS }
        : {
            animals: clampWorldUnlock('animals', parsed.unlockedLevel ?? 1),
            colors: 1,
            numbers: 1,
            shapes: 1,
          };

    const rawSettings = parsed.settings;
    return {
      version: 1,
      unlockedLevel: sumUnlocked(unlockedByWorld) - 3,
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

  const unlockedByWorld: Record<WorldId, number> = {
    ...prev.unlockedByWorld,
    [level.world]: nextWorldUnlocked,
  };

  const next: PersistedGameData = {
    ...prev,
    unlockedLevel: sumUnlocked(unlockedByWorld) - 3,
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
  return sumUnlocked(data.unlockedByWorld);
}
