import type { Snippet } from 'svelte';
import type { SourceDetailType } from '#generated';

export type SourceDetailPageProps = {
  sourceId: string;
  onback: () => void;
  onedit: (sourceId: string) => void;
  onranking: (sourceId: string) => void;
  onremoved: () => void;
  actions?: Snippet;
  scan?: Snippet;
  recent?: Snippet;
};

export type SourceConfigPanelProps = {
  source: SourceDetailType;
  onedit: () => void;
  onranking: () => void;
  ontoggle: (enabled: boolean) => void;
  children?: Snippet;
};

export type RemoveSourcePanelProps = {
  name: string;
  isRemoving: boolean;
  onremove: () => void;
};
