const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Role, User } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

const buildUserResponse = (user) => ({
    id: user.id,
    nombre: user.nombre,
    email: user.email,
    role: user.role?.nombre
});

const signToken = (user) => jwt.sign(
    {
        id: user.id,
        email: user.email,
        role: user.role?.nombre
    },
    JWT_SECRET,
    { expiresIn: '1d' }
);

exports.register = async (req, res) => {
    try {
        const { nombre, email, password } = req.body;

        if (!nombre || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Nombre, email y password son requeridos',
                data: null
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'El password debe tener al menos 6 caracteres',
                data: null
            });
        }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'El email ya está registrado',
                data: null
            });
        }

        const customerRole = await Role.findOne({ where: { nombre: 'CUSTOMER' } });
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            nombre,
            email,
            password: hashedPassword,
            roleId: customerRole.id
        });
        const userWithRole = await User.findByPk(user.id, {
            include: [{ model: Role, as: 'role' }]
        });
        const token = signToken(userWithRole);

        res.status(201).json({
            success: true,
            message: 'Usuario registrado correctamente',
            data: {
                token,
                user: buildUserResponse(userWithRole)
            }
        });
    } catch (error) {
        console.error('Error al registrar usuario:', error);
        res.status(500).json({
            success: false,
            message: 'Error al registrar usuario',
            data: null
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y password son requeridos',
                data: null
            });
        }

        const user = await User.findOne({
            where: { email },
            include: [{ model: Role, as: 'role' }]
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                data: null
            });
        }

        const passwordMatches = await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas',
                data: null
            });
        }

        const token = signToken(user);

        res.json({
            success: true,
            message: 'Login correcto',
            data: {
                token,
                user: buildUserResponse(user)
            }
        });
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        res.status(500).json({
            success: false,
            message: 'Error al iniciar sesión',
            data: null
        });
    }
};

exports.me = async (req, res) => {
    res.json({
        success: true,
        message: 'Usuario autenticado',
        data: req.user
    });
};
