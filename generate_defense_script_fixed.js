const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        AlignmentType, WidthType, BorderStyle, ShadingType, HeadingLevel,
        VerticalAlign } = require('docx');

// 创建文档内容
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "微软雅黑", size: 24 } // 12pt default
      }
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 32, bold: true, font: "微软雅黑", color: "2E75B6" },
        paragraph: { spacing: { before: 240, after: 240 } }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "微软雅黑", color: "000000" },
        paragraph: { spacing: { before: 180, after: 120 } }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 }, // US Letter
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // 标题
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        children: [new TextRun("「数字生命」中期答辩逐字稿")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }), // 空行
      
      // 基本信息
      new Paragraph({
        children: [new TextRun({
          text: "适用场景：人机工程课程 · 中期答辩",
          size: 22
        })]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "演讲人：陈锦彤（后端负责人）",
          size: 22
        })]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "预计时长：5-7 分钟",
          size: 22
        })]
      }),
      
      new Paragraph({ children: [new TextRun("")] }), // 空行
      
      // 第1页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第1页：封面")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("各位老师、同学，大家好！")]
      }),
      new Paragraph({
        children: [new TextRun("我们是来自北京邮电大学数字媒体与设计艺术学院、智能交互设计专业2024211602班的团队。")]
      }),
      new Paragraph({
        children: [new TextRun("今天向大家汇报我们的人机工程课程作业——「数字生命」的中期进展。")]
      }),
      new Paragraph({
        children: [new TextRun("我们的项目是一个以\"数字生命\"宠物为核心的智能日程管理与公益激励平台。")]
      }),
      new Paragraph({
        children: [new TextRun("我是后端负责人陈锦彤，今天由我来向大家汇报项目的技术实现情况。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第2页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第2页：选题定位与核心创新点")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("首先介绍我们的产品定位和核心创新点。")]
      }),
      new Paragraph({
        children: [new TextRun("产品定义：「数字生命」是一个将日程管理与公益激励相结合的平台，核心载体是我们原创的数字宠物——"字灵"。")]
      }),
      new Paragraph({
        children: [new TextRun("产品形态包括两部分：")]
      }),
      new Paragraph({
        children: [new TextRun("• 软件端：移动端App，与手机日历深度对接")]
      }),
      new Paragraph({
        children: [new TextRun("• 硬件端：随身挂件或桌面小机器人，类似拓麻歌子或百词斩硬件，用于轻量化提醒与情感交互")]
      }),
      new Paragraph({
        children: [new TextRun("我们的三个核心创新点：")]
      }),
      new Paragraph({
        children: [new TextRun("第一，情感化交互 + 长期记忆LLM。我们将抽象的日程管理转化为与"电子宠物"的情感连接。AI宠物具备长期记忆能力，能够识别用户的拖延模式，并进行个性化、有温度的互动。")]
      }),
      new Paragraph({
        children: [new TextRun("第二，团体协作 + 公益触发。我们支持小班或团队绑定，当集体完成目标时，即可触发真实公益捐赠，比如种树、保护动物，将个人自律升华为社会贡献。")]
      }),
      new Paragraph({
        children: [new TextRun("第三，轻量化公益对接。用户无需复杂操作，日常行为即可自动转化为公益能量，并与真实公益组织API对接，实现透明、可追踪的捐赠记录。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第3页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第3页：项目核心目标")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("基于以上创新点，我们确立了三个层次的项目核心目标。")]
      }),
      new Paragraph({
        children: [new TextRun("Step 1：解决用户痛点。针对当代年轻人"自律难坚持"和"公益参与门槛高"这两大核心问题，提供创新性解决方案。")]
      }),
      new Paragraph({
        children: [new TextRun("Step 2：打造产品闭环。构建"任务完成 → 宠物成长 → 公益贡献"的完整价值闭环，将个人成长与社会价值深度绑定。")]
      }),
      new Paragraph({
        children: [new TextRun("Step 3：实现社会价值。通过科技手段，让用户的每一次自律行为都能产生可追踪、可证实的公益影响力。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第4页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第4页：宠物——核心概念（字灵）")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("接下来介绍我们的核心创新——"字灵"。")]
      }),
      new Paragraph({
        children: [new TextRun("从用户视角看：字灵是由汉字粒子在隐形格子上运动、组成各种形态的活字宠物，能够承载日程相关的轻语义反馈。")]
      }),
      new Paragraph({
        children: [new TextRun("从技术视角看：字灵是一个纯前端模块，由 scriptLines 驱动"文稿态"与"字灵态"的切换，具备物理、形态和渲染三大能力。")]
      }),
      new Paragraph({
        children: [new TextRun("核心形态方面：我们已经初步探索了折纸形态、抽象形态等多种概念，确保宠物形态的多样性与可扩展性。")]
      }),
      new Paragraph({
        children: [new TextRun("（可现场演示：https://reaor.github.io/virtualpet/）")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第5页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第5页：宠物——技术架构")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("字灵的技术架构设计充分考虑了灵活的集成方式，便于快速落地。")]
      }),
      new Paragraph({
        children: [new TextRun("集成方式支持三种：")]
      }),
      new Paragraph({
        children: [new TextRun("1. 远程URL加载")]
      }),
      new Paragraph({
        children: [new TextRun("2. 本地包内HTML嵌入")]
      }),
      new Paragraph({
        children: [new TextRun("3. 通过JSBridge实现的双工通信")]
      }),
      new Paragraph({
        children: [new TextRun("消息契约方面：我们定义了壳层与H5页面间的标准消息格式，例如 ziling:setScript 用于替换文稿，ziling:ready 表示页面就绪。")]
      }),
      new Paragraph({
        children: [new TextRun("URL与深链：页面已支持通过Query参数（如 ?form=...）进行形态切换和参数配置，便于分享和A/B测试。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第6-8页（UI部分，简要带过）
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第6-8页：UI设计（简要带过）")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("在UI设计方面，我们秉持"温暖、简洁、富有情感"的表达理念。")]
      }),
      new Paragraph({
        children: [new TextRun("设计原则：遵循简洁直观、情感化、即时反馈三大原则，降低用户认知负担。")]
      }),
      new Paragraph({
        children: [new TextRun("色彩搭配：采用温暖的色彩体系，营造积极、愉悦的使用氛围，与冰冷的效率工具形成鲜明区分。")]
      }),
      new Paragraph({
        children: [new TextRun("视觉元素：用汉字作为核心的视觉元素，配合生动的动画效果，增强产品的亲和力与趣味性。")]
      }),
      new Paragraph({
        children: [new TextRun("交互逻辑：底部导航设计了五个核心入口——"家"、"灵"、"务"、"友"、"善"，覆盖从宠物互动到任务管理、从社交到公益的全流程。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第9页（后端重点！）
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第9页：后端——系统架构图 【重点讲解！】")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("接下来重点汇报我们后端系统的技术架构。我是陈锦彤，负责整个后端系统的设计与实现。")]
      }),
      new Paragraph({
        children: [new TextRun("我们的后端采用 Express.js + SQLite + Sequelize ORM 的技术栈，整体架构分为五层：")]
      }),
      new Paragraph({
        children: [new TextRun("最上层是客户端，通过 JWT Token 进行身份认证。")]
      }),
      new Paragraph({
        children: [new TextRun("第二层是 Express.js API 层，包含六大核心模块：认证、任务、积分、宠物、团队、AI对话。")]
      }),
      new Paragraph({
        children: [new TextRun("第三层是业务逻辑层，每个模块都有对应的 Controller 实现核心业务逻辑。")]
      }),
      new Paragraph({
        children: [new TextRun("第四层是数据访问层，使用 Sequelize ORM 进行数据库操作，支持自动同步模型变更。")]
      }),
      new Paragraph({
        children: [new TextRun("最底层是 SQLite 数据库，轻量易部署，适合演示和快速迭代。")]
      }),
      new Paragraph({
        children: [new TextRun("技术亮点：")]
      }),
      new Paragraph({
        children: [new TextRun("• RAG记忆检索：为AI对话提供长期记忆能力")]
      }),
      new Paragraph({
        children: [new TextRun("• SSE流式传输：AI回复逐字展示，体验更自然")]
      }),
      new Paragraph({
        children: [new TextRun("• 自动联动机制：打卡后自动完成积分发放、连击计算、宠物经验更新")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第10页（后端重点！）
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第10页：后端——核心清单 【重点讲解！】")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("我们后端系统共实现了 6 大模块、25 个接口，覆盖完整的业务需求。")]
      }),
      new Paragraph({
        children: [new TextRun("认证模块（3个接口）：注册、登录、获取当前用户信息，采用 JWT Token 认证机制。")]
      }),
      new Paragraph({
        children: [new TextRun("任务模块（6个接口）：任务的CRUD，以及最核心的"打卡"接口。打卡接口会自动完成积分发放、连击天数计算、宠物经验更新，实现多维度的正向反馈闭环。")]
      }),
      new Paragraph({
        children: [new TextRun("积分模块（3个接口）：余额查询、流水记录、个人积分排行榜。")]
      }),
      new Paragraph({
        children: [new TextRun("宠物模块（4个接口）：查看/重命名宠物、更新宠物情绪、查看指定用户的宠物。")]
      }),
      new Paragraph({
        children: [new TextRun("团队模块（6个接口）：创建队伍、用邀请码加入、退出队伍、查看队伍详情、队伍排行榜，采用邀请码机制方便团队管理。")]
      }),
      new Paragraph({
        children: [new TextRun("AI对话模块（3个接口）：智能对话（SSE流式）、存入宠物记忆、查看宠物记忆列表，基于通义千问API，采用RAG技术实现长期记忆。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第11页（后端重点！）
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第11页：后端——核心截图 【重点讲解！】")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("这里展示我们的数据库设计和后端接口运行情况。")]
      }),
      new Paragraph({
        children: [new TextRun("左侧是数据库展示：我们设计了6张核心数据表——用户表、任务表、积分流水表、宠物表、队伍表、记忆表，表间通过外键关联，保证数据一致性。")]
      }),
      new Paragraph({
        children: [new TextRun("右侧是后端接口展示：这是我们在 Apifox 中测试接口的画面，可以看到：")]
      }),
      new Paragraph({
        children: [new TextRun("• 登录接口成功返回 JWT Token")]
      }),
      new Paragraph({
        children: [new TextRun("• 打卡接口成功触发联动机制，返回积分、连击天数、宠物经验等完整数据")]
      }),
      new Paragraph({
        children: [new TextRun("• AI对话接口采用SSE流式传输，逐字返回宠物回复")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第12页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第12页：硬件——进度与成果")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("在硬件方面，我们已经完成了材料准备和初步组装，具体演示请观看现场展示。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      
      // 第13页
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("第13页：总结与后续计划")]
      }),
      new Paragraph({
        children: [new TextRun({
          text: "【话术】",
          bold: true
        })]
      }),
      new Paragraph({
        children: [new TextRun("最后，总结一下我们目前的中期进展和后续计划。")]
      }),
      new Paragraph({
        children: [new TextRun("当前存在问题：任务模块间过于分明，不同模块的负责人之间缺乏沟通，导致不同模块的进度无法对接，难以形成一个整体。")]
      }),
      new Paragraph({
        children: [new TextRun("后续计划：")]
      }),
      new Paragraph({
        children: [new TextRun("• 5月16日：接入真实AI + 前端宠物整合完成")]
      }),
      new Paragraph({
        children: [new TextRun("• 5月23日：RAG长期记忆 + 团队PK功能")]
      }),
      new Paragraph({
        children: [new TextRun("• 5月16日前：前后端联调完成")]
      }),
      new Paragraph({
        children: [new TextRun("• 6月7日：硬件联动演示版本")]
      }),
      new Paragraph({
        children: [new TextRun("• 6月12日：期末答辩完整版")]
      }),
      new Paragraph({
        children: [new TextRun("我们的愿景：通过「数字生命」，让每一次自律都有温度，让每一份坚持都有回响。")]
      }),
      new Paragraph({
        children: [new TextRun("以上是我们的中期答辩汇报，感谢各位老师、同学的聆听！欢迎提问！")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      new Paragraph({ children: [new TextRun("")] }),
      
      // 答辩Q&A预测
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("答辩Q&A预测")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Q1：你们的AI对话功能是怎么实现的？")]
      }),
      new Paragraph({
        children: [new TextRun("A：我们基于通义千问API，采用SSE（Server-Sent Events）流式传输技术，让宠物的回复像真人聊天一样逐字出现，体验更自然。同时，我们实现了RAG（检索增强生成）记忆服务，让宠物能够记住用户的历史行为和偏好，进行个性化互动。")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Q2：打卡联动机制具体是怎么工作的？")]
      }),
      new Paragraph({
        children: [new TextRun("A：当用户完成打卡时，系统会自动完成四件事：①发放积分（基础分+连击加成）；②更新连击天数；③给宠物增加经验值；④判断宠物是否升级。整个过程在一个接口中完成，保证了数据的一致性。")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Q3：你们是如何保证公益捐赠的透明度的？")]
      }),
      new Paragraph({
        children: [new TextRun("A：我们计划对接真实公益组织的API（如蚂蚁森林、腾讯公益），用户的每一次公益能量累积都可以追踪到具体的捐赠项目和执行进度，确保透明可查证。")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Q4：你们的项目和现有的习惯养成App有什么不同？")]
      }),
      new Paragraph({
        children: [new TextRun("A：现有产品大多停留在"工具"层面，缺乏情感连接。我们的核心创新是将日程管理转化为与"字灵"宠物的情感连接，让自律变得有温度。同时，我们将个人自律与公益贡献绑定，让用户的每一次坚持都能产生社会价值。")]
      }),
      
      new Paragraph({ children: [new TextRun("")] }),
      new Paragraph({ children: [new TextRun("")] }),
      
      // 时间分配建议
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("时间分配建议")]
      }),
      
      // 创建时间分配表格
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3120, 3120, 3120],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                shading: { fill: "2E75B6", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "页码", bold: true, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                shading: { fill: "2E75B6", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "内容", bold: true, color: "FFFFFF" })]
                })]
              }),
              new TableCell({
                shading: { fill: "2E75B6", type: ShadingType.CLEAR },
                children: [new Paragraph({
                  alignment: AlignmentType.CENTER,
                  children: [new TextRun({ text: "建议时长", bold: true, color: "FFFFFF" })]
                })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("1")] }),
              new TableCell({ children: [new Paragraph("封面+团队介绍")] }),
              new TableCell({ children: [new Paragraph("30秒")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("2")] }),
              new TableCell({ children: [new Paragraph("选题定位与创新点")] }),
              new TableCell({ children: [new Paragraph("1分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("3")] }),
              new TableCell({ children: [new Paragraph("项目核心目标")] }),
              new TableCell({ children: [new Paragraph("30秒")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("4-5")] }),
              new TableCell({ children: [new Paragraph("宠物概念与技术架构")] }),
              new TableCell({ children: [new Paragraph("1分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("6-8")] }),
              new TableCell({ children: [new Paragraph("UI设计")] }),
              new TableCell({ children: [new Paragraph("1分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("9-11")] }),
              new TableCell({ children: [new Paragraph("后端系统（重点）")] }),
              new TableCell({ children: [new Paragraph("2分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("12-13")] }),
              new TableCell({ children: [new Paragraph("硬件+总结")] }),
              new TableCell({ children: [new Paragraph("1分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph("Q&A")] }),
              new TableCell({ children: [new Paragraph("问答环节")] }),
              new TableCell({ children: [new Paragraph("1-2分钟")] })]
            ]
          }),
          new TableRow({
            children: [
              new TableCell({ children: [new Paragraph({ text: "总计", bold: true })] }),
              new TableCell({ children: [new Paragraph("")] }),
              new TableCell({ children: [new Paragraph({ text: "5-7分钟", bold: true })] })]
            ]
          })
        ]
      })
    ]
  }]
});

// 保存文档
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("G:/陈锦彤2026上/智能开源硬件/后端/答辩逐字稿.docx", buffer);
  console.log("✅ Word文档已生成：答辩逐字稿.docx");
});
