# 🚀 GitHub Explorer API

A mini REST API application that integrates with the **GitHub Public API** to fetch, cache, filter, and present clean information about GitHub users and their repositories.

This project is developed as part of an **API Integration Internship Assignment** at GLOBAL TREND.

---

## 📌 Features

- Fetch **GitHub user profile**
- Fetch **user repositories** with caching
- Filter repositories by:
  - Language
  - Minimum stars
  - Sorting by stars or name
- View **detailed info of a single repo**
- In-memory file caching to reduce API calls
- Proper error handling:
  - Invalid users / repos
  - Network failures
  - Timeout handling
  - Malformed responses
- Clean folder structure & readable code

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js + Express | Server & Routing |
| Axios | API requests |
| Local JSON Cache | Store user + repo data |

---

## 📁 Project Structure

```
github-explorer/
│
├─ src/
│  ├─ routes/
│  │   └─ repoRoutes.js
│  ├─ controllers/
│  │   └─ repoController.js
│  ├─ services/
│  │   └─ githubService.js
│  ├─ utils/
│  │   └─ cache.js
│  └─ app.js
├─ screnshots/
├─ data/
│  └─ cache.json
│
├─ package.json
└─ README.md
```

---

## 🔧 Setup & Installation

1️⃣ Clone this repository  
```bash
git clone https://github.com/YOUR_USERNAME/github-explorer.git
cd github-explorer
```

2️⃣ Install dependencies  
```bash
npm install
```

3️⃣ Start the server  
```bash
node src/app.js
```

4️⃣ Open in browser or Postman  
```
http://localhost:3000/
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/:username` | Get user profile |
| GET | `/api/users/:username/repos` | List repos with filters |
| GET | `/api/users/:username/repos/:repoName` | Detailed repo info |

---

## 🔍 Repository Filters (Query Params)

| Param | Type | Example | Description |
|------|------|---------|-------------|
| `language` | string | `?language=javascript` | Filter by programming language |
| `minStars` | number | `?minStars=50` | Repos with minimum stars |
| `sort` | string | `?sort=stars` | Sort by stars |
| `sort` | string | `?sort=name` | Sort alphabetically |

---

## 🧪 Example API Requests

### Get User Profile
```
GET http://localhost:3000/api/users/sahildev109
```
![alt text](./screenshots/image.png)

### List Repos (JavaScript only)
```
GET http://localhost:3000/api/users/sahildev109/repos?language=javascript
```
![alt text](./screenshots/image-1.png)

### List Repos (Min stars: 1)
```
GET http://localhost:3000/api/users/sahildev109/repos?minStars=1&sort=stars
```
![alt text](./screenshots/image-2.png)
### Single Repository Details
```
GET http://localhost:3000/api/users/sahildev109/repos/Talk-to-Me
```
![alt text](./screenshots/image-3.png)
---

## 📢 Error Handling

This API gracefully handles:

- Invalid GitHub usernames
- Repository not found
- GitHub API rate limits
- Network issues
- Timeout & malformed responses

Example error:
```json
{
  "error": "Not Found",
  "message": "GitHub user or resource not found"
}
```

---

## 📦 Caching Details

- Cache stored in `data/cache.json`
- Automatically saves:
  - User profile data
  - Repository list data
- Reduces unnecessary GitHub requests
- Speeds up responses

---

## 🧑‍💻 Author

**Sahil Salap** — Computer Engineering Student, Mumbai, India <br>
sahilsalap75@gmail.com <br>
API Integration Internship Project for **GLOBAL TREND**

---

