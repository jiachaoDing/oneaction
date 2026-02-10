
# Design Doc: Action Reveal & Execution Timer
**Target Component:** `src/ui/ActionReveal.tsx`

| 属性 | 内容 |
| :--- | :--- |
| **Status** | Draft |
| **Date** | 2026-02-10 |
| **Design System** | Google Material Design 3 (Modified for Minimalism) |
| **Philosophy** | "Self-discipline is an action." |

## 1. Design Philosophy & Intent (设计哲学与意图)

根据 *One Action* 的哲学，当用户获得一个 Action 时，App 的角色从“抽签者”转变为“监督者”。

*   **Immediacy (当下性)**: 用户不应盯着屏幕看，而应去执行。屏幕只提供一个“时间容器”。
*   **Anti-Procrastination (反拖延)**: 倒计时不是为了制造焦虑，而是为了定义“现在”的边界。
*   **The "Reset" Constraint (重置约束)**: 重置按钮在倒计时结束前**不出现**。这强迫用户必须在这个时间段内面对这个任务（即使他什么都不做，也必须等待）。这是对“随意重抽”行为的软性惩罚，也是对承诺的尊重。

## 2. Visual Structure (视觉结构)

界面采用 **Center-Aligned Hero Layout**（居中英雄布局），层级如下：

### 2.1 The "Hero" (Action Text)
*   **位置**: 屏幕光学中心偏上。
*   **排版**: 使用衬线体 (Serif)，巨型字号 (Display Large)。
*   **意义**: 它是绝对的真理和指令。
*   **规范**: 黑色 (#111)，高对比度。

### 2.2 The "Container" (Timer)
*   **位置**: Action 文字下方，原本 "Start with one" 的位置将被倒计时取代或并存。
*   **排版**: 等宽数字字体 (Tabular Numerals / Monospace)，确保数字跳动时不抖动。
*   **样式**: 极简风格。不使用圆环进度条（过于游戏化），使用**线性进度条**或纯文字，保持“卡片”的纸质感。
*   **状态**:
    *   *Running*: 深灰色，平静跳动。
    *   *Finished*: 淡出或改变状态。

### 2.3 The "Exit" (Reset Button)
*   **出现时机**: `Time === 00:00`。
*   **位置**: 屏幕底部 20% 处，淡入浮现。
*   **样式**: Outlined Button 或 Ghost Button。不抢占 Action 的视觉重点。

## 3. Interaction Design (交互设计)

### Stage 1: The Reveal (0s - 1.5s)
*   卡片翻转并展开（现有逻辑）。
*   Action 文字浮现。
*   **新增**: 倒计时器淡入，开始从 `10:00` 倒数。

### Stage 2: The Execution (1.5s - 10min)
*   用户理论上应该放下手机去执行任务。
*   屏幕保持常亮（如果可能），或者只是作为一个静默的时钟。
*   **微交互**: 每一秒的跳动应当极其平滑（使用 `framer-motion` 的 `layout` 动画或原生 CSS transition）。

### Stage 3: The Completion (After 10min)
*   倒计时归零。
*   文字 "Start with one" 可能会变成 "Done?" 或 "Begin again."。
*   **重置按钮**以 `opacity: 0 -> 1` 和 `y: 10 -> 0` 的动画浮现。
*   点击重置按钮 -> 触发 `onReset` -> 页面收缩/消失 -> 回到 `EntryScreen`。

## 4. Detailed Specifications (详细规范)

### Typography (排版)
*   **Action**: `font-serif`, `text-4xl` to `text-6xl`, `font-bold`.
*   **Timer**: `font-mono` (e.g., Courier, Roboto Mono, or system monospace), `text-xl`, `tracking-widest`.
*   **Subtext**: `font-serif`, `italic`, `opacity-60`.

### Motion (动效)
遵循 Google Material **Emphasized** 缓动曲线：
*   **Duration**: 600ms for layout changes.
*   **Easing**: `[0.2, 0.0, 0, 1.0]` (强调进入，缓慢停留).

### Color Palette (配色)
*   **Background**: White (#FFFFFF) - 保持纸张隐喻。
*   **Ink**: Almost Black (#111111).
*   **Accent**: None. The content is the color.

## 5. Proposed Implementation Logic

在 `src/ui/ActionReveal.tsx` 中：

1.  引入 `useEffect` 管理倒计时 `timeLeft`。
2.  格式化时间函数 `formatTime(seconds)` -> `MM:SS`。
3.  条件渲染：
    *   倒计时进行中：显示 `Action` + `Timer`。
    *   倒计时结束：显示 `Action` + `Reset Button`。

```tsx
// 伪代码预览
const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
const isFinished = timeLeft === 0;

useEffect(() => {
  if (timeLeft > 0) {
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }
}, [timeLeft]);

return (
    <div className="flex flex-col ...">
        <ActionText>{action}</ActionText>
        
        {/* 倒计时区域 */}
        <div className="font-mono mt-8 text-xl">
             {formatTime(timeLeft)}
        </div>

        {/* 只有结束后才出现的重置按钮 */}
        <AnimatePresence>
            {isFinished && (
                <ResetButton onClick={onReset} />
            )}
        </AnimatePresence>
    </div>
)
```

## 6. Action Items (行动项)

1.  修改 `ActionReveal` 组件，增加倒计时状态逻辑。
2.  实现 `formatTime` 辅助函数。
3.  设计并实现极简的“重置”按钮。
4.  在父组件中传递 `onReset` 回调，用于重置 App 状态（清空 Session，回到 Entry）。
