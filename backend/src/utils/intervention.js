import { APP_CONFIG } from '../config.js';

export const getInterventionStatus = ({ usageSeconds, points }) => {
  const usageMinutes = Math.floor(usageSeconds / 60);

  const grayscaleAndMuteActive = usageMinutes >= APP_CONFIG.grayscaleThresholdMinutes;
  const lockActive = usageMinutes >= APP_CONFIG.dailyLimitMinutes || points <= 0;

  return {
    usageMinutes,
    grayscaleAndMuteActive,
    lockActive
  };
};
