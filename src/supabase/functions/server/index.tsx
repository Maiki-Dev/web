import { Hono } from "npm:hono";
import { logger } from "npm:hono/logger";
import { cors } from "npm:hono/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Middleware
app.use("*", logger(console.log));
app.use(
  "*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
  })
);

// Supabase client for admin operations
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

// Auth signup route
app.post("/make-server-0efa56b9/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true,
    });

    if (error) {
      console.log("Signup error:", error);
      return c.json({ error: error.message }, 400);
    }

    // Create user profile in KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      created_at: new Date().toISOString(),
    });

    return c.json({ user: data.user });
  } catch (error) {
    console.log("Signup error:", error);
    return c.json({ error: "Failed to create user" }, 500);
  }
});

// Get user profile
app.get("/make-server-0efa56b9/profile", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const profile = await kv.get(`user:${user.id}`);
    return c.json({ profile });
  } catch (error) {
    console.log("Profile fetch error:", error);
    return c.json({ error: "Failed to fetch profile" }, 500);
  }
});

// Add to cart
app.post("/make-server-0efa56b9/cart/add", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { productId, name, price, image } = await c.req.json();

    // Get current cart
    const cartKey = `cart:${user.id}`;
    const cart = (await kv.get(cartKey)) || { items: [] };

    // Check if item already exists
    const existingItem = cart.items.find((item: any) => item.id === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({
        id: productId,
        name,
        price,
        image,
        quantity: 1,
        added_at: new Date().toISOString(),
      });
    }

    await kv.set(cartKey, cart);

    return c.json({ success: true, cart });
  } catch (error) {
    console.log("Add to cart error:", error);
    return c.json({ error: "Failed to add item to cart" }, 500);
  }
});

// Get cart
app.get("/make-server-0efa56b9/cart", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const cart = (await kv.get(`cart:${user.id}`)) || { items: [] };
    return c.json({ cart });
  } catch (error) {
    console.log("Get cart error:", error);
    return c.json({ error: "Failed to fetch cart" }, 500);
  }
});

// Update cart item quantity
app.put("/make-server-0efa56b9/cart/update", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { productId, quantity } = await c.req.json();
    const cartKey = `cart:${user.id}`;
    const cart = (await kv.get(cartKey)) || { items: [] };

    if (quantity <= 0) {
      cart.items = cart.items.filter((item: any) => item.id !== productId);
    } else {
      const item = cart.items.find((item: any) => item.id === productId);
      if (item) {
        item.quantity = quantity;
      }
    }

    await kv.set(cartKey, cart);
    return c.json({ success: true, cart });
  } catch (error) {
    console.log("Update cart error:", error);
    return c.json({ error: "Failed to update cart" }, 500);
  }
});

// Create order
app.post("/make-server-0efa56b9/orders", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { paymentMethod, billingInfo } = await c.req.json();

    // Get cart
    const cart = (await kv.get(`cart:${user.id}`)) || { items: [] };
    if (!cart.items || cart.items.length === 0) {
      return c.json({ error: "Cart is empty" }, 400);
    }

    // Calculate total
    const total = cart.items.reduce((sum: number, item: any) => {
      const price = parseFloat(
        item.price.replace(/[€$]/, "").replace(" EUR", "").replace(" USD", "")
      );
      return sum + price * item.quantity;
    }, 0);

    // Create order
    const orderId = `order_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    const order = {
      id: orderId,
      user_id: user.id,
      items: cart.items,
      total: total.toFixed(2),
      payment_method: paymentMethod,
      billing_info: billingInfo,
      status: "completed",
      created_at: new Date().toISOString(),
    };

    await kv.set(`order:${orderId}`, order);
    await kv.set(`user_order:${user.id}:${orderId}`, order);

    // Clear cart
    await kv.set(`cart:${user.id}`, { items: [] });

    return c.json({ success: true, order });
  } catch (error) {
    console.log("Create order error:", error);
    return c.json({ error: "Failed to create order" }, 500);
  }
});

// Get user orders
app.get("/make-server-0efa56b9/orders", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);
    if (!user || error) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const orders = await kv.getByPrefix(`user_order:${user.id}:`);
    return c.json({ orders });
  } catch (error) {
    console.log("Get orders error:", error);
    return c.json({ error: "Failed to fetch orders" }, 500);
  }
});

Deno.serve(app.fetch);
