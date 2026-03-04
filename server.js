// Simple Express backend for linktree-style app with Stripe subscriptions
// Run with `node server.js` (or use nodemon in development).

require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test_...');
const bodyParser = require('body-parser');
const app = express();
const DATA_FILE = path.join(__dirname, 'data.json');

// load or initialise data store
let store = { users: {} };
if (fs.existsSync(DATA_FILE)) {
  try {
    store = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch (e) {
    console.error('failed to read data file', e);
  }
}
function saveStore() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2));
}

app.use(bodyParser.json());
// serve static frontend files (index.html, style.css, assets) from project root
app.use(express.static(path.join(__dirname)));

// a simple catch-all that returns index.html so frontend routing keeps working
// catch-all for non-API routes using a regex to avoid path-to-regexp parameter errors
app.get(/^\/(?!api|webhook).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// create a new user and Stripe customer subscription with trial
app.post('/api/signup', async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'email required' });

  // create stripe customer
  const customer = await stripe.customers.create({ email });
  // create subscription with 30-day trial; price must exist in your Stripe account
  const subscription = await stripe.subscriptions.create({
    customer: customer.id,
    items: [{ price: process.env.STRIPE_PRICE_ID || 'price_yourID' }],
    trial_period_days: 30,
  });

  // simple local record
  const userId = Date.now().toString();
  store.users[userId] = { email, stripeCustomerId: customer.id, subscriptionId: subscription.id, status: 'trialing', created: new Date().toISOString() };
  saveStore();

  res.json({ userId, subscription });
});

// webhook endpoint to receive subscription updates
app.post('/webhook', bodyParser.raw({ type: 'application/json' }), (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature failed', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // handle relevant events
  switch (event.type) {
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      const sub = event.data.object;
      // find local user
      const user = Object.values(store.users).find(u => u.subscriptionId === sub.id);
      if (user) {
        user.status = sub.status;
        saveStore();
      }
      break;
    // add more as needed
    default:
      break;
  }
  res.json({ received: true });
});

// simple profile retrieval
app.get('/api/user/:id', (req, res) => {
  const u = store.users[req.params.id];
  if (!u) return res.status(404).json({ error: 'not found' });
  res.json(u);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
