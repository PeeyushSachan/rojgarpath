import { verifyToken } from '../services/authService.js';

export function authenticateAdmin(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      ok: false,
      message: 'Unauthorized: No token provided',
    });
  }

  const payload = verifyToken(token);

  if (!payload) {
    return res.status(401).json({
      ok: false,
      message: 'Unauthorized: Invalid or expired token',
    });
  }

  // Check if user has admin or super-admin role
  if (!['admin', 'super-admin'].includes(payload.role_slug)) {
    return res.status(403).json({
      ok: false,
      message: 'Forbidden: Insufficient permissions',
    });
  }

  req.user = payload;
  next();
}

export function optionalAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (token) {
    const payload = verifyToken(token);
    if (payload) {
      req.user = payload;
    }
  }

  next();
}
