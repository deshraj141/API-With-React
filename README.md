# React App with Live APIs

A complete React.js application using React Router and live API integrations. Features a responsive navigation bar, weather search, e-commerce products catalog, recipe search, and a contact form.

## Tech Stack

- **React 18** with Vite
- **React Router v6** for SPA navigation
- **Axios** for API requests
- **Bootstrap 5** for responsive UI

## Live APIs Integrated

1. **OpenWeather API** – Weather by city (temperature, humidity, condition, icon)
2. **Fake Store API** – E-commerce products with search/filter and product details
3. **TheMealDB API** – Recipe search with ingredients and instructions

## Project Structure

```
App/
├── public/
│   ├── vite.svg
│   └── _redirects          # Netlify SPA redirect
├── src/
│   ├── components/
│   │   └── Navbar.jsx      # Responsive navigation
│   ├── pages/
│   │   ├── Home.jsx        # Weather app section
│   │   ├── About.jsx       # About page
│   │   ├── Contact.jsx     # Contact form with validation
│   │   ├── Products.jsx    # Product list (Fake Store API)
│   │   ├── ProductDetails.jsx  # Product detail (dynamic routing)
│   │   └── Recipes.jsx     # Recipe search (TheMealDB)
│   ├── App.jsx             # Routes setup
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
├── vercel.json             # Vercel SPA config
└── README.md
```

## How to Run

### Prerequisites

- Node.js 18+ and npm

### Steps

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist` folder. Preview locally with:

```bash
npm run preview
```

## Deployment

### Deploy on Netlify

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket).

2. Log in to [Netlify](https://www.netlify.com/) and click **Add new site** → **Import an existing project**.

3. Connect your repository and use these settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

4. The `public/_redirects` file is already configured for SPA routing. Deploy.

### Deploy on Vercel

1. Push your code to a Git repository.

2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.

3. Import your repository. Vercel will auto-detect the Vite setup.

4. Use these settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`

5. `vercel.json` is already configured for SPA routing. Deploy.

## OpenWeather API Key (Optional)

The app uses a demo API key for OpenWeather. For production, get your own key:

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api).
2. Create a `.env` file in the project root:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```
3. In `src/pages/Home.jsx`, replace the hardcoded key with `import.meta.env.VITE_OPENWEATHER_API_KEY`.

## Features

- **SPA navigation** – No page reloads
- **Weather** – Search by city, Celsius, humidity, condition, icon, error handling
- **Products** – List, search, filter by category, product detail page with dynamic routing
- **Recipes** – Search by name, ingredients list, full cooking instructions, image
- **Contact form** – Name, Email, Message with validation and success message
- **Responsive design** – Bootstrap-based layout
