export type ConsentChoice = "granted" | "denied";

/** `unset`: o visitante ainda não escolheu, ou pediu para rever a escolha. */
export type ConsentState = ConsentChoice | "unset";

const STORAGE_KEY = "mindware-cookie-consent";
const CHANGE_EVENT = "mindware-consent-change";

// Guarda a escolha quando o localStorage está bloqueado (modo privado restrito).
let memory: ConsentState | null = null;

export function readConsent(): ConsentState {
  if (memory) return memory;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : "unset";
  } catch {
    return "unset";
  }
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function notify() {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function deleteAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_fbp)/.test(name)) continue;
    const expired = `${name}=; Max-Age=0; path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; domain=.${host}`;
  }
}

export function setConsent(choice: ConsentChoice) {
  const hadConsent = window.dataLayer !== undefined;
  memory = choice;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
    memory = null;
  } catch {}

  if (choice === "denied") {
    deleteAnalyticsCookies();
    // Scripts já carregados só param com um novo carregamento da página.
    if (hadConsent) {
      window.location.reload();
      return;
    }
  }
  notify();
}

/** Volta a mostrar o banner para rever a escolha. */
export function reopenConsent() {
  memory = "unset";
  notify();
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
