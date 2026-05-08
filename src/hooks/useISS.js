import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import calculateSpeed from '../utils/haversine.js';
import reverseGeocode from '../utils/geoReverse.js';

const ISS_URL = '/api/iss/iss-now.json';
const ASTROS_URL = '/api/iss/astros.json';

export function useISS(autoRefresh = true) {
  const positionsRef = useRef([]);
  const intervalRef = useRef(null);
  const [position, setPosition] = useState(null);
  const [positions, setPositions] = useState([]);
  const [speed, setSpeed] = useState(0);
  const [speedHistory, setSpeedHistory] = useState([]);
  const [nearestPlace, setNearestPlace] = useState('Waiting for signal...');
  const [trackedCount, setTrackedCount] = useState(0);
  const [astronauts, setAstronauts] = useState([]);
  const [peopleCount, setPeopleCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchISS = useCallback(async () => {
    try {
      setError(null);
      const { data } = await axios.get(ISS_URL);
      const nextPosition = {
        lat: Number(data.iss_position.latitude),
        lng: Number(data.iss_position.longitude),
        timestamp: Number(data.timestamp) * 1000,
      };

      const previous = positionsRef.current.at(-1);
      const nextPositions = [...positionsRef.current, nextPosition].slice(-15);
      positionsRef.current = nextPositions;
      setPosition(nextPosition);
      setPositions(nextPositions);
      setTrackedCount(nextPositions.length);

      if (previous) {
        const timeDiffSeconds = Math.max((nextPosition.timestamp - previous.timestamp) / 1000, 1);
        const nextSpeed = calculateSpeed(previous, nextPosition, timeDiffSeconds);
        setSpeed(nextSpeed);
        setSpeedHistory((history) => [
          ...history,
          { speed: nextSpeed, timestamp: nextPosition.timestamp },
        ].slice(-30));
      }

      reverseGeocode(nextPosition.lat, nextPosition.lng)
        .then(setNearestPlace)
        .catch(() => setNearestPlace('Over ocean / remote area'));

      setLoading(false);
      toast.success('ISS position updated', {
        duration: 2000,
        style: {
          background: '#111827',
          color: '#ffffff',
        },
      });
    } catch (fetchError) {
      const message = fetchError.message || 'Unable to fetch ISS location';
      setError(message);
      setLoading(false);
      toast.error('ISS signal unavailable', { duration: 3000 });
    }
  }, []);

  useEffect(() => {
    fetchISS();

    if (autoRefresh) {
      intervalRef.current = window.setInterval(fetchISS, 15000);
    }

    return () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, [autoRefresh, fetchISS]);

  useEffect(() => {
    async function fetchAstronauts() {
      try {
        const { data } = await axios.get(ASTROS_URL);
        setAstronauts(data.people || []);
        setPeopleCount(data.number || 0);
      } catch {
        toast.error('Could not load astronaut roster', { duration: 3000 });
      }
    }

    fetchAstronauts();
  }, []);

  return {
    position,
    positions,
    speed,
    speedHistory,
    nearestPlace,
    trackedCount,
    loading,
    error,
    refresh: fetchISS,
    astronauts,
    peopleCount,
  };
}

export default useISS;
