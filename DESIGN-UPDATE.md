# Premium White & Blue Admin UI Update

The admin frontend now uses a unified white-first visual system with professional blue accents.

## Updated areas
- White navigation sidebar with blue active navigation, refined spacing, and retained collapse/mobile behavior
- Clean fixed header with refined search, action buttons, notifications, and profile dropdown
- White sign-in experience with accessible form focus states
- Shared card, border, shadow, typography, button, input, table, badge, and overlay styling across all existing pages
- Updated dashboard and analytics chart colors and light tooltips
- Responsive content spacing and table overflow behavior for laptop, tablet, and mobile widths

## Functionality preserved
The existing React pages, routes, state, API client, authentication flow, product CRUD, order status updates, CSV export, notifications, and settings interactions were retained. The redesign is implemented as a visual layer plus a small sign-in markup restyle; no API endpoint or database integration was replaced.

## Run locally
```bash
npm install
npm run dev
```

Configure the API base URL in `.env` as required by your backend. The production build can be checked with:
```bash
npm run build
```
