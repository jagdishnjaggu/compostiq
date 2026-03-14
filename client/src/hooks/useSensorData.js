import { useState, useEffect } from 'react';
import {
  sensorDataRef,
  query,
  orderBy,
  limit,
  onSnapshot,
} from '../services/firebase';
import { generateAlerts, generateSuggestions } from '../utils/thresholds';

export function useSensorData() {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(sensorDataRef, orderBy('createdAt', 'desc'), limit(200));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (snapshot.empty) {
        setLoading(false);
        return;
      }

      const docs = snapshot.docs.map(doc => ({
        _id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
      })).reverse();

      setHistory(docs);

      const latestDoc = docs[docs.length - 1];
      if (latestDoc) {
        const currentAlerts = generateAlerts(latestDoc);
        const suggestions = generateSuggestions(latestDoc, latestDoc.phase);
        setLatest({ ...latestDoc, suggestions });
        setAlerts(currentAlerts);
      }

      setLoading(false);
    }, (error) => {
      console.error('Firestore listener error:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { latest, history, alerts, loading };
}
