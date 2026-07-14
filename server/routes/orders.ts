import { Router } from "express";
import { supabase } from "../lib/supabase";

export const ordersRouter = Router();

const getUserId = (req: any) => req.headers['x-user-id'] || req.body.userId;

// GET /api/orders
ordersRouter.get("/", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const { data, error } = await supabase
      .from("orders")
      .select("*, items:order_items(*, product:products(*))")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/orders/checkout
ordersRouter.post("/checkout", async (req, res) => {
  try {
    const userId = getUserId(req);
    const { shippingAddress } = req.body;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    // 1. Get user cart
    const { data: cart, error: cartError } = await supabase
      .from("carts")
      .select("id, items:cart_items(*, product:products(price))")
      .eq("user_id", userId)
      .single();

    if (cartError || !cart) return res.status(400).json({ error: "Cart not found" });
    if (cart.items.length === 0) return res.status(400).json({ error: "Cart is empty" });

    // 2. Calculate total amount
    let totalAmount = 0;
    cart.items.forEach((item: any) => {
      totalAmount += item.quantity * (item.product?.price || 0);
    });

    // 3. Create Order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: userId,
        total_amount: totalAmount,
        status: "processing",
        shipping_address: shippingAddress || {}
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 4. Create Order Items
    const orderItems = cart.items.map((item: any) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price_at_time: item.product?.price || 0
    }));

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
    if (itemsError) throw itemsError;

    // 5. Clear cart
    await supabase.from("cart_items").delete().eq("cart_id", cart.id);

    res.status(201).json(order);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
