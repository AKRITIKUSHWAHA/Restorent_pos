import axios from 'axios';

// Get the central backend base URL from environment variables
const COMMON_BACKEND_URL = import.meta.env.VITE_COMMON_BACKEND_URL || 'http://localhost:3000';

const commonApi = axios.create({
  baseURL: COMMON_BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

/**
 * Submits a demo request to the centralized Kiaan Technology Backend.
 * 
 * @param {Object} demoData - The request details (fullName, email, phone, companyName, city, serviceName, message)
 * @returns {Promise<Object>} The API response data
 */
export const submitDemoRequest = async (demoData) => {
  const response = await commonApi.post('/api/demo', {
    ...demoData,
    source: "Kiaan's Restaurant Core", // Mandatory source identifier
  });
  return response.data;
};

/* 
 * FUTURE READY ABSTRACTIONS:
 * These stubs showcase how future modules can leverage the same central backend 
 * without modifying the underlying architecture.
 */

export const submitContactUs = async (contactData) => {
  const response = await commonApi.post('/api/contact', {
    ...contactData,
    source: "Kiaan's Restaurant Core",
  });
  return response.data;
};

export const submitSupportRequest = async (supportData) => {
  const response = await commonApi.post('/api/support', {
    ...supportData,
    source: "Kiaan's Restaurant Core",
  });
  return response.data;
};

export const submitFeedback = async (feedbackData) => {
  const response = await commonApi.post('/api/feedback', {
    ...feedbackData,
    source: "Kiaan's Restaurant Core",
  });
  return response.data;
};

export const submitFeatureRequest = async (featureData) => {
  const response = await commonApi.post('/api/feature-request', {
    ...featureData,
    source: "Kiaan's Restaurant Core",
  });
  return response.data;
};

export default commonApi;
