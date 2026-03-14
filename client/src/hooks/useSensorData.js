import { useState, useEffect, useCallback } from 'react';
import { getSocket } from '../services/socket';
import { fetchLatestReading, fetchSensorData } from '../services/api';

export function useSensorData() {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadInitialData = useCallback(async () => {
    try {
      const [latestData, historyData] = await Promise.all([
        fetchLatestReading(),
        fetchSensorData('24h', 200),
      ]);
      setLatest(latestData);
      setHistory(historyData);
      if (latestData?.alerts?.length) {
        setAlerts(latestData.alerts);
      }
    } catch (err) {
      console.error('Failed to load sensor data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInitialData();

    const socket = getSocket();

    socket.on('new-reading', (data) => {
      setLatest(data);
      setHistory(prev => {
        const updated = [...prev, data];
        if (updated.length > 200) updated.shift();
        return updated;
      });
    });

    socket.on('alert', (newAlerts) => {
      setAlerts(newAlerts);
    });

    return () => {
      socket.off('new-reading');
      socket.off('alert');
    };
  }, [loadInitialData]);

  return { latest, history, alerts, loading };
}
