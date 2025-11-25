import { Client } from 'pg';

export async function createWaitlistUser(data: { name: string; email: string }) {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return {
        error: "Please enter a valid email address",
      };
    }

    // Check if email already exists
    const existingUser = await client.query(
      'SELECT id FROM waitlist_users WHERE email = $1',
      [data.email]
    );

    if (existingUser.rows.length > 0) {
      return {
        error: "You're already on the waitlist!",
      };
    }

    // Insert new user
    await client.query(
      'INSERT INTO waitlist_users (id, email, name, created_at) VALUES (gen_random_uuid(), $1, $2, NOW())',
      [data.email, data.name]
    );

    return {
      success: true,
    };
  } catch (error) {
    console.error("Database error:", error);
    return {
      error: "Something went wrong. Please try again later.",
    };
  } finally {
    await client.end();
  }
}