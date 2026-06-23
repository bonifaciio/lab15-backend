# Backend Marketplace

API REST con Express, Sequelize, MySQL, JWT, roles, productos y categorías.

## Comandos

```bash
npm install
npm run dev
npm start
```

La API corre por defecto en:

```text
http://localhost:3001
```

## Variables de entorno

Copia `.env.example` a `.env` y completa:

```env
DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=
PORT=3001
JWT_SECRET=
FRONTEND_URL=http://localhost:3000
```

También se aceptan variables de Railway como `MYSQL_PUBLIC_URL`.

## Credenciales de prueba

El servidor crea estos usuarios si no existen:

```text
ADMIN: admin@test.com / 123456
CUSTOMER: customer@test.com / 123456
```

## Endpoints

Auth:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

Productos:

```text
GET    /api/products
GET    /api/products?categoryId=1
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

Categorías:

```text
GET    /api/categories
GET    /api/categories/:id
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id
```

Para endpoints de escritura usa:

```text
Authorization: Bearer TU_TOKEN
```

## Render

1. Crea un Web Service desde el repositorio.
2. Root Directory: `backend-marketplace`.
3. Build Command: `npm install`.
4. Start Command: `npm start`.
5. Configura las variables de entorno del `.env.example`.
6. En `FRONTEND_URL`, coloca la URL de Vercel del frontend.
