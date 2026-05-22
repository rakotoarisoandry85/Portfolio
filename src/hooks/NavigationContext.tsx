import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavigationContextType {
  /** Scrolle vers la section ET incrémente sa clé pour rejouer ses animations */
  navigateTo: (id: string) => void;
  /**
   * Retourne la clé courante d'une section.
   * À utiliser comme `key` prop sur les AnimatedContent pour forcer leur remount.
   */
  getSectionKey: (id: string) => number;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const NavigationContext = createContext<NavigationContextType | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function NavigationProvider({ children }: { children: ReactNode }) {
  // Map section-id → compteur de navigation (0 = jamais navigué via navbar)
  const [sectionKeys, setSectionKeys] = useState<Record<string, number>>({});

  const navigateTo = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    element.scrollIntoView({ behavior: "smooth", block: "start" });

    // Incrémenter la clé APRÈS un court délai pour que le scroll soit engagé
    // et que l'animation se déclenche quand la section est déjà visible.
    setTimeout(() => {
      setSectionKeys((prev) => ({
        ...prev,
        [id]: (prev[id] ?? 0) + 1,
      }));
    }, 300);
  }, []);

  const getSectionKey = useCallback(
    (id: string) => sectionKeys[id] ?? 0,
    [sectionKeys]
  );

  return (
    <NavigationContext.Provider value={{ navigateTo, getSectionKey }}>
      {children}
    </NavigationContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useNavigation(): NavigationContextType {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error("useNavigation doit être utilisé dans un <NavigationProvider>");
  }
  return ctx;
}