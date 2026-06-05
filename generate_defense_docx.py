#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
生成「数字生命」中期答辩逐字稿 Word 文档
"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

# 创建文档
doc = Document()

# 设置默认字体
style = doc.styles['Normal']
style.font.name = '微软雅黑'
style.font.size = Pt(12)

# 标题
title = doc.add_heading('「数字生命」中期答辩逐字稿', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_paragraph()

# 基本信息
p = doc.add_paragraph()
p.add_run('适用场景：人机工程课程 · 中期答辩').bold = True
doc.add_paragraph('演讲人：陈锦彤（后端负责人）')
doc.add_paragraph('预计时长：5-7 分钟')

doc.add_paragraph()
doc.add_paragraph()

# ============== 第1页 ==============
doc.add_heading('第1页：封面', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('各位老师、同学，大家好！')
doc.add_paragraph('我们是来自北京邮电大学数字媒体与设计艺术学院、智能交互设计专业2024211602班的团队。')
doc.add_paragraph('今天向大家汇报我们的人机工程课程作业——「数字生命」的中期进展。')
doc.add_paragraph('我们的项目是一个以"数字生命"宠物为核心的智能日程管理与公益激励平台。')
doc.add_paragraph('我是后端负责人陈锦彤，今天由我来向大家汇报项目的技术实现情况。')

doc.add_paragraph()

# ============== 第2页 ==============
doc.add_heading('第2页：选题定位与核心创新点', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('首先介绍我们的产品定位和核心创新点。')
doc.add_paragraph('产品定义：「数字生命」是一个将日程管理与公益激励相结合的平台，核心载体是我们原创的数字宠物——"字灵"。')
doc.add_paragraph('产品形态包括两部分：')
doc.add_paragraph('  软件端：移动端App，与手机日历深度对接')
doc.add_paragraph('  硬件端：随身挂件或桌面小机器人，类似拓麻歌子或百词斩硬件')
doc.add_paragraph('我们的三个核心创新点：')
doc.add_paragraph('  第一，情感化交互 + 长期记忆LLM。我们将抽象的日程管理转化为与"电子宠物"的情感连接。')
doc.add_paragraph('  第二，团体协作 + 公益触发。我们支持小班或团队绑定，当集体完成目标时，即可触发真实公益捐赠。')
doc.add_paragraph('  第三，轻量化公益对接。用户无需复杂操作，日常行为即可自动转化为公益能量。')

doc.add_paragraph()

# ============== 第3页 ==============
doc.add_heading('第3页：项目核心目标', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('基于以上创新点，我们确立了三个层次的项目核心目标。')
doc.add_paragraph('Step 1：解决用户痛点——针对当代年轻人"自律难坚持"和"公益参与门槛高"这两大核心问题。')
doc.add_paragraph('Step 2：打造产品闭环——构建"任务完成 → 宠物成长 → 公益贡献"的完整价值闭环。')
doc.add_paragraph('Step 3：实现社会价值——通过科技手段，让用户的每一次自律行为都能产生可追踪、可证实的公益影响力。')

doc.add_paragraph()

# ============== 第4-5页（简要） ==============
doc.add_heading('第4-5页：宠物核心概念与技术架构（简要带过）', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('接下来介绍我们的核心创新——"字灵"。')
doc.add_paragraph('从用户视角看：字灵是由汉字粒子在隐形格子上运动、组成各种形态的活字宠物。')
doc.add_paragraph('从技术视角看：字灵是一个纯前端模块，由 scriptLines 驱动"文稿态"与"字灵态"的切换。')
doc.add_paragraph('技术架构支持三种集成方式：远程URL加载、本地包内HTML嵌入、通过JSBridge实现的双工通信。')

doc.add_paragraph()

# ============== 第6-8页（简要） ==============
doc.add_heading('第6-8页：UI设计（简要带过）', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('在UI设计方面，我们秉持"温暖、简洁、富有情感"的表达理念。')
doc.add_paragraph('设计原则：遵循简洁直观、情感化、即时反馈三大原则，降低用户认知负担。')
doc.add_paragraph('交互逻辑：底部导航设计了五个核心入口——"家"、"灵"、"务"、"友"、"善"，覆盖从宠物互动到任务管理、从社交到公益的全流程。')

doc.add_paragraph()

# ============== 第9页（重点！） ==============
doc.add_heading('第9页：后端系统架构图 【重点讲解！】', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('接下来重点汇报我们后端系统的技术架构。我是陈锦彤，负责整个后端系统的设计与实现。')
doc.add_paragraph('我们的后端采用 Express.js + SQLite + Sequelize ORM 的技术栈，整体架构分为五层：')
doc.add_paragraph('  最上层是客户端，通过 JWT Token 进行身份认证。')
doc.add_paragraph('  第二层是 Express.js API 层，包含六大核心模块：认证、任务、积分、宠物、团队、AI对话。')
doc.add_paragraph('  第三层是业务逻辑层，每个模块都有对应的 Controller 实现核心业务逻辑。')
doc.add_paragraph('  第四层是数据访问层，使用 Sequelize ORM 进行数据库操作，支持自动同步模型变更。')
doc.add_paragraph('  最底层是 SQLite 数据库，轻量易部署，适合演示和快速迭代。')
doc.add_paragraph('技术亮点：')
doc.add_paragraph('  • RAG记忆检索：为AI对话提供长期记忆能力')
doc.add_paragraph('  • SSE流式传输：AI回复逐字展示，体验更自然')
doc.add_paragraph('  • 自动联动机制：打卡后自动完成积分发放、连击计算、宠物经验更新')

doc.add_paragraph()

# ============== 第10页（重点！） ==============
doc.add_heading('第10页：后端核心清单 【重点讲解！】', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('我们后端系统共实现了 6 大模块、25 个接口，覆盖完整的业务需求。')
doc.add_paragraph('认证模块（3个接口）：注册、登录、获取当前用户信息，采用 JWT Token 认证机制。')
doc.add_paragraph('任务模块（6个接口）：任务的CRUD，以及最核心的"打卡"接口。打卡接口会自动完成积分发放、连击天数计算、宠物经验更新，实现多维度的正向反馈闭环。')
doc.add_paragraph('积分模块（3个接口）：余额查询、流水记录、个人积分排行榜。')
doc.add_paragraph('宠物模块（4个接口）：查看/重命名宠物、更新宠物情绪、查看指定用户的宠物。')
doc.add_paragraph('团队模块（6个接口）：创建队伍、用邀请码加入、退出队伍、查看队伍详情、队伍排行榜，采用邀请码机制方便团队管理。')
doc.add_paragraph('AI对话模块（3个接口）：智能对话（SSE流式）、存入宠物记忆、查看宠物记忆列表，基于通义千问API，采用RAG技术实现长期记忆。')

doc.add_paragraph()

# ============== 第11页（重点！） ==============
doc.add_heading('第11页：后端核心截图 【重点讲解！】', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('这里展示我们的数据库设计和后端接口运行情况。')
doc.add_paragraph('左侧是数据库展示：我们设计了6张核心数据表——用户表、任务表、积分流水表、宠物表、队伍表、记忆表，表间通过外键关联，保证数据一致性。')
doc.add_paragraph('右侧是后端接口展示：这是我们在 Apifox 中测试接口的画面，可以看到：')
doc.add_paragraph('  • 登录接口成功返回 JWT Token')
doc.add_paragraph('  • 打卡接口成功触发联动机制，返回积分、连击天数、宠物经验等完整数据')
doc.add_paragraph('  • AI对话接口采用SSE流式传输，逐字返回宠物回复')

doc.add_paragraph()

# ============== 第12页 ==============
doc.add_heading('第12页：硬件——进度与成果', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('在硬件方面，我们已经完成了材料准备和初步组装，具体演示请观看现场展示。')

doc.add_paragraph()

# ============== 第13页 ==============
doc.add_heading('第13页：总结与后续计划', 1)

p = doc.add_paragraph()
p.add_run('【话术】').bold = True

doc.add_paragraph('最后，总结一下我们目前的中期进展和后续计划。')
doc.add_paragraph('当前存在问题：任务模块间过于分明，不同模块的负责人之间缺乏沟通，导致不同模块的进度无法对接，难以形成一个整体。')
doc.add_paragraph('后续计划：')
doc.add_paragraph('  • 5月16日：接入真实AI + 前端宠物整合完成')
doc.add_paragraph('  • 5月23日：RAG长期记忆 + 团队PK功能')
doc.add_paragraph('  • 5月16日前：前后端联调完成')
doc.add_paragraph('  • 6月7日：硬件联动演示版本')
doc.add_paragraph('  • 6月12日：期末答辩完整版')
doc.add_paragraph('我们的愿景：通过「数字生命」，让每一次自律都有温度，让每一份坚持都有回响。')
doc.add_paragraph('以上是我们的中期答辩汇报，感谢各位老师、同学的聆听！欢迎提问！')

doc.add_paragraph()
doc.add_paragraph()

# ============== 答辩Q&A预测 ==============
doc.add_heading('答辩Q&A预测', 1)

# Q1
doc.add_heading('Q1：你们的AI对话功能是怎么实现的？', 2)
doc.add_paragraph('A：我们基于通义千问API，采用SSE（Server-Sent Events）流式传输技术，让宠物的回复像真人聊天一样逐字出现，体验更自然。同时，我们实现了RAG（检索增强生成）记忆服务，让宠物能够记住用户的历史行为和偏好，进行个性化互动。')

# Q2
doc.add_heading('Q2：打卡联动机制具体是怎么工作的？', 2)
doc.add_paragraph('A：当用户完成打卡时，系统会自动完成四件事：①发放积分（基础分+连击加成）；②更新连击天数；③给宠物增加经验值；④判断宠物是否升级。整个过程在一个接口中完成，保证了数据的一致性。')

# Q3
doc.add_heading('Q3：你们是如何保证公益捐赠的透明度的？', 2)
doc.add_paragraph('A：我们计划对接真实公益组织的API（如蚂蚁森林、腾讯公益），用户的每一次公益能量累积都可以追踪到具体的捐赠项目和执行进度，确保透明可查证。')

# Q4
doc.add_heading('Q4：你们的项目和现有的习惯养成App有什么不同？', 2)
doc.add_paragraph('A：现有产品大多停留在"工具"层面，缺乏情感连接。我们的核心创新是将日程管理转化为与"字灵"宠物的情感连接，让自律变得有温度。同时，我们将个人自律与公益贡献绑定，让用户的每一次坚持都能产生社会价值。')

doc.add_paragraph()
doc.add_paragraph()

# ============== 时间分配建议 ==============
doc.add_heading('时间分配建议', 1)

table = doc.add_table(rows=10, cols=3)
table.style = 'Light Grid Accent 1'

# 表头
hdr_cells = table.rows[0].cells
hdr_cells[0].text = '页码'
hdr_cells[1].text = '内容'
hdr_cells[2].text = '建议时长'

# 数据行
data = [
    ('1', '封面+团队介绍', '30秒'),
    ('2', '选题定位与创新点', '1分钟'),
    ('3', '项目核心目标', '30秒'),
    ('4-8', '宠物+UI设计（简要）', '1分钟'),
    ('9-11', '后端系统（重点）', '2分钟'),
    ('12-13', '硬件+总结', '1分钟'),
    ('Q&A', '问答环节', '1-2分钟'),
]

for i, (page, content, time) in enumerate(data, 1):
    cells = table.rows[i].cells
    cells[0].text = page
    cells[1].text = content
    cells[2].text = time

# 总计行
total_cells = table.rows[9].cells
total_cells[0].text = '总计'
total_cells[1].text = ''
total_cells[2].text = '5-7分钟'

# 保存文档
output_path = r'G:\陈锦彤2026上\智能开源硬件\后端\答辩逐字稿.docx'
doc.save(output_path)
print(f'✅ Word文档已生成：{output_path}')
