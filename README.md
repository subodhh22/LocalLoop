<div align="center">

# ?? LocalLoop
### *“Don't Just Visit. Experience.”*

A modern, responsive landing page and frontend prototype for discovering authentic, handcrafted local experiences hosted by passionate local people.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-2F6652.svg?style=for-the-badge)](LICENSE)

</div>

---

## ?? About LocalLoop

**LocalLoop** connects curious travelers with authentic local hosts who know their city best. Whether it is tasting secret street foods in hidden courtyards, catching sunrise vistas from Himalayan ridges, spinning pottery with master craftsmen, or learning heritage culinary traditions, LocalLoop empowers travelers to experience destinations through genuine local eyes.

---

## ? Features

- ?? **Sticky Navigation**: Smooth backdrop blur header with brand icon, section navigation, and mobile hamburger drawer.
- ?? **Hero Showcase**: High-impact lifestyle photography, clear value proposition, action CTAs, and a floating verified community review card (`????? 4.9`).
- ?? **Interactive Search**: Search experiences by destination (*Where?*) or activity keyword (*What are you looking for?*) with smooth auto-scroll and dynamic filtering.
- ?? **6 Handpicked Experiences**:
  1. *Kathmandu Street Food Adventure* (Food & Drink · Kathmandu · $35)
  2. *Sunrise at Nagarkot* (Adventure · Nagarkot · $30)
  3. *Traditional Pottery Workshop* (Art & Culture · Bhaktapur · $25)
  4. *Newari Cooking Class* (Food & Drink · Lalitpur · $40)
  5. *Himalayan Photography Walk* (Photography · Kathmandu · $28)
  6. *Hidden Temples of Patan* (Culture · Patan · $22)
- ?? **Interactive Favorites**: Heart buttons with pop animations that toggle and persist active states.
- ?? **Category Filter**: 6 categories (*Food & Drink*, *Adventure*, *Art & Culture*, *Photography*, *Wellness*, *Nature*) with interactive filtering.
- ?? **How It Works**: 3-step numbered journey (*01 Discover*, *02 Connect*, *03 Experience*).
- ?? **Become a Host**: Two-column layout showcasing host benefits, schedule flexibility, and host community.
- ?? **Traveler Testimonials**: Genuine reviews from verified international travelers.
- ?? **Community Statistics**: High-contrast dark green metrics bar (*10,000+ Travelers*, *2,500+ Hosts*, *50+ Cities*, *4.9/5 Rating*).
- ?? **Dynamic Experience Modal**: Click *View Experience* on any card to view detailed itineraries, group sizes, languages, and pricing.
- ?? **Toast Notification System**: Lightweight, accessible toast messages for interactive user feedback.
- ?? **100% Responsive**: Tailored layouts for Desktop (3-col), Tablet (2-col), and Mobile (1-col, hamburger drawer, zero horizontal overflow).
- ?? **Custom 404 Page**: Branded fallback page for invalid routes on GitHub Pages.

---

## ?? Color Palette & Typography

| Color Name | Hex Code | Preview | Usage |
| :--- | :--- | :--- | :--- |
| **Cream** | `#FFF9F3` | ![#FFF9F3](https://via.placeholder.com/15/FFF9F3/000000?text=+) | Primary body background |
| **Dark** | `#17201C` | ![#17201C](https://via.placeholder.com/15/17201C/FFFFFF?text=+) | Headings, primary text, dark CTA |
| **Orange** | `#FF6B4A` | ![#FF6B4A](https://via.placeholder.com/15/FF6B4A/FFFFFF?text=+) | Primary action buttons, badges, highlights |
| **Green** | `#2F6652` | ![#2F6652](https://via.placeholder.com/15/2F6652/FFFFFF?text=+) | Stats section, logo icon, badges |
| **White** | `#FFFFFF` | ![#FFFFFF](https://via.placeholder.com/15/FFFFFF/000000?text=+) | Cards, modal, elevated surfaces |
| **Light Gray**| `#F3F4F1` | ![#F3F4F1](https://via.placeholder.com/15/F3F4F1/000000?text=+) | Inputs, secondary sections |

- **Headings**: `Poppins`, sans-serif
- **Body**: `Inter`, sans-serif

---

## ?? Project Structure

```text
localloop/
+-- index.html        # Main landing page markup
+-- 404.html          # Custom 404 error page for GitHub Pages
+-- styles.css        # Responsive CSS design system & animations
+-- app.js            # Vanilla JavaScript interactions & modal controller
+-- favicon.svg       # Brand vector icon
+-- .gitignore        # Git ignore rules
+-- LICENSE           # MIT License
+-- README.md         # Project documentation
```

---

## ?? How to Run Locally

Because this is a pure frontend prototype, **no installation or build steps are required**!

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/<YOUR-USERNAME>/localloop.git
   cd localloop
   ```
2. **Open in your browser:**
   - Double-click `index.html`, OR
   - Right-click `index.html` ? *Open with Google Chrome / Edge / Firefox*, OR
   - Run a simple local server:
     ```bash
     # Using Python 3
     python -m http.server 3000
     ```
     Then navigate to `http://localhost:3000` in your browser.

---

## ?? Publishing to GitHub & GitHub Pages

Follow these simple steps to publish your website live to the world for free using **GitHub Pages**:

### Step 1: Create a GitHub Repository
1. Log in to [GitHub](https://github.com).
2. Click **New repository** (or visit [github.com/new](https://github.com/new)).
3. Name your repository (e.g., `localloop`).
4. Keep it **Public**.
5. Do *not* check "Initialize with a README" (we already have one).
6. Click **Create repository**.

### Step 2: Push your code
In your local project directory terminal, run:

```bash
# Initialize git (if not already done)
git init -b main

# Stage and commit all files
git add .
git commit -m "feat: initial release of LocalLoop website"

# Link your local repo to GitHub
git remote add origin https://github.com/<YOUR-USERNAME>/localloop.git

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. In your GitHub repository, navigate to **Settings** (tab on the top right).
2. On the left sidebar under *Code and automation*, click **Pages**.
3. Under **Build and deployment** ? **Source**, select **Deploy from a branch**.
4. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
5. Wait ~60 seconds. Refresh the page and your live site URL will be displayed:
   ```text
   https://<YOUR-USERNAME>.github.io/localloop/
   ```

---

## ?? License

This project is licensed under the [MIT License](LICENSE) — free to use for personal and commercial projects.
