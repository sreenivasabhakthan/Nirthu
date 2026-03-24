import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usageApi } from '../services/api';

const TICK_SECONDS = 1;

export const useNirthuUsage = () => {
  const [status, setStatus] = useState({
    usageSeconds: 0,
    usageMinutes: 0,
    points: 60,
    grayscaleAndMuteActive: false,
    lockActive: false,
    config: {
      dailyLimitMinutes: 60,
      dailyPoints: 60,
      deductionIntervalMinutes: 10,
      pointsDeductionPerInterval: 10,
      grayscaleThresholdMinutes: 30
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const scrollSinceLastTickRef = useRef(false);

  const refreshStatus = useCallback(async () => {
    try {
      const data = await usageApi.getStatus();
      setStatus(data);
      setError('');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const tickUsage = useCallback(async () => {
    try {
      const data = await usageApi.updateUsage(TICK_SECONDS);
      setStatus(data);
      setError('');
    } catch (requestError) {
      setError(requestError.message);
    }
  }, []);

  const resetDaily = useCallback(async () => {
    const data = await usageApi.resetDaily();
    setStatus(data);
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  useEffect(() => {
    const onScroll = () => {
      if (!status.lockActive) {
        scrollSinceLastTickRef.current = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [status.lockActive]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      if (scrollSinceLastTickRef.current && !status.lockActive) {
        tickUsage();
      }
      scrollSinceLastTickRef.current = false;
    }, TICK_SECONDS * 1000);

    return () => window.clearInterval(intervalId);
  }, [status.lockActive, tickUsage]);

  const derived = useMemo(() => {
    const usagePercentage = Math.min(
      (status.usageMinutes / status.config.dailyLimitMinutes) * 100,
      100
    );

    const pointsPercentage = Math.min((status.points / status.config.dailyPoints) * 100, 100);

    return {
      usagePercentage,
      pointsPercentage
    };
  }, [status]);

  return {
    status,
    loading,
    error,
    resetDaily,
    refreshStatus,
    ...derived
  };
};
