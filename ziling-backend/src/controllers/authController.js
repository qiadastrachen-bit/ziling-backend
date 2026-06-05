'use strict';

const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const { User, Pet } = require('../models');
const { ok, fail } = require('../utils/helpers');

/**
 * POST /api/auth/register
 * body: { username, email, password }
 */
async function register(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return fail(res, '用户名、邮箱和密码不能为空');
  }
  if (password.length < 6) {
    return fail(res, '密码至少 6 位');
  }

  // 检查重复
  const exists = await User.findOne({ where: { email } });
  if (exists) return fail(res, '该邮箱已注册');

  const usernameExists = await User.findOne({ where: { username } });
  if (usernameExists) return fail(res, '用户名已被占用');

  // 创建用户
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });

  // 自动为新用户创建宠物
  await Pet.create({ userId: user.id, name: `${username}的宠物` });

  const token = signToken(user);
  return ok(res, { token, user: safeUser(user) }, '注册成功', 201);
}

/**
 * POST /api/auth/login
 * body: { email, password }
 */
async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return fail(res, '邮箱和密码不能为空');

  const user = await User.findOne({ where: { email } });
  if (!user) return fail(res, '邮箱或密码错误', 401);

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return fail(res, '邮箱或密码错误', 401);

  const token = signToken(user);
  return ok(res, { token, user: safeUser(user) }, '登录成功');
}

/**
 * GET /api/auth/me  (需要鉴权)
 */
async function me(req, res) {
  return ok(res, safeUser(req.user));
}

// ─── 工具 ─────────────────────────────────────────────────
function signToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function safeUser(user) {
  const { id, username, email, totalPoints, teamId, createdAt } = user;
  return { id, username, email, totalPoints, teamId, createdAt };
}

module.exports = { register, login, me };
