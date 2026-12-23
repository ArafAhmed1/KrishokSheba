# KrishokSheba

KrishokSheba is a web platform for Bangladesh's farming community. It brings crop information, practical planning tools, and farmer-buyer services together in one place.

## What it offers

- **Farmers:** crop listings, expense and profit tools, weather information, and farm planning.
- **Buyers:** crop discovery, orders, and messaging with farmers.
- **Students and administrators:** learning resources, platform dashboards, and management tools.
- **AI-powered tools:** chatbot and crop-disease features that require their external service credentials.

External services such as OAuth sign-in, email, weather data, AI, Cloudinary uploads, and SSLCommerz payments must be configured separately before their features can be used.

## Built with

- Next.js 16 App Router and React 19
- Tailwind CSS 4
- MongoDB
- JavaScript

## Run locally

### Requirements

- Node.js 20.9 or newer
- npm
- A MongoDB database

### Setup

Clone the repository and install its locked dependencies:

```bash
git clone https://github.com/ArafAhmed1/KrishokSheba.git
cd KrishokSheba
npm ci
```

Create a local `.env` file in the project root. At minimum, configure:

```text
MONGODB_URI=
DB_NAME=
JWT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Use long, unique secrets for `JWT_SECRET` and `NEXTAUTH_SECRET`. Add credentials for optional integrations only when you configure those services. Keep `.env` files and all real credentials out of Git.

Start the development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```

## Deploy to Vercel

Import the GitHub repository into Vercel and use the standard Next.js build settings. Add the required environment variables in the Vercel project settings for each environment. Update `NEXTAUTH_URL`, `NEXT_PUBLIC_APP_URL`, and `NEXT_PUBLIC_BASE_URL` to use your deployed domain. Configure provider callback URLs and payment gateway URLs after that domain is available.

MongoDB Atlas must allow connections from your deployment, and any enabled third-party integrations need their own valid production credentials.

## Project layout

```text
public/        Static images, icons, and animations
scripts/       Database migration and seed scripts
src/app/       App pages, layouts, and API routes
src/components/Reusable and feature-specific UI
src/contexts/  Shared client-side state
src/hooks/     Reusable React hooks
src/lib/       Database, authentication, API, and service helpers
src/i18n/      English and Bengali translations
docs/          Project and feature documentation
```

See [SRS.md](./SRS.md) for the project requirements document.

## Repository notes

- Keep environment-specific credentials in `.env` and never commit them.
- Run database scripts from the repository root.
- Review the files in `docs/` for feature-specific implementation notes.
- Run the lint and build checks before opening or deploying a change.
