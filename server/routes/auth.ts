import { Router } from "express";
import { supabase } from "../lib/supabase";

export const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    
    // 1. Sign up the user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        }
      }
    });

    if (error) throw error;

    // 2. Insert into our public.users table (or let a Supabase trigger do it)
    if (data.user) {
      const { error: insertError } = await supabase.from('users').upsert({
        id: data.user.id,
        email: data.user.email,
        full_name: fullName,
      });
      if (insertError) console.error("Error inserting into public.users", insertError);
    }

    res.status(201).json({ user: data.user, session: data.session });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/auth/login
authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    res.json({ user: data.user, session: data.session });
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
});
