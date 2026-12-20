# Vehicle & Machinery Trading Website

A modern, responsive website for a company specializing in buying and selling used vehicles, commercial transport, and industrial machinery.

The website allows visitors to browse available stock, view detailed information about individual machines, and submit information about equipment they wish to sell to the company.

## Features

### Website
- Homepage with an overview of the company and its main product categories.
- Stock overview with search and category filtering.
- Dynamic detail pages for individual vehicles and machines.
- Form for submitting vehicles or machinery for sale, including photographs.
- Responsive design for desktop, tablet, and mobile.

### Backend
- Firebase Firestore for machine data.
- Firebase Storage for machine photographs.
- Firebase Cloud Functions for processing submissions and sending email notifications.

*Backend features will be implemented in later development phases.*

## Tech Stack

- **Framework:** SvelteKit
- **Language:** TypeScript
- **Styling:** CSS
- **Backend:** Firebase
  - Cloud Firestore
  - Cloud Storage
  - Cloud Functions
- **Version control:** Git

## Project Structure

```text
src/
├── lib/
│   ├── components/    # Reusable UI components
│   ├── types/         # Shared TypeScript types
│   ├── services/      # Data and backend services
│   └── utils/         # Shared utility functions
├── routes/
│   ├── +layout.svelte # Shared application layout
│   ├── +page.svelte   # Homepage
│   ├── stock/
│   │   ├── +page.svelte
│   │   └── [id]/
│   │       └── +page.svelte
│   └── sell/
│       └── +page.svelte
├── app.css            # Global styles, if used
└── app.html
static/                # Static assets
```

The structure may evolve as the application grows.

## Requirements

Install the following before developing:

- [Node.js](https://nodejs.org/) — use a supported LTS version.
- npm — included with Node.js.
- Git.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

To open the application automatically in your browser:

```bash
npm run dev -- --open
```

The development server is usually available at `http://localhost:5173`.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Svelte and TypeScript checks |
| `npm run lint` | Run configured linting tools |
| `npm run format` | Format the code, if configured |

Some scripts depend on the options selected when scaffolding the project.

## Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/stock` | Browse available vehicles and machinery |
| `/stock/[id]` | View an individual machine |
| `/sell` | Submit a vehicle or machine for sale |

## Development Guidelines

- Use reusable Svelte components where appropriate.
- Use TypeScript for application logic and shared data types.
- Follow SvelteKit's filesystem-based routing conventions.
- Keep data access separate from presentation components where practical.
- Keep the design responsive and consistent across all pages.
- Never commit secrets, credentials, or private environment files to version control.

## Development Status

- [x] Initial project setup
- [ ] Shared layout and navigation
- [ ] Homepage structure and styling
- [ ] Stock overview and dynamic detail pages
- [ ] Sell-your-machine form
- [ ] Firebase integration
- [ ] Email notifications
- [ ] Testing and deployment

## License

Private project. All rights reserved.