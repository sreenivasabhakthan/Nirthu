import { APP_CONFIG } from '../config.js';
import { getUsageStatus, resetUsage, updateUsage } from '../services/usageStore.js';
import { getInterventionStatus } from '../utils/intervention.js';

export const getStatus = (req, res) => {
  const state = getUsageStatus();
  const intervention = getInterventionStatus(state);

  return res.json({
    config: APP_CONFIG,
    ...state,
    ...intervention
  });
};

export const postUpdateUsage = (req, res) => {
  const { deltaSeconds = 0 } = req.body || {};

  if (typeof deltaSeconds !== 'number' || Number.isNaN(deltaSeconds)) {
    return res.status(400).json({ error: 'deltaSeconds must be a number' });
  }

  const state = updateUsage(deltaSeconds);
  const intervention = getInterventionStatus(state);

  return res.json({
    config: APP_CONFIG,
    ...state,
    ...intervention
  });
};

export const postReset = (req, res) => {
  const state = resetUsage();
  const intervention = getInterventionStatus(state);

  return res.json({
    message: 'Usage reset successfully',
    config: APP_CONFIG,
    ...state,
    ...intervention
  });
};
