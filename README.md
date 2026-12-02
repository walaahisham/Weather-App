# 🌤️ Weatherly

<h3 align="center">Your Weather, Your Way.</h3>

<p align="center">
  A modern, responsive weather dashboard built with React.
  <br />
  Search cities, explore current weather, save favorites, and switch themes.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Zustand-State%20Management-orange" />
  <img src="https://img.shields.io/badge/Context_API-Theme%20Management-blue" />
</p>

---

## 📸 Screenshots

### ☀️ Light Mode

<p align="center">
  <img src="./public/screenshots/light-mode.png" alt="Weatherly Light Mode" width="90%" />
</p>

### 🌙 Dark Mode

<p align="center">
  <img src="./public/screenshots/dark-mode.png" alt="Weatherly Dark Mode" width="90%" />
</p>

---

## ✨ About The Project

Weatherly is a modern weather dashboard that provides current weather information for cities around the world.

The application focuses on a clean user interface, responsive design, and a smooth user experience.

## 🚀 Features

| Feature | Description |
|---|---|
| 🔍 City Search | Search for cities worldwide |
| 🌡️ Current Weather | View current temperature and conditions |
| 💧 Humidity | Display humidity percentage |
| 🌬️ Wind Speed | View current wind speed |
| ⭐ Favorites | Save, select, and remove favorite cities |
| 🌙 Dark Mode | Switch between Light and Dark themes |
| 💾 Persistent Storage | Save favorite cities and preferences |
| ⏳ Loading States | Display loading indicators |
| ⚠️ Error Handling | Show helpful error messages |
| 📱 Responsive UI | Adapt to different screen sizes |

## 🛠️ Built With

- **React.js** – Building the user interface.
- **Vite** – Development environment and build tool.
- **Tailwind CSS** – Styling and responsive layouts.
- **Zustand** – Managing favorite cities.
- **Context API** – Managing the application theme.
- **JavaScript (ES6+)** – Application logic.
- **Open-Meteo API** – Weather and geocoding data.

## 🌍 API Integration

Weatherly uses the free Open-Meteo API.

**Geocoding API:** Converts city names into geographic coordinates.

`https://geocoding-api.open-meteo.com/v1/search`

**Weather Forecast API:** Retrieves current weather information using latitude and longitude.

`https://api.open-meteo.com/v1/forecast`

No API key is required.

## 📂 Project Structure

```text
weatherly/
├── public/
│   └── screenshots/
│       ├── light-mode.png
│       └── dark-mode.png
├── src/
│   ├── components/
│   │   ├── layouts/
│   │   └── shared/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd weatherly
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## 🎨 Theme Support

Weatherly supports two visual modes:

- ☀️ **Light Mode:** Clean white surfaces with blue accents.
- 🌙 **Dark Mode:** A comfortable dark interface with blue highlights.

Your selected theme is saved between visits.

## 🌐 Deployment

You can deploy Weatherly using:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

Configure the required environment variables in your deployment settings.

## 👩‍💻 Author

**Walaa Hisham**

---

<p align="center">
  Made with ❤️ and React
  <br />
  <strong>Weatherly — Stay Ahead of the Weather.</strong>
</p>