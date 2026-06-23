const bcrypt = require('bcryptjs');
const { Role, User } = require('../models');

const roles = ['CUSTOMER', 'ADMIN'];

const testUsers = [
    {
        nombre: 'Administrador',
        email: 'admin@test.com',
        password: '123456',
        role: 'ADMIN'
    },
    {
        nombre: 'Cliente',
        email: 'customer@test.com',
        password: '123456',
        role: 'CUSTOMER'
    }
];

exports.seedInitialData = async () => {
    const roleMap = {};

    for (const nombre of roles) {
        const [role] = await Role.findOrCreate({
            where: { nombre },
            defaults: { nombre }
        });

        roleMap[nombre] = role;
    }

    for (const userData of testUsers) {
        const role = roleMap[userData.role];
        const existingUser = await User.findOne({ where: { email: userData.email } });

        if (!existingUser) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);

            await User.create({
                nombre: userData.nombre,
                email: userData.email,
                password: hashedPassword,
                roleId: role.id
            });
        }
    }
};
