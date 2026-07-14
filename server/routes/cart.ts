import { Router } from "express";
import { supabase } from "../lib/supabase";

export const cartRouter = Router();

// Middleware to extract user_id from headers (for simulation since we aren't using session cookies strictly)
const getUserId = (req: any) => req.headers['x-user-id'] || req.body.userId || req.query.userId;

// GET /api/cart
cartRouter.get("/", async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    // Find or create cart for user
    let { data: cart, error: cartError } = await supabase
      .from("carts")
      .select("*, items:cart_items(*, product:products(*))")
      .eq("user_id", userId)
      .single();

    if (cartError && cartError.code === 'PGRST116') {
      // Create cart if not exists
      const { data: newCart, error: newError } = await supabase
        .from("carts")
        .insert({ user_id: userId })
        .select()
        .single();
        
      if (newError) throw newError;
      cart = { ...newCart, items: [] };
    } else if (cartError) {
      throw cartError;
    }

    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/cart
cartRouter.post("/", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    // Get cart
    let { data: cart } = await supabase.from("carts").select("id").eq("user_id", userId).single();
    
    if (!cart) {
      const { data: newCart, error } = await supabase.from("carts").insert({ user_id: userId }).select("id").single();
      if (error) throw error;
      cart = newCart;
    }

    // Check if item exists in cart
    const { data: existingItem } = await supabase
      .from("cart_items")
      .select("*")
      .eq("cart_id", cart.id)
      .eq("product_id", productId)
      .single();

    let result;
    if (existingItem) {
      // Update quantity
      const { data, error } = await supabase
        .from("cart_items")
        .update({ quantity: existingItem.quantity + quantity })
        .eq("id", existingItem.id)
        .select()
        .single();
      if (error) throw error;
      result = data;
    } else {
      // Insert new item
      const { data, error } = await supabase
        .from("cart_items")
        .insert({ cart_id: cart.id, product_id: productId, quantity })
        .select()
        .single();
      if (error) throw error;
      result = data;
    }

    res.status(201).json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/cart/:itemId
cartRouter.delete("/:itemId", async (req, res) => {
  try {
    const { itemId } = req.params;
    const { error } = await supabase.from("cart_items").delete().eq("id", itemId);
    if (error) throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
