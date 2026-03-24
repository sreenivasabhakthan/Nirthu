import { APP_CONFIG } from '../config.js';

const MS_IN_DAY = 24 * 60 * 60 * 1000;

/**
 * In-memory store for a single-user simulation.
 * Could be replaced by DB storage later.
 */
const usageState = {
  usageSeconds: 0,
  points: APP_CONFIG.dailyPoints,
  lastActiveAt: null,
  lastResetAt: new Date().toISOString()
};

const calculatePointsFromUsage = (usageSeconds) => {
  const usageMinutes = Math.floor(usageSeconds / 60);
  const intervals = Math.floor(usageMinutes / APP_CONFIG.deductionIntervalMinutes);
  const deducted = intervals * APP_CONFIG.pointsDeductionPerInterval;
  return Math.max(APP_CONFIG.dailyPoints - deducted, 0);
};

export const resetUsage = () => {
  usageState.usageSeconds = 0;
  usageState.points = APP_CONFIG.dailyPoints;
  usageState.lastActiveAt = null;
  usageState.lastResetAt = new Date().toISOString();
  return { ...usageState };
};

export const maybeAutoReset = () => {
  if (!usageState.lastActiveAt) return false;

  const elapsedSinceActive = Date.now() - new Date(usageState.lastActiveAt).getTime();
  if (elapsedSinceActive >= MS_IN_DAY) {
    resetUsage();
    return true;
  }

  return false;
};

export const updateUsage = (deltaSeconds = 0) => {
  maybeAutoReset();

  usageState.usageSeconds = Math.max(usageState.usageSeconds + deltaSeconds, 0);
  usageState.points = calculatePointsFromUsage(usageState.usageSeconds);
  usageState.lastActiveAt = new Date().toISOString();

  return { ...usageState };
};

export const getUsageStatus = () => {
  maybeAutoReset();
  return { ...usageState };
};
