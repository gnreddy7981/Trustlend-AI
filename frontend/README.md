# Trustlend AI Frontend

React + Vite frontend for the Trustlend AI smart lending platform.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Routes

- `/login` — demo sign-in
- `/register` — borrower or lender registration form
- `/forgot-password` — recovery status (email integration is not connected)
- `/dashboard` — existing dashboard, protected by a frontend demo-session gate

The root path redirects to `/login`. Demo sign-in accepts any valid email and a
password of at least eight characters. It does not verify an identity or call a
backend. Registration validates the form but does not create an account.
Remember-me stores only a demo-session marker, never credentials. The frontend
gate is not authorization and must be replaced with backend-issued JWT
authentication before production use.

Dashboard navigation, search, notifications, and mobile navigation work in the
frontend. Live loan data, account settings, risk analysis, and wallet connection
remain unavailable until their backend or wallet integrations are implemented.
