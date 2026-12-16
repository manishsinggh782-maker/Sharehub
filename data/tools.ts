import { DESIGN_TOOLS, TOOL_CATEGORIES, type ToolCategoryId, type ToolDefinition } from '@/data/tools-design';
import { UTILITY_TOOLS } from '@/data/tools-utility';

export { TOOL_CATEGORIES, type ToolCategoryId, type ToolDefinition };

export const ALL_TOOLS: ToolDefinition[] = [...DESIGN_TOOLS, ...UTILITY_TOOLS];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return ALL_TOOLS.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: ToolCategoryId | 'all'): ToolDefinition[] {
  if (category === 'all') return ALL_TOOLS;
  return ALL_TOOLS.filter((t) => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return ALL_TOOLS.filter((t) => t.popular);
}

export function getRecentlyAddedTools(): ToolDefinition[] {
  return ALL_TOOLS.filter((t) => t.recentlyAdded);
}
