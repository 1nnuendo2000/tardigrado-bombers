import { AREA_THEMES } from './config.js';
import { LEVELS_A } from './levels-a.js';
import { LEVELS_B, SURVIVAL_ARENA } from './levels-b.js';

export const LEVELS = [...LEVELS_A, ...LEVELS_B];

export const getLevelById = (id) => LEVELS.find((level) => level.id === id);

export const getLevelsByArea = (area) => LEVELS.filter((level) => level.area === area);

export const getAreaTheme = (area) => AREA_THEMES.find((theme) => theme.id === area) || AREA_THEMES[0];

export { SURVIVAL_ARENA };
