
const fs = require("fs").promises;
const path = require("path");

const CACHE_FILE = path.join(__dirname, "../../data/cache.json");

// read cache file
async function readCacheFile() {
  try {
    const content = await fs.readFile(CACHE_FILE, "utf-8");
    if (!content.trim()) {
      return { users: {}, repos: {} };
    }
    const json = JSON.parse(content);
    return {
      users: json.users || {},
      repos: json.repos || {},
    };
  } catch (err) {
  
    return { users: {}, repos: {} };
  }
}

// write cache
async function writeCacheFile(cache) {
  const safeCache = {
    users: cache.users || {},
    repos: cache.repos || {},
  };
  await fs.writeFile(CACHE_FILE, JSON.stringify(safeCache, null, 2), "utf-8");
}

// Public cache helper functions

async function getCachedUser(username) {
  const cache = await readCacheFile();
  const entry = cache.users[username.toLowerCase()];
  return entry ? entry.data : null;
}

async function setCachedUser(username, data) {
  const cache = await readCacheFile();
  cache.users[username.toLowerCase()] = {
    data,
    cachedAt: new Date().toISOString(),
  };
  await writeCacheFile(cache);
}

async function getCachedRepos(username) {
  const cache = await readCacheFile();
  const entry = cache.repos[username.toLowerCase()];
  return entry ? entry.data : null;
}

async function setCachedRepos(username, data) {
  const cache = await readCacheFile();
  cache.repos[username.toLowerCase()] = {
    data,
    cachedAt: new Date().toISOString(),
  };
  await writeCacheFile(cache);
}

module.exports = {
  getCachedUser,
  setCachedUser,
  getCachedRepos,
  setCachedRepos,
};
