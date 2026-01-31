/**
 * Custom Authentication Middleware
 * Reads x-user-role and x-user-id from request headers
 * Implements role-based access control without JWT
 */

const requireAuth = (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    if (!userRole || !userId) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Please provide x-user-role and x-user-id headers.'
        });
    }

    req.user = {
        id: parseInt(userId),
        role: userRole
    };

    next();
};

const requireAdmin = (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    if (!userRole || !userId) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Please provide x-user-role and x-user-id headers.'
        });
    }

    if (userRole !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin role required.'
        });
    }

    req.user = {
        id: parseInt(userId),
        role: userRole
    };

    next();
};

const requireUser = (req, res, next) => {
    const userRole = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    if (!userRole || !userId) {
        return res.status(401).json({
            success: false,
            message: 'Authentication required. Please provide x-user-role and x-user-id headers.'
        });
    }

    if (userRole !== 'user') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. User role required.'
        });
    }

    req.user = {
        id: parseInt(userId),
        role: userRole
    };

    next();
};

module.exports = {
    requireAuth,
    requireAdmin,
    requireUser
};
