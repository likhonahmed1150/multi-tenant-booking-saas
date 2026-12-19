const jwt = require('jsonwebtoken');

// তোমার বর্তমান ফোল্ডার কাঠামো অনুযায়ী পাথ মিলিয়ে নিও
const {tokenset} = require('../src/helper/tokenSet.helper');
const {authRole} = require('../src/middlewares/role.middleware');
const { jwtKey } = require('../src/config/env');

describe('Fix Day - tokenSet decode', () => {
  it('signs userid and role and verifies cleanly', () => {
    const user = { id: 42, role: 'customer' };
    const token = tokenset(user);
    const decoded = jwt.verify(token, jwtKey);

    expect(decoded.userid).toBe(42);
    expect(decoded.role).toBe('customer');
    expect(decoded.exp).toBeDefined();
  });
});

describe('Fix Day - authRole middleware', () => {
  it('1) returns 401 when req.user is missing', () => {
    const guard = authRole(['owner']);

    expect(() => guard({}, {}, () => {})).toThrow();
    try {
      guard({}, {}, () => {});
    } catch (err) {
      expect(err.statusCode).toBe(401);
    }
  });

  it('2) returns 403 when user role is not allowed', () => {
    const guard = authRole(['owner']);

    try {
      guard({ user: { id: 1, role: 'customer' } }, {}, () => {});
      throw new Error('Expected 403');
    } catch (err) {
      expect(err.statusCode).toBe(403);
    }
  });

  it('3) calls next() when user role is allowed', () => {
    const guard = authRole(['owner', 'staff']);
    let called = false;

    guard({ user: { id: 1, role: 'owner' } }, {}, () => {
      called = true;
    });

    expect(called).toBe(true);
  });
});