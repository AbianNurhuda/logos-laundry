<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\OrderTimeline;
use App\Models\Customer;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    // GET /api/orders
    public function index(Request $request)
    {
        $query = Order::with(['customer', 'items.service']);

        // Search logic if needed (e.g. ?search=...)
        if ($request->has('search')) {
            $search = $request->search;
            $query->where('id', 'like', "%$search%")
                  ->orWhereHas('customer', function($q) use ($search) {
                      $q->where('name', 'like', "%$search%")
                        ->orWhere('phone', 'like', "%$search%");
                  });
        }

        $orders = $query->orderBy('date', 'desc')->get();
        return response()->json($orders);
    }

    // GET /api/orders/{id}
    public function show($id)
    {
        $order = Order::with(['customer', 'items.service', 'timeline'])->find($id);

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        return response()->json($order);
    }

    // POST /api/orders
    public function store(Request $request)
    {
        $request->validate([
            'customer' => 'required|array',
            'customer.name' => 'required',
            'customer.phone' => 'required',
            'items' => 'required|array',
            'items.*.id' => 'required', // Service ID
            'items.*.qty' => 'required|numeric|min:1',
            // 'total' is calculated server-side for security, or validated
        ]);

        try {
            DB::beginTransaction();

            // 1. Create or Update Customer
            $customer = Customer::firstOrCreate(
                ['phone' => $request->customer['phone']],
                ['name' => $request->customer['name'], 'address' => $request->customer['address'] ?? null]
            );

            // 2. Create Order
            // Generate ID if not provided (frontend usually sends ID, but safer to generate or validate)
            // Here we accept ID from frontend if provided to match the UI behavior (ORD-timestamp)
            // But strict backend should generate it. Let's use the one from request if available or generate.
            $orderId = $request->id ?? 'ORD-' . time() . rand(100,999);

            $order = Order::create([
                'id' => $orderId,
                'customer_id' => $customer->id,
                'total' => $request->total, // Ideally calculate this from services DB
                'status' => 'Pesanan Diterima',
                'date' => now(),
                'notes' => $request->customer['notes'] ?? null,
                'payment_status' => 'Unpaid'
            ]);

            // 3. Create Items
            foreach ($request->items as $item) {
                // Fetch service price logic should be here to be secure
                // For now trusting frontend price or just ID.
                // Assuming $item has 'price' or we fetch it.
                // Let's rely on frontend provided structure for now to match Node implementation behavior.
                OrderItem::create([
                    'order_id' => $order->id,
                    'service_id' => $item['id'], // Service ID
                    'qty' => $item['qty'],
                    'price' => $item['price']
                ]);
            }

            // 4. Create Timeline
            OrderTimeline::create([
                'order_id' => $order->id,
                'status' => 'Pesanan Diterima',
                'description' => 'Pesanan berhasil dibuat',
                'created_at' => now()
            ]);

            DB::commit();

            return response()->json(['success' => true, 'order' => $order], 201);

        } catch (\Exception $e) {
            DB::rollback();
            Log::error($e);
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    // PUT /api/orders/{id}/status
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required'
        ]);

        $order = Order::find($id);
        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        try {
            $order->update(['status' => $request->status]);

            // Add timeline
            OrderTimeline::create([
                'order_id' => $order->id,
                'status' => $request->status,
                'description' => 'Status diperbarui menjadi ' . $request->status,
                'created_at' => now()
            ]);

            return response()->json(['success' => true, 'order' => $order]);

        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }
}
