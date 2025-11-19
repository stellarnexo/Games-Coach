/// <reference types="vite/client" />

interface Window {
  Tawk_API?: {
    toggle: () => void;
    showWidget: () => void;
    hideWidget: () => void;
    onLoad?: () => void;
  };
}
