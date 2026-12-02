# The Bride’s Pride

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Order flow

- Customers add bridal looks to their bag and submit an event date and phone number.
- The server stores each request in `data/orders.sqlite` and returns an order ID.
- Customers track it at `/track-order` with the order ID and checkout phone number.
- Store staff can update request statuses at `/admin/orders`.

Create `.env.local` from `.env.example` and set a private `STORE_ADMIN_KEY` before opening the admin page. Keep the key private. The database is stored in `data/orders.sqlite`; a production host must mount persistent storage at the project’s `data` directory.

Checkout submits a rental request. The store confirms availability and the rental quote before payment is arranged. No online payment processor is connected.

The built-in `node:sqlite` database needs a Node.js 24 runtime. A production host must provide persistent disk storage for the SQLite file; serverless hosts with temporary files need a managed database instead.

The collection currently uses editorial photos and look names. Replace them with The Bride’s Pride’s confirmed inventory and approved photography before taking live rental orders.
