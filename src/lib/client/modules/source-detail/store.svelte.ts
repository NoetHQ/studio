import type { SourceDetailType, SourceType } from '#generated';

type SourceDetailStore = {
  data: SourceDetailType | null;
  loadError: string | null;
  toggleError: string | null;
  isRemoving: boolean;
  removeError: string | null;
};

const initial = (): SourceDetailStore => ({
  data: null,
  loadError: null,
  toggleError: null,
  isRemoving: false,
  removeError: null
});

const state = $state<SourceDetailStore>(initial());

export const sourceDetailStore = {
  get data() {
    return state.data;
  },
  get loadError() {
    return state.loadError;
  },
  get toggleError() {
    return state.toggleError;
  },
  get isRemoving() {
    return state.isRemoving;
  },
  get removeError() {
    return state.removeError;
  }
};

export function setLoading(): void {
  Object.assign(state, initial());
}

export function setSource(source: SourceDetailType): void {
  state.data = source;
}

export function setLoadError(message: string): void {
  state.loadError = message;
}

export function setEnabled(enabled: boolean): void {
  state.toggleError = null;
  if (state.data) {
    state.data = { ...state.data, enabled };
  }
}

export function setSourceStatus(source: SourceType): void {
  if (state.data?.id === source.id) {
    state.data = { ...state.data, enabled: source.enabled, health: source.health };
  }
}

export function setToggleError(message: string): void {
  state.toggleError = message;
}

export function setRemoving(isRemoving: boolean, error: string | null = null): void {
  state.isRemoving = isRemoving;
  state.removeError = error;
}

export function resetSourceDetailStore(): void {
  Object.assign(state, initial());
}
