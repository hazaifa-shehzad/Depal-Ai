"use client";

import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";

export type AppTheme = "light" | "dark" | "system";
export type LayoutDensity = "comfortable" | "compact";
export type ModalKey = "learner-details" | "course-editor" | "risk-intervention" | "ai-assistant" | null;
export type DrawerKey = "notifications" | "filters" | "learner-path" | null;
export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  durationMs?: number;
}

interface OverlayState<TName extends string | null> {
  name: TName;
  payload?: Record<string, unknown>;
}

interface UIStoreState {
  theme: AppTheme;
  density: LayoutDensity;
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  commandMenuOpen: boolean;
  modal: OverlayState<ModalKey>;
  drawer: OverlayState<DrawerKey>;
  toasts: ToastMessage[];
}

interface UIStoreActions {
  setTheme: (theme: AppTheme) => void;
  setDensity: (density: LayoutDensity) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setCommandMenuOpen: (open: boolean) => void;
  openModal: (name: NonNullable<ModalKey>, payload?: Record<string, unknown>) => void;
  closeModal: () => void;
  openDrawer: (name: NonNullable<DrawerKey>, payload?: Record<string, unknown>) => void;
  closeDrawer: () => void;
  pushToast: (toast: Omit<ToastMessage, "id"> & { id?: string }) => string;
  dismissToast: (toastId: string) => void;
  clearToasts: () => void;
  resetUI: () => void;
}

type UIStore = UIStoreState & UIStoreActions;

const initialState: UIStoreState = {
  theme: "system",
  density: "comfortable",
  sidebarCollapsed: false,
  mobileNavOpen: false,
  commandMenuOpen: false,
  modal: { name: null },
  drawer: { name: null },
  toasts: [],
};

const createToastId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
};

export const useUIStore = create<UIStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,

        setTheme: (theme) => {
          set({ theme }, false, "ui/setTheme");
        },

        setDensity: (density) => {
          set({ density }, false, "ui/setDensity");
        },

        toggleSidebar: () => {
          set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }), false, "ui/toggleSidebar");
        },

        setSidebarCollapsed: (sidebarCollapsed) => {
          set({ sidebarCollapsed }, false, "ui/setSidebarCollapsed");
        },

        setMobileNavOpen: (mobileNavOpen) => {
          set({ mobileNavOpen }, false, "ui/setMobileNavOpen");
        },

        setCommandMenuOpen: (commandMenuOpen) => {
          set({ commandMenuOpen }, false, "ui/setCommandMenuOpen");
        },

        openModal: (name, payload) => {
          set({ modal: { name, payload } }, false, "ui/openModal");
        },

        closeModal: () => {
          set({ modal: { name: null } }, false, "ui/closeModal");
        },

        openDrawer: (name, payload) => {
          set({ drawer: { name, payload } }, false, "ui/openDrawer");
        },

        closeDrawer: () => {
          set({ drawer: { name: null } }, false, "ui/closeDrawer");
        },

        pushToast: (toast) => {
          const id = toast.id ?? createToastId();

          set(
            (state) => ({
              toasts: [
                ...state.toasts,
                {
                  ...toast,
                  id,
                },
              ].slice(-5),
            }),
            false,
            "ui/pushToast",
          );

          return id;
        },

        dismissToast: (toastId) => {
          set(
            (state) => ({ toasts: state.toasts.filter((toast) => toast.id !== toastId) }),
            false,
            "ui/dismissToast",
          );
        },

        clearToasts: () => {
          set({ toasts: [] }, false, "ui/clearToasts");
        },

        resetUI: () => {
          set(initialState, false, "ui/resetUI");
        },
      }),
      {
        name: "atompath-ui-store",
        storage: createJSONStorage(() => localStorage),
        partialize: (state: UIStore) => ({
          theme: state.theme,
          density: state.density,
          sidebarCollapsed: state.sidebarCollapsed,
        }),
      },
    ),
    { name: "UIStore" },
  ),
);
