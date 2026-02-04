# Design Doc: One Action - Radial Selection UI (2D Wheel)

| 属性 | 内容 |
| :--- | :--- |
| **Author** | Cursor Agent |
| **Status** | Draft |
| **Date** | 2026-02-04 |
| **Reviewers** | User |
| **Project** | One Action (Web) |

## 1. Context & Scope (背景与范围)

目前的 *One Action* 项目需要实现核心的 "Selection"（选择）阶段。根据产品哲学，该阶段不仅仅是随机数的生成，而是一个具有仪式感的、不可逆的“承诺过程”。

本设计文档旨在定义基于 `framer-motion` 的 2D 轮盘交互系统。该系统模拟一个物理转盘，卡片沿屏幕下方的大圆排列，通过旋转动画最终停留在“被指派”的动作上。

## 2. Goals & Non-Goals (目标与非目标)

### Goals
*   **视觉还原**：实现卡片沿圆形轨道径向排列，圆心位于屏幕下方不可见区域。
*   **聚焦体验**：只有位于圆弧顶点（12点钟方向）的卡片清晰可见，其余卡片随角度增加产生视觉衰减（模糊、透明度降低、透视变形）。
*   **物理质感**：使用 `framer-motion` 模拟具有“重量感”的旋转，而非轻飘飘的匀速运动。
*   **响应式**：适配桌面端（宽屏）和移动端（竖屏）的圆心位置与半径调整。
*   **决定论动画**：动画由程序接管，用户触发后无法干预，强调“被指派”的宿命感。

### Non-Goals
*   **用户交互**：**不做** 手势拖拽、滑动加速等交互功能。用户点击开始后，系统全权接管。
*   **3D 渲染**：不引入 Three.js/R3F，完全使用 CSS 2D Transforms (`rotate`, `translate`) 模拟伪 3D 效果。

## 3. System Overview (系统概览)

该模块将作为 `FlipScreen.tsx` 的重构版本。核心由一个容器组件（负责几何计算和动画状态）和多个子组件（卡片）组成。

### 核心参数定义

*   **Wheel Radius ($R$)**：圆的半径，极大，以确保圆弧平缓。
*   **Center Point ($C_x, C_y$)**：圆心坐标。$C_x$ 为屏幕中点，$C_y$ 位于视口下方（`window.innerHeight + offset`）。
*   **Card Angle ($\theta$)**：每张卡片在圆周上的角度。
*   **Active Angle ($\alpha$)**：轮盘当前的旋转角度。

## 4. Detailed Design (详细设计)

### 4.1. Geometric Logic (几何逻辑)

为了实现“卡片正面朝向圆心”且“沿半径放置”，我们需要构建一个极坐标系。

假设圆心为原点 $(0, 0)$，正上方为 $0^\circ$（或 $-\pi/2$ 弧度，视坐标系而定）。CSS 的 `rotate` 默认顺时针为正。

对于第 $i$ 张卡片：
1.  **基础角度**：$\theta_i = i \times \text{GapAngle}$
2.  **当前视觉角度**：$\phi_i = \theta_i + \text{CurrentRotation}$
3.  **变换公式 (CSS Transform)**：
    *   卡片默认锚点 (Transform Origin) 设为 `50% 100%` (底部中心) 或通过 `translateY` 偏移半径距离。
    *   推荐方案：所有卡片绝对定位在圆心，通过 `rotate(\phi)` 旋转，再 `translateY(-R)` 将其推至圆周。
    *   为了让卡片文字正对圆心，卡片本身需要额外的 `rotate(180deg)` 或者布局时即倒置，视具体实现而定。在此设计中，建议卡片“脚”朝向圆心。

### 4.2. Visual Decay System (视觉衰减系统)

为了达成“只有正上方清晰”的效果，我们需要计算每张卡片距离“正上方”（即角度 $0^\circ$）的角距离 $\delta = |\phi_{normalized}|$。

根据 $\delta$ 动态计算 CSS 变量或 Style：

*   **Opacity (透明度)**: $\text{max}(0, 1 - \frac{\delta}{\text{VisibleRange}})$
*   **Blur (模糊)**: $\text{filter: blur}(\delta \times k \text{ px})$
*   **Scale (缩放)**: $1 - \delta \times s$ (可选，增加纵深感)
*   **Pointer Events**: 只有当 $\delta < \epsilon$ 时才启用（虽不交互，但利于无障碍焦点）。

### 4.3. Animation Sequence (动画序列)

动画分为三个阶段，由 `framer-motion` 的 `useAnimation` 或 `animate` 控制：

1.  **Spin-up (启动)**:
    *   用户点击 "Start"。
    *   轮盘开始加速旋转（顺时针或逆时针均可，需统一）。
    *   持续时间：约 1-2 秒。
    *   Easing: `easeIn`.

2.  **Constant / Cruising (巡航)**:
    *   维持高速旋转，模糊所有卡片内容。
    *   目的：制造“随机挑选”的过程感和等待的焦虑感/期待感。
    *   持续时间：可变（建议 2-3 秒）。

3.  **Spin-down (着陆)**:
    *   **关键算法**：在进入此阶段前，必须先确定 `TargetIndex`（目标动作）。
    *   计算目标停止角度：$\text{TargetAngle} = -(\text{TargetIndex} \times \text{GapAngle}) + \text{TotalRotations} \times 360$。
    *   使用 Spring 物理模拟停止，参数需调整为“重”手感（High damping, High mass）。
    *   **Easing**: `type: "spring", stiffness: 50, damping: 20` (需微调以避免过度回弹)。

### 4.4. Component Architecture (组件架构)

```tsx
// 伪代码结构

// 1. 负责布局和物理运动
<WheelContainer>
  // 2. 只有在视口范围内的卡片才会被渲染（虚拟列表优化，可选）
  {visibleActions.map((action, index) => (
    <WheelCard
      key={index}
      content={action}
      angle={index * GAP_ANGLE}
      currentWheelRotation={rotationValue} // MotionValue
    />
  ))}
</WheelContainer>
```

#### `src/ui/Wheel/WheelLayout.tsx`
*   监听窗口大小，计算半径 $R$ 和圆心位置。
*   持有 `MotionValue<number>` 代表轮盘当前旋转角度。
*   负责执行动画序列逻辑。

#### `src/ui/Wheel/Card.tsx`
*   接收 `rotationValue` 和自身 `baseAngle`。
*   使用 `useTransform` 将角度差转换为 `opacity`, `filter`, `transform`。
*   **性能注意**：确保这些变换只触发 GPU 合成层（Transform/Opacity），避免 Layout Thrashing。

## 5. UX & Philosophy Compliance (哲学一致性)

| 哲学点 | 设计体现 |
| :--- | :--- |
| **"Self-discipline is not a trait."** | 界面去除所有装饰性元素，仅保留几何结构和文字。 |
| **"Action you repeat."** | 动画不仅是视觉效果，也是一种“仪式”。每次旋转的一致性至关重要。 |
| **"Start with one."** | 视觉焦点强制集中在正中央的一张卡片，其余卡片不仅变暗，还要变模糊，杜绝干扰。 |
| **不可读性** | 侧边卡片的文字将被强力模糊处理，用户无法在旋转过程中“浏览”其他选项，只能接受最终结果。 |

## 6. Implementation Steps (实施步骤)

1.  **基础脚手架**：创建 `WheelLayout`，使用硬编码的 CSS 绘制静态圆周布局，验证几何公式。
2.  **动态连接**：引入 `framer-motion`，将静态角度替换为 `MotionValue`。
3.  **视觉衰减**：实现 `useTransform` 逻辑，处理 Opacity 和 Blur。
4.  **动画编排**：编写 `spinWheel` 函数，实现从 0 到 目标索引 的平滑减速运动。
5.  **数据集成**：连接 `actions.json` 和 `locked_action` 逻辑。
6.  **微调 (Polish)**：调整阻尼系数、半径大小、字体排版，确保在移动端和桌面端均有良好表现。

## 7. Open Questions / Risks (风险点)

*   **移动端视口高度**：移动端浏览器底部的地址栏显隐可能会改变 `window.innerHeight`，导致圆心跳动。
    *   *对策*：使用 `dvh` (Dynamic Viewport Height) 或固定布局层。
*   **长文本处理**：如果动作文本过长，竖向卡片能否容纳？
    *   *对策*：设定最大字数限制，或在卡片激活（居中）时允许文字轻微溢出/换行，非激活状态截断。
*   **性能**：如果有 50+ 个动作，同时计算所有 Transform 可能会掉帧。
    *   *对策*：仅渲染可视角度范围内的卡片（例如 $\pm 40^\circ$ 内的 DOM 节点），其余卸载。
