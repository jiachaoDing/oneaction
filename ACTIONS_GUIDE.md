# Action 内容管理指南

本文档旨在介绍 `One Action` 项目中现有的图标库、Action 数据结构，以及如何添加新的行动条目。

## 1. 数据文件位置

所有的 Action 数据存储在以下 JSON 文件中：
`src/content/actions.json`

## 2. 数据结构说明

每个 Action 条目包含三个必填字段：

```json
{
  "id": "21",
  "text": "动作描述文本",
  "icon": "IconName"
}
```

- **id**: 唯一标识符（字符串类型的数字，需递增，不可重复）。
- **text**: 具体的行动指令，简短有力。
- **icon**: 图标名称，必须是“已支持图标列表”中的一个。

## 3. 已支持的图标列表

目前系统 (`src/ui/ActionIcon.tsx`) 支持以下图标。在添加新 Action 时，请直接引用对应的名称：

| 图标名称 (icon) | 对应意象/用途示例 |
| :--- | :--- |
| `LayoutTemplate` | 整理桌面、布局 |
| `GlassWater` | 喝水、健康 |
| `Activity` | 运动、俯卧撑 |
| `PenLine` | 写作、记录 |
| `BookOpen` | 阅读 |
| `Circle` | 冥想、专注 |
| `Send` | 发送消息、联系 |
| `Move` | 伸展、移动 |
| `Monitor` | 电脑、屏幕管理 |
| `MailX` | 删除邮件 |
| `Sprout` | 植物、成长 |
| `Layers` | 叠被子、整理层次 |
| `Trash2` | 倒垃圾 |
| `Disc` | 洗碗、清洁圆形物品 |
| `Package` | 收纳物品 |
| `Calendar` | 日历、规划 |
| `MailMinus` | 取消订阅 |
| `Smartphone` | 清洁手机、数字排毒 |
| `Music` | 听音乐 |
| `Wind` | 深呼吸 |

## 4. 如何添加新的 Action

### 步骤一：选择或确定图标
从上方的列表中选择一个最符合你动作意图的图标名称。

### 步骤二：编辑 JSON 文件
打开 `src/content/actions.json`，在数组末尾添加新的对象。确保 `id` 是当前最大值 + 1。

**示例：**
```json
  {
    "id": "21",
    "text": "站立拉伸 1 分钟。",
    "icon": "Move"
  }
```

## 5. 如何引入新的图标 (代码变更)

如果你需要的图标不在支持列表中，需要修改代码：

1. 访问 [Lucide Icons](https://lucide.dev/icons) 查找合适的图标名称。
2. 打开 `src/ui/ActionIcon.tsx`。
3. 在顶部的 `import` 语句中添加该图标名称。
4. 在 `iconMap` 对象中添加该图标的映射。

```typescript
// src/ui/ActionIcon.tsx

import { 
  // ... 其他图标
  NewIconName // 1. 导入
} from 'lucide-react';

const iconMap: Record<string, ComponentType<LucideProps>> = {
  // ... 其他映射
  NewIconName, // 2. 注册
};
```

## 6. 添加标准 (Guidelines)

所有新增的 Action 必须符合 Jordan Peterson 的核心哲学理念：**在混乱中建立秩序 (Order out of Chaos)**。

请在添加前通过以下“四重过滤器”：

### 6.1 也就是“打扫你的房间” (Clean Your Room)
*   **原则**：从你脚下的立足之地开始。不要试图拯救世界，先整理你触手可及的混乱。
*   **标准**：动作必须指向**恢复秩序**。
*   *   ✅ "整理你的桌面。" (建立即时秩序)
*   *   ❌ "思考人生规划。" (抽象且混乱)

### 6.2 设定足够低的目标 (Aim Low Enough)
*   **原则**：自律不是一种高尚的理想，而是**你实际会去做的那件小事**。目标设定得越低，你执行的可能性就越高。
*   **标准**：动作必须在**10分钟内**绝对可完成，且门槛极低。
*   *   ✅ "读2页书。" (低门槛，可执行)
*   *   ❌ "读完这一章。" (门槛过高，易产生畏难情绪)

### 6.3 具体的真实性 (Concrete Reality)
*   **原则**：直面现实，不要撒谎。动作必须是物理世界中客观存在的，而非心理活动。
*   **标准**：动作必须是**客观可验证的**。
*   *   ✅ "做10个俯卧撑。" (身体的真实痛苦与反馈)
*   *   ❌ "保持积极心态。" (主观感受，不可验证)

### 6.4 承担责任 (Take Responsibility)
*   **原则**：你能承担的最大责任是什么？哪怕只是把一只杯子放回原处。
*   **标准**：动作不需要依赖外部条件，**完全由你掌控**。
*   *   ✅ "给朋友发一条善意的信息。" (你的主动权)
*   *   ❌ "等待别人回复。" (依赖他人)

---

> **"The best way to fix the world is to fix yourself."**
> **"Compare yourself to who you were yesterday, not to who someone else is today."**

此系统不提供动力，只提供责任。请确保每一条 Action 都是承担责任的具体体现。
