const { sequelize } = require('./src/db/connection');
const { User, Pet, Task, PointLog } = require('./src/models');

async function seed() {
  await sequelize.authenticate();
  console.log('DB connected');

  // 查找或创建演示用户
  let user = await User.findOne({ where: { email: 'demo@digital-life.com' } });
  if (user) {
    console.log('Demo user exists, skipping seed');
    await sequelize.close();
    return;
  }

  const bcrypt = require('bcryptjs');
  const passwordHash = await bcrypt.hash('demo123', 10);

  user = await User.create({
    username: '演示用户',
    email: 'demo@digital-life.com',
    passwordHash,
    totalPoints: 120,
  });
  console.log('Created demo user:', user.id);

  // 创建宠物（Lv5，进入幼体阶段）
  await Pet.create({
    userId: user.id,
    name: '小守护',
    level: 5,
    exp: 180,
    stage: 'child',
    mood: 'happy',
    colorTone: 'normal',
    personality: '温柔,忠诚,好奇',
  });
  console.log('Created demo pet (Lv5 child)');

  // 创建几个任务
  const task1 = await Task.create({
    userId: user.id,
    title: '每天跑步30分钟',
    description: '有氧运动，保持健康',
    category: 'exercise',
    pointsReward: 20,
    repeatType: 'daily',
    status: 'active',
    streakDays: 5,
    checkedToday: true,
    lastCheckedAt: new Date(),
  });

  const task2 = await Task.create({
    userId: user.id,
    title: '背英语单词30个',
    description: '用 Anki 复习',
    category: 'study',
    pointsReward: 15,
    repeatType: 'daily',
    status: 'active',
    streakDays: 3,
    checkedToday: false,
    lastCheckedAt: new Date(Date.now() - 86400000),
  });

  const task3 = await Task.create({
    userId: user.id,
    title: '写代码学习笔记',
    description: '整理今天学到的技术',
    category: 'work',
    pointsReward: 25,
    repeatType: 'weekly',
    status: 'active',
    streakDays: 1,
    checkedToday: false,
    lastCheckedAt: null,
  });
  console.log('Created 3 demo tasks');

  // 创建积分流水
  const logs = [
    { delta: 20, balanceAfter: 20, source: 'task_check', note: '完成任务「每天跑步30分钟」', taskId: task1.id },
    { delta: 20, balanceAfter: 40, source: 'task_check', note: '完成任务「每天跑步30分钟」', taskId: task1.id },
    { delta: 20, balanceAfter: 60, source: 'task_check', note: '完成任务「每天跑步30分钟」', taskId: task1.id },
    { delta: 15, balanceAfter: 75, source: 'task_check', note: '完成任务「背英语单词30个」', taskId: task2.id },
    { delta: 15, balanceAfter: 90, source: 'task_check', note: '完成任务「背英语单词30个」', taskId: task2.id },
    { delta: 25, balanceAfter: 115, source: 'task_check', note: '完成任务「写代码学习笔记」', taskId: task3.id },
    { delta: 5,  balanceAfter: 120, source: 'task_check', note: '完成任务「每天跑步30分钟」', taskId: task1.id },
  ];

  for (const log of logs) {
    await PointLog.create({ userId: user.id, ...log });
  }
  console.log('Created point logs');

  console.log('\n✅ Demo data seeded successfully!');
  console.log('📧 Email: demo@digital-life.com');
  console.log('🔑 Password: demo123');
  console.log('💰 Points: 120');
  console.log('🐾 Pet: 小守护 Lv5 child');
  console.log('📋 Tasks: 3 tasks with history');

  await sequelize.close();
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
