const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get All Orders
router.get('/', async (req, res) => {
  try {
    const [orders] = await db.execute(`
      SELECT o.*, c.name as customer_name, c.phone as customer_phone, c.address as customer_address 
      FROM orders o
      JOIN customers c ON o.customer_id = c.id
      ORDER BY o.created_at DESC
    `);
    
    // Transform data to match frontend expectation
    const formattedOrders = orders.map(order => ({
      id: order.order_code,
      customer: {
        name: order.customer_name,
        phone: order.customer_phone,
        address: order.customer_address
      },
      total: order.total,
      status: order.status,
      date: order.created_at
    }));

    res.json(formattedOrders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get Order By ID (for Tracking)
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    // 1. Get Order & Customer
    const [rows] = await db.execute(`
      SELECT o.*, c.name as customer_name, c.phone as customer_phone, c.address as customer_address 
      FROM orders o
      JOIN customers c ON o.customer_id = c.id
      WHERE o.order_code = ?
    `, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const order = rows[0];

    // 2. Get Order Items
    const [items] = await db.execute(`
      SELECT oi.*, s.name as service_name, s.unit 
      FROM order_items oi
      JOIN services s ON oi.service_id = s.id
      WHERE oi.order_id = ?
    `, [order.id]);

    // 3. Get Timeline
    const [timeline] = await db.execute(`
      SELECT * FROM order_timeline WHERE order_id = ? ORDER BY timestamp ASC
    `, [order.id]);

    // Combine data
    const result = {
      id: order.order_code,
      customer: {
        name: order.customer_name,
        phone: order.customer_phone,
        address: order.customer_address,
        notes: order.notes
      },
      items: items.map(item => ({
        name: item.service_name,
        qty: item.qty,
        unit: item.unit,
        price: item.price,
        subtotal: item.subtotal
      })),
      total: order.total,
      status: order.status,
      date: order.created_at,
      timeline: timeline.map(t => ({
        status: t.status,
        date: t.timestamp,
        active: t.is_active === 1
      }))
    };

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Create New Order
router.post('/', async (req, res) => {
  const { id, customer, items, total, status, timeline } = req.body;
  
  const connection = await db.getConnection(); // Start transaction
  try {
    await connection.beginTransaction();

    // 1. Find or Create Customer
    let customerId;
    const [existingCustomer] = await connection.execute('SELECT id FROM customers WHERE phone = ?', [customer.phone]);
    
    if (existingCustomer.length > 0) {
      customerId = existingCustomer[0].id;
      // Update info
      await connection.execute('UPDATE customers SET name = ?, address = ? WHERE id = ?', [customer.name, customer.address, customerId]);
    } else {
      const [newCustomer] = await connection.execute('INSERT INTO customers (name, phone, address) VALUES (?, ?, ?)', [customer.name, customer.phone, customer.address]);
      customerId = newCustomer.insertId;
    }

    // 2. Insert Order
    const [newOrder] = await connection.execute(
      'INSERT INTO orders (order_code, customer_id, total, status, notes) VALUES (?, ?, ?, ?, ?)',
      [id, customerId, total, status, customer.notes]
    );
    const orderDbId = newOrder.insertId;

    // 3. Insert Items
    for (const item of items) {
       // Note: item.id in frontend is like 'k-1', but in DB we need integer ID. 
       // We should ideally fetch the service ID by searching, however the current frontend IDs are strings.
       // For this migration, we need a mapping strategy. 
       // In the SQL seed, we just inserted services. 
       // Let's assume for now we might need to look up service by name or maintain a map.
       // HACK: For now, let's try to query service by NAME since names are unique in valid data.
       const [serviceRows] = await connection.execute('SELECT id FROM services WHERE name = ?', [item.name]);
       if (serviceRows.length > 0) {
         await connection.execute(
           'INSERT INTO order_items (order_id, service_id, qty, price, subtotal) VALUES (?, ?, ?, ?, ?)',
           [orderDbId, serviceRows[0].id, item.qty, item.price, item.price * item.qty]
         );
       }
    }

    // 4. Insert Timeline
    // Initialize default timeline
    const defaultTimeline = [
      'Pesanan Diterima', 'Dalam Antrian', 'Dijemput Kurir', 
      'Proses Cuci', 'Proses Setrika', 'Siap Diantar', 'Selesai'
    ];

    for (const statusName of defaultTimeline) {
      const isActive = statusName === status;
      await connection.execute(
        'INSERT INTO order_timeline (order_id, status, timestamp, is_active) VALUES (?, ?, ?, ?)',
        [orderDbId, statusName, isActive ? new Date() : null, isActive]
      );
    }

    await connection.commit();
    res.json({ success: true, message: 'Order created', orderId: id });

  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    connection.release();
  }
});

// Update Order Status
router.put('/:id/status', async (req, res) => {
  const { id } = req.params; // this is order_code (e.g. ORD-123)
  const { status } = req.body;

  try {
    // Get internal ID
    const [rows] = await db.execute('SELECT id FROM orders WHERE order_code = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Order not found' });
    const orderDbId = rows[0].id;

    // Update Order Table
    await db.execute('UPDATE orders SET status = ? WHERE id = ?', [status, orderDbId]);

    // Update Timeline
    await db.execute('UPDATE order_timeline SET is_active = 1, timestamp = NOW() WHERE order_id = ? AND status = ?', [orderDbId, status]);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
