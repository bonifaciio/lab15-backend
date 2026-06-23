const jwt = require('jsonwebtoken');
const { Role, User } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Token no enviado',
                data: null
            });
        }

        const token = authHeader.replace('Bearer ', '');
        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findByPk(decoded.id, {
            include: [{ model: Role, as: 'role' }]
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Usuario no válido',
                data: null
            });
        }

        req.user = {
            id: user.id,
            nombre: user.nombre,
            email: user.email,
            role: user.role?.nombre
        };

        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token inválido o expirado',
            data: null
        });
    }
};
