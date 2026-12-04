
const pool = require("../config/db");
const bcrypt = require("bcryptjs");

// ===============================
// EMAIL VALIDATION
// ===============================
const isValidEmail = (email) => {
  const emailRegex =
    /^[A-Za-z0-9](?:[A-Za-z0-9._%+-]*[A-Za-z0-9])?@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

  const localPart = email.split("@")[0];

  return emailRegex.test(email) && localPart.length >= 3;
};

// ===============================
// PASSWORD VALIDATION
// ===============================
const isValidPassword = (password) => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9\s]/.test(password)
  );
};

// ===============================
// REGISTER USER
// ===============================
const registerUser = async (req, res) => {
  try {
    const { username, email, password, usertype } = req.body;

    // Check required fields
    if (!username || !email || !password || !usertype) {
      return res.status(400).json({
        message: "Please fill all the fields"
      });
    }

    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Validate username
    if (normalizedUsername.length < 3) {
      return res.status(400).json({
        message: "Username must contain at least 3 characters"
      });
    }

    // Validate email
    if (!isValidEmail(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address"
      });
    }

    // Validate password
    if (!isValidPassword(password)) {
      return res.status(400).json({
        message:
          "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character"
      });
    }

    // Validate user type
    if (!["Student", "Admin"].includes(usertype)) {
      return res.status(400).json({
        message: "Invalid user type"
      });
    }

    // Check if email already exists
    const existingEmail = await pool.query(
      "SELECT id FROM users WHERE LOWER(email) = $1",
      [normalizedEmail]
    );

    if (existingEmail.rows.length > 0) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // Check if username already exists
    const existingUsername = await pool.query(
      "SELECT id FROM users WHERE LOWER(username) = LOWER($1)",
      [normalizedUsername]
    );

    if (existingUsername.rows.length > 0) {
      return res.status(409).json({
        message: "Username already taken"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user into database
    const result = await pool.query(
      `
      INSERT INTO users (username, email, password, user_type)
      VALUES ($1, $2, $3, $4)
      RETURNING id, username, email, user_type
      `,
      [
        normalizedUsername,
        normalizedEmail,
        hashedPassword,
        usertype
      ]
    );

    const user = result.rows[0];

    // Registration successful
    return res.status(201).json({
      message: "Registration successful",
      user
    });

  } catch (error) {
    console.log("REGISTER ERROR:", error);

    return res.status(500).json({
      message: "Registration failed"
    });
  }
};

// ===============================
// LOGIN USER
// ===============================
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check required fields
    if (!username || !password) {
      return res.status(400).json({
        message: "Please enter username and password"
      });
    }

    // Find user by username
    const result = await pool.query(
      `
      SELECT *
      FROM users
      WHERE LOWER(username) = LOWER($1)
      `,
      [username.trim()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    const user = result.rows[0];

    // Compare entered password with hashed password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid username or password"
      });
    }

    // Never send password to frontend
    const safeUser = {
      id: user.id,
      username: user.username,
      email: user.email,
      user_type: user.user_type
    };

    return res.status(200).json({
      message: "Login successful",
      user: safeUser
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Login failed"
    });
  }
};

// ===============================
// EXPORT FUNCTIONS
// ===============================
module.exports = {
  registerUser,
  loginUser
};
