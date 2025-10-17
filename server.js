const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

// In-memory data storage (for simplicity)
let products = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Phone', price: 500 },
];

let orders = [];
let orderId = 1;

// 1. View all products
app.get('/products', (req, res) => {
  res.json(products);
});

// 2. Create a new order
app.post('/orders', (req, res) => {
  const { customerName, items } = req.body;

  if (!customerName || !items || !Array.isArray(items)) {
    return res.status(400).json({ message: 'Invalid order data' });
  }

  const newOrder = {
    id: orderId++,
    customerName,
    items,
    status: 'pending',
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// 2. Manage orders (update order status)
app.put('/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id);
  const { status } = req.body;

  const order = orders.find(o => o.id === orderId);
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (status) order.status = status;

  res.json(order);
});

// 3. Track order status
app.get('/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json({ id: order.id, status: order.status });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
