
const {
  fetchUserProfile,
  fetchUserRepos,
} = require("../services/githubService");

function parseNumber(value, defaultValue) {
  const num = Number(value);
  return Number.isNaN(num) ? defaultValue : num;
}


async function getUserProfile(req, res, next) {
  try {
    const { username } = req.params;

    if (!username) {
      const error = new Error("Username is required");
      error.statusCode = 400;
      throw error;
    }

    const user = await fetchUserProfile(username);
    res.json({
      source: user._source, // api or cache
      data: user.data,
    });
  } catch (err) {
    next(err);
  }
}


async function listUserRepos(req, res, next) {
  try {
    const { username } = req.params;
    const { language, minStars, sort } = req.query;

    if (!username) {
      const error = new Error("Username is required");
      error.statusCode = 400;
      throw error;
    }

    const reposResult = await fetchUserRepos(username);
    let repos = reposResult.data;

   
    if (!Array.isArray(repos)) {
      const error = new Error("Invalid response format from GitHub");
      error.statusCode = 502;
      throw error;
    }

 
    let filtered = repos;

    if (language) {
      const langLower = language.toLowerCase();
      filtered = filtered.filter(
        (r) => r.language && r.language.toLowerCase() === langLower
      );
    }

    const minStarsNum = parseNumber(minStars, null);
    if (minStarsNum !== null) {
      filtered = filtered.filter((r) => r.stargazers_count >= minStarsNum);
    }

    
    if (sort) {
      if (sort === "stars") {
        filtered = filtered.slice().sort((a, b) => b.stargazers_count - a.stargazers_count);
      } else if (sort === "name") {
        filtered = filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
      }
    }

   
    const listView = filtered.map((r) => ({
      id: r.id,
      name: r.name,
      full_name: r.full_name,
      description: r.description,
      language: r.language,
      stargazers_count: r.stargazers_count,
      html_url: r.html_url,
      updated_at: r.updated_at,
    }));

    res.json({
      source: reposResult._source,
      total: listView.length,
      filters: {
        language: language || null,
        minStars: minStarsNum,
        sort: sort || null,
      },
      data: listView,
    });
  } catch (err) {
    next(err);
  }
}


async function getRepoDetails(req, res, next) {
  try {
    const { username, repoName } = req.params;

    if (!username || !repoName) {
      const error = new Error("Username and repoName are required");
      error.statusCode = 400;
      throw error;
    }

    const reposResult = await fetchUserRepos(username);
    const repos = reposResult.data;

    if (!Array.isArray(repos)) {
      const error = new Error("Invalid response format from GitHub");
      error.statusCode = 502;
      throw error;
    }

    const repo = repos.find((r) => r.name.toLowerCase() === repoName.toLowerCase());

    if (!repo) {
      const error = new Error("Repository not found for this user");
      error.statusCode = 404;
      throw error;
    }

    res.json({
      source: reposResult._source, // api or cache
      data: repo,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getUserProfile,
  listUserRepos,
  getRepoDetails,
};
