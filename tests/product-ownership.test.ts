import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test, { after } from 'node:test';
import express from 'express';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { pool, query } from '../server/db/index.ts';

process.env.JWT_SECRET ??= 'product-ownership-test-secret-at-least-32-characters';
if (process.env.CI && !process.env.DATABASE_URL) throw new Error('DATABASE_URL required in CI');

const dbTest = process.env.DATABASE_URL ? test : test.skip;
const { generateToken, verifyToken } = await import('../server/middleware/auth.ts');
const { default: productsRoutes } = await import('../server/routes/products.routes.ts');

const app = express();
app.use((req, _res, next) => {
  (req as any).log = { error: () => {} };
  next();
});
app.use(express.json());
app.use('/api/products', productsRoutes);

const server = await new Promise<Server>((resolve) => {
  const listener = app.listen(0, '127.0.0.1', () => resolve(listener));
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
  await pool.end();
});

const suffix = randomUUID();
const owner = `PO-OWNER-${suffix}`;
const otherSeller = `PO-OTHER-${suffix}`;
const admin = `PO-ADMIN-${suffix}`;
const categoryId = `PO-CAT-${suffix}`;

const createUser = (id: string, role: 'seller' | 'admin') =>
  query(
    `INSERT INTO users (id, username, password, email, role) VALUES ($1, $1, '!test-account-no-login', $2, $3)`,
    [id, `${id}@example.invalid`, role]
  );

const createSession = async (id: string, role: 'seller' | 'admin') => {
  const token = generateToken({ userId: id, email: `${id}@example.invalid`, username: id, role, entityId: id });
  await query('SELECT shopniro_session_create($1, $2, $3)', [
    verifyToken(token).jti, id, new Date(Date.now() + 60 * 60 * 1000).toISOString(),
  ]);
  return `shopniro_session=${encodeURIComponent(token)}`;
};

const createProduct = async () => {
  const id = `PO-PROD-${randomUUID()}`;
  await query(
    `INSERT INTO products (id, name, image, description, price, stock, product_status, category_id, seller_id)
     VALUES ($1, 'Ownership Product', 'image.png', 'Test', 10, 5, 'active', $2, $3)`,
    [id, categoryId, owner]
  );
  return id;
};

const productStatus = async (id: string): Promise<string | undefined> =>
  (await query<{ product_status: string }>('SELECT product_status FROM products WHERE id = $1', [id])).rows[0]?.product_status;

const send = async (method: 'PATCH' | 'DELETE', path: string, cookie: string, body?: unknown) => {
  const { port } = server.address() as AddressInfo;
  const response = await fetch(`http://127.0.0.1:${port}/api/products/${path}`, {
    method,
    headers: { cookie, connection: 'close', 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  await response.text();
  return response.status;
};

dbTest('product status changes and deletes are limited to the owning seller and admins', { timeout: 30_000 }, async (t) => {
  try {
    await createUser(owner, 'seller');
    await createUser(otherSeller, 'seller');
    await createUser(admin, 'admin');
    await query(`INSERT INTO sellers (id, name, status) VALUES ($1, 'Owner', 'approved'), ($2, 'Other', 'approved')`, [owner, otherSeller]);
    await query('INSERT INTO categories (id, name) VALUES ($1, $1)', [categoryId]);
    const ownerCookie = await createSession(owner, 'seller');
    const otherCookie = await createSession(otherSeller, 'seller');
    const adminCookie = await createSession(admin, 'admin');

    await t.test('status change', async () => {
      const id = await createProduct();
      assert.equal(await send('PATCH', `${id}/status`, otherCookie, { status: 'inactive' }), 403);
      assert.equal(await productStatus(id), 'active');
      assert.equal(await send('PATCH', `${id}/status`, ownerCookie, { status: 'inactive' }), 200);
      assert.equal(await productStatus(id), 'inactive');
      assert.equal(await send('PATCH', `${id}/status`, adminCookie, { status: 'active' }), 200);
      assert.equal(await productStatus(id), 'active');
    });

    await t.test('delete', async () => {
      const ownedId = await createProduct();
      assert.equal(await send('DELETE', ownedId, otherCookie), 403);
      assert.equal(await productStatus(ownedId), 'active');
      assert.equal(await send('DELETE', ownedId, ownerCookie), 200);
      assert.equal(await productStatus(ownedId), undefined);
      assert.equal(await send('DELETE', ownedId, ownerCookie), 404);

      const moderatedId = await createProduct();
      assert.equal(await send('DELETE', moderatedId, adminCookie), 200);
      assert.equal(await productStatus(moderatedId), undefined);
    });
  } finally {
    const ids = [owner, otherSeller, admin];
    await query('DELETE FROM products WHERE seller_id = $1', [owner]);
    await query('DELETE FROM categories WHERE id = $1', [categoryId]);
    await query('DELETE FROM sellers WHERE id = ANY($1)', [ids]);
    await query('DELETE FROM users WHERE id = ANY($1)', [ids]);
  }
});
