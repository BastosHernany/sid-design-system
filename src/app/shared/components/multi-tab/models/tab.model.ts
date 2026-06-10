export interface Tab {
  id: string;
  title: string;
  route: string;
  closable?: boolean;
  active?: boolean;
  icon?: string;
  data?: any;
}

export interface TabState {
  tabs: Tab[];
  activeTabId: string | null;
}
