const axios = require("../utils/axiosRetry");
const redisClient = require("../config/redisClient");

const getUserRepos = async (username) => {
  const cacheKey = `repos:${username}`;

  // Check cache
  const cachedData = await redisClient.get(cacheKey);
  if (cachedData) {
    return JSON.parse(cachedData);
  }

  try {
    const response = await axios.get(
      `https://api.github.com/users/${username}/repos`
    );

    // Store in Redis (TTL = 60 seconds)
    await redisClient.setEx(cacheKey, 60, JSON.stringify(response.data));

    return response.data;
  } catch (error) {
    throw {
      status: error.response?.status || 500,
      message: "Failed to fetch repositories",
    };
  }
};

module.exports = { getUserRepos };