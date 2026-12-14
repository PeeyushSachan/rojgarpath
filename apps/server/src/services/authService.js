import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { dbPool } from '../db/pool.js';

export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePasswords(password, hash) {
  return bcrypt.compare(password, hash);
}

export function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role_slug: user.role_slug,
      tenant_id: user.tenant_id,
    },
    config.jwtSecret,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (error) {
    return null;
  }
}

export async function getUserByEmail(email, tenantId = 1) {
  const [rows] = await dbPool.query(
    `SELECT u.*, r.slug as role_slug FROM users u 
     LEFT JOIN roles r ON u.role_id = r.id 
     WHERE u.email = ? AND u.tenant_id = ? AND u.status = 'active' LIMIT 1`,
    [email, tenantId]
  );
  return rows.length > 0 ? rows[0] : null;
}

export async function loginUser(email, password, tenantId = 1) {
  const user = await getUserByEmail(email, tenantId);
  
  if (!user) {
    return { success: false, message: 'Invalid credentials' };
  }

  const passwordMatch = await comparePasswords(password, user.password_hash);
  
  if (!passwordMatch) {
    return { success: false, message: 'Invalid credentials' };
  }

  const token = generateToken(user);
  
  // Return user data without password
  const { password_hash, ...userWithoutPassword } = user;
  
  return {
    success: true,
    token,
    user: userWithoutPassword,
  };
}
