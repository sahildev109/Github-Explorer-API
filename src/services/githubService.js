
const axios = require("axios");
const {
  getCachedUser,
  setCachedUser,
  getCachedRepos,
  setCachedRepos,
} = require("../utils/cache");

const api = axios.create({
  baseURL: "https://api.github.com",
  timeout: 5000, // 5 seconds
  headers: {
    "Accept": "application/vnd.github+json",
    "User-Agent": "github-explorer-internship-project",
  },
});


async function fetchUserProfile(username) {
  // Check cache first
  const cached = await getCachedUser(username);
  if (cached) {
    return { _source: "cache", data: cached };
  }

  try {
    const response = await api.get(`/users/${username}`);

    if (!response || !response.data || !response.data.id) {
      const error = new Error("Malformed user data from GitHub");
      error.statusCode = 502;
      throw error;
    }

    await setCachedUser(username, response.data);

    return { _source: "api", data: response.data };
  } catch (err) {
    handleGitHubError(err);
  }
}

// fetch repos 
async function fetchUserRepos(username) {
  const cached = await getCachedRepos(username);
  if (cached) {
    return { _source: "cache", data: cached };
  }

  try {
    const response = await api.get(`/users/${username}/repos`, {
      params: {
        per_page: 100,
        sort: "updated",
      },
    });

    if (!response || !Array.isArray(response.data)) {
      const error = new Error("Malformed repo data from GitHub");
      error.statusCode = 502;
      throw error;
    }

    await setCachedRepos(username, response.data);

    return { _source: "api", data: response.data };
  } catch (err) {
    handleGitHubError(err);
  }
}
//github errors
function handleGitHubError(err) {
  if (err.response) {
    const status = err.response.status;

    if (status === 404) {
      const error = new Error("GitHub user or resource not found");
      error.statusCode = 404;
      throw error;
    }

    const error = new Error(
      `GitHub API error: ${status} ${err.response.statusText || ""}`.trim()
    );
    error.statusCode = status;
    throw error;
  } else if (err.code === "ECONNABORTED") {
    const error = new Error("Request to GitHub timed out");
    error.statusCode = 504;
    throw error;
  } else if (err.request) {
    const error = new Error("No response received from GitHub");
    error.statusCode = 503;
    throw error;
  } else {
    const error = new Error("Unexpected error calling GitHub API");
    error.statusCode = 500;
    throw error;
  }
}

module.exports = {
  fetchUserProfile,
  fetchUserRepos,
};
