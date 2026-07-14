import { Router } from "express";
import { supabase } from "../lib/supabase";

export const adminRouter = Router();

// GET /api/admin/dashboard
adminRouter.get("/dashboard", async (req, res) => {
  try {
    // In a real app, verify admin role here
    
    // 1. Total Orders
    const { count: ordersCount, error: ordersError } = await supabase
      .from("orders")
      .select("*", { count: 'exact', head: true });
      
    if (ordersError) throw ordersError;

    // 2. Total Users
    const { count: usersCount, error: usersError } = await supabase
      .from("users")
      .select("*", { count: 'exact', head: true });
      
    if (usersError) throw usersError;

    // 3. Total Products
    const { count: productsCount, error: productsError } = await supabase
      .from("products")
      .select("*", { count: 'exact', head: true });
      
    if (productsError) throw productsError;

    // 4. Revenue (sum of total_amount from orders)
    // Note: Supabase JS doesn't have aggregate sum yet, we'll fetch them or use a rpc
    const { data: allOrders, error: revError } = await supabase
      .from("orders")
      .select("total_amount")
      .eq("status", "completed"); // Only count completed orders

    if (revError) throw revError;
    const totalRevenue = allOrders.reduce((sum, order) => sum + Number(order.total_amount), 0);

    res.json({
      orders: ordersCount,
      users: usersCount,
      products: productsCount,
      revenue: totalRevenue
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
