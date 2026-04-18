# Cynosure ESS – Dashboard

A responsive Employee Self Service (ESS) dashboard built with HTML, CSS, Bootstrap 5, and jQuery. All data is loaded dynamically from a JSON file and rendered via JavaScript.

---

## Project Structure

```
Dashboard Project/
├── dashboard.html   # Main HTML layout and page structure
├── styles.css       # Custom styles, theming, and responsive rules
├── script.js        # jQuery logic — data rendering, interactions, animations
└── data.json        # All dashboard data (sidebar, stats, todos, meetings, etc.)
```

---

## Features

- **Responsive layout** — collapsible sidebar on desktop, slide-in drawer on mobile
- **Stat cards** — animated counters on page load
- **To-Do list** — star/unstar items with toggle support
- **Meetings panel** — scrollable list with time and duration badges
- **Ongoing Projects** — progress bars with animated entrance, avatar stacks
- **Tasks in Review** — status badges (Submitted / In Review / Approved)
- **Upcoming Events** — horizontally draggable card slider with smooth snap scrolling
- **Activity Feed** — tabbed feed with unread indicators and mark-all-as-read

---

## Dependencies

All dependencies are loaded via CDN — no install required.

| Library                                                    | Purpose                            |
| ---------------------------------------------------------- | ---------------------------------- |
| [Bootstrap 5.3](https://getbootstrap.com/)                 | Grid, utilities, layout            |
| [Bootstrap Icons 1.11](https://icons.getbootstrap.com/)    | Icon set                           |
| [jQuery 3.x](https://jquery.com/)                          | DOM manipulation, animations, AJAX |
| [Google Fonts – DM Sans & Sora](https://fonts.google.com/) | Typography                         |

---

## Getting Started

1. Clone or download the project folder.
2. Open `dashboard.html` in a browser.

> **Note:** The page fetches `data.json` via `$.getJSON()`, so it must be served over HTTP — opening the HTML file directly (`file://`) will cause the data to not load due to browser CORS restrictions.

**Quick way to run locally:**

```bash
npx serve .
```

Then visit the URL printed in the terminal (usually `http://localhost:3000`). Requires [Node.js](https://nodejs.org/) — `npx` will download `serve` automatically if not already installed.

---

## Data

All dashboard content is driven by `data.json`. Update the file to change what appears on the page — no HTML edits needed.

| Key            | Description                                             |
| -------------- | ------------------------------------------------------- |
| `sidebarData`  | Sidebar nav icons and labels                            |
| `statsData`    | Stat card values, icons, and color classes              |
| `todoData`     | To-do items with frequency badges and star state        |
| `meetingData`  | Meeting name, time, and duration                        |
| `projectsData` | Project name, description, progress, avatars, and stats |
| `reviewData`   | Task review items with status                           |
| `feedData`     | Activity feed entries and date separators               |

---

## Customisation

**Colors & theming** — all design tokens are CSS variables defined in `:root` inside `styles.css`:

**Adding a new sidebar item** — append an entry to `sidebarData` in `data.json`:

```json
{ "icon": "bi-bell-fill", "label": "Notifications", "active": false }
```

**Adding a new stat card** — append to `statsData` with a `colorClass` of `green`, `blue`, `orange`, or `purple`.

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Edge, Safari). Internet Explorer is not supported.
