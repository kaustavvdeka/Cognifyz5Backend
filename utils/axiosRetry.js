const axios = require("axios");
const axiosRetry = require("axios-retry").default; // ✅ FIX

axiosRetry(axios, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return (
      error.code === "ECONNABORTED" ||
      error.response?.status >= 500
    );
  },
});

module.exports = axios;