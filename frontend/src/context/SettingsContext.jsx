import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../utils/api';

const SettingsContext = createContext();

const BASE_URL = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace('/api', '')
  : 'http://localhost:5000';

const CACHE_KEY = 'restaurant_settings_cache';

// Resolve relative upload URLs to absolute backend URLs
const resolveLogoUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('/uploads')) return `${BASE_URL}${url}`;
  return url;
};

// Load from localStorage cache (instant, no flicker on refresh)
const loadFromCache = () => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) return JSON.parse(cached);
  } catch (e) {}
  return null;
};

const saveToCache = (data) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch (e) {}
};

export const SettingsProvider = ({ children }) => {
  // Start from cache so logo shows IMMEDIATELY on refresh (no flicker)
  const [settings, setSettings] = useState(() => {
    const cached = loadFromCache();
    return cached || {
      restaurantName: 'Sweet Restaurant',
      logoUrl: null,
      primaryColor: '#f59e0b',
      currency: '₹',
      address: ''
    };
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await api.get('/settings/public');
        if (response.data && response.data.success) {
          const d = response.data.data;
          const fresh = {
            restaurantName: d.restaurantName || 'Sweet Restaurant',
            logoUrl: resolveLogoUrl(d.logoUrl),
            primaryColor: d.primaryColor || '#f59e0b',
            currency: d.currency || '₹',
            address: d.address || ''
          };
          setSettings(fresh);
          saveToCache(fresh); // Save to cache for next refresh
        }
      } catch (error) {
        console.error('Error fetching public settings:', error);
        // Keep cached/default on error - don't wipe settings
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const updateLocalSettings = (newSettings) => {
    setSettings(prev => {
      const updated = {
        ...prev,
        ...newSettings,
        logoUrl: newSettings.logoUrl !== undefined
          ? resolveLogoUrl(newSettings.logoUrl)
          : prev?.logoUrl
      };
      saveToCache(updated); // Persist to cache immediately
      return updated;
    });
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, updateLocalSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
