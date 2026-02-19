
## Netflix Clone – Frontend App

### 🎨 Design System & Theme
Set up a Netflix-inspired dark theme with `#141414` background, `#E50914` red accents, and white text throughout. All components will use this consistent color palette with smooth hover animations and modern typography.

---

### 🔐 Authentication Flow

**Sign Up Page (`/signup`)**
- Form with: Name, Email, Gender (dropdown), Password, Confirm Password, Subscription Type (Free / Paid toggle)
- On submit: generate a 6-digit OTP, simulate sending it via EmailJS (or store it in localStorage for verification), then navigate to OTP screen

**OTP Verification Page**
- 6-digit OTP input fields (one per digit)
- Verify button: checks OTP against stored value
- Success → redirect to `/login`; failure → show error toast

**Login Page (`/login`)**
- Email & Password fields
- On success: save user object to localStorage, redirect to `/`
- Error handling with toast notifications

**Auth Context (Context API)**
- Global auth state: `user`, `isAuthenticated`, `subscriptionType`
- Persisted in localStorage for session continuity
- Protected route wrapper that redirects unauthenticated users

---

### 🏠 Home Page (Netflix-Style)

**Hero Banner**
- Large full-width background with a featured movie poster/backdrop
- Movie title, short plot description
- "▶ Play" and "ℹ More Info" buttons with Netflix styling

**Category Slider Rows (Horizontal Carousel)**
Each row fetches from OMDb API and displays 5 cards with horizontal scroll:
- 🔥 Popular Movies (`?s=avengers`)
- ⭐ Top Rated (`?s=marvel`)
- 📺 Trending TV Shows (`?s=series&type=series`)
- 🎌 Anime (`?s=anime`)
- 🎬 Action Movies (`?s=action`)

**Movie Card**
- Poster image, Title, Year, Type badge
- Hover effect: zoom + overlay with short plot details

---

### 🎬 Content Pages

**Movies Page (`/movies`)**
- Grid layout (4–5 cards per row)
- Fetches `?s=movie&type=movie`
- Pagination controls
- Click on card → opens a modal with full movie details (plot, director, actors, rating, etc.)

**TV Shows Page (`/tvshows`)**
- Same grid layout as Movies
- Fetches `?s=series&type=series`
- Details modal on click

**Anime Page (`/anime`)**
- Fetches `?s=anime`
- Same card grid layout

---

### 🔎 Search Feature

**Navbar Search Bar**
- Expandable search input in the navbar
- On Enter/submit → navigates to `/search/:query`

**Search Results Page**
- Fetches `?s=QUERY` from OMDb
- Results displayed in a responsive grid
- Shows "No results found" state if empty

---

### 👤 User Profile Page (`/profile`)

- Displays: Name, Email, Gender, Subscription Type
- **Free users**: Upgrade banner → "Upgrade to Premium for unlimited access 🔒" with a CTA button
- **Paid users**: "✨ Premium Member" badge prominently shown
- Logout button that clears localStorage and redirects to `/login`

---

### 🧭 Navbar

- Netflix-styled logo (red "NETFLICK" or similar)
- Navigation links: Home, Movies, TV Shows, Anime
- Search bar (expandable)
- Profile avatar icon (top right) → dropdown with Profile & Logout
- Mobile responsive with a hamburger menu

---

### ⚙️ Services & API Layer

A centralized `api.js` service using Axios:
- Base URL: `https://www.omdbapi.com/`
- API Key: `4176c0cb` (stored in code since it's a public API key)
- Reusable functions: `searchMovies(query)`, `getMovieById(id)`, `searchByType(type)`

---

### ✨ Extra Features

- **Loading skeletons** while data fetches
- **Toast notifications** for auth events (login success, wrong OTP, etc.)
- **Scroll-to-top** button
- **Fully responsive** – mobile-first design with collapsible nav
