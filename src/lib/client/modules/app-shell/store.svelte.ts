import type { NavSummaryType } from '#generated';

type ShellStore = {
  summary: NavSummaryType | null;
  isCollapsed: boolean;
};

const state = $state<ShellStore>({ summary: null, isCollapsed: false });

export const shellStore = {
  get summary() {
    return state.summary;
  },
  get isCollapsed() {
    return state.isCollapsed;
  }
};

export function setSummary(summary: NavSummaryType): void {
  state.summary = summary;
}

export function toggleCollapsed(): void {
  state.isCollapsed = !state.isCollapsed;
}
