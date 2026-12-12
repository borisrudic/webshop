const User = require('../models/User');
const { verifyToken } = require('../utils/jwtHelper');

exports.requireUser = async (req, res, next) => {
    const token = req.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
    let id;
    try {
        id = verifyToken(token).id;
    } catch {
        return res.sendStatus(401);
    }

    try {
        req.user = await User.findByPk(id, { attributes: ['id', 'email', 'isAdmin'] });
        if (!req.user) return res.sendStatus(401);
        next();
    } catch {
        res.sendStatus(500);
    }
};

exports.requireAdmin = (req, res, next) => {
    if (!req.user.isAdmin) return res.sendStatus(403);
    next();
};
