export type AppId =
  | "about"
  | "projects"
  | "skills"
  | "terminal"
  | "contact"
  | "minesweeper"
  | "notepad"
  | "recycle";

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface DesktopIconDef {
  id: AppId;
  label: string;
  subtitle?: string;
}
