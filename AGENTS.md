# ShopLedger agent instructions
Node.js CommonJS, Express 4, body-parser, vanilla HTML/CSS/JS, JSON store. Node 22+ recommended.
- `server.js` mounts routes and serves invoices; `public/` is the browser UI.
- `routes/`: products, orders, customers, reports.
- `lib/`: pricing, tax, coupons, invoice, inventory, orders, ledger, dates, reports, store.
- `config.js` contains shop, GST, coupon and inventory settings; `data/db.json` is the tracked store.
- Install existing dependencies with `npm install`; start with `npm start`; test with `node --test` (npm test is a placeholder).
- Write characterization tests before changing behaviour.
- Change only the module(s) the ticket concerns; keep the fix small.
- Tests use in-memory fixtures and never touch `data/db.json`.
- Add no dependencies; do not commit generated package-lock.json.
