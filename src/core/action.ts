export interface Action {
  id: string;
  text: string;
  icon: string;
}

/**
 * `src/content/actions.json` 的结构：分类名 -> 动作数组。
 */
export type ActionsByCategory = Record<string, Action[]>;

/**
 * 扁平化后的动作（保留原 Action 字段，并附带分类）。
 *
 * 说明：TypeScript 结构类型允许把 `CategorizedAction[]` 当作 `Action[]` 使用，
 * 因此可以直接传给 `WheelLayout` 等只关心 `Action` 的组件。
 */
export interface CategorizedAction extends Action {
  category: string;
}

/**
 * 把 `actions.json` 的分类对象转换为动作数组。
 * - 保持 JSON 中分类与条目出现的顺序（依赖 JS 对象插入顺序语义）。
 * - 默认会给每个动作附带 `category` 字段，方便后续展示/统计。
 */
export function flattenActions(actionsByCategory: ActionsByCategory): CategorizedAction[] {
  const out: CategorizedAction[] = [];
  for (const [category, actions] of Object.entries(actionsByCategory)) {
    for (const action of actions) {
      out.push({ ...action, category });
    }
  }
  return out;
}
