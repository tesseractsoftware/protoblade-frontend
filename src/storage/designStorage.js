const STORAGE_KEY = "turbo.currentDesign";

export function saveCurrentDesign(design) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(design));
}

export function getCurrentDesign() {
  const rawValue = localStorage.getItem(STORAGE_KEY);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue);
  } catch {
    clearCurrentDesign();
    return null;
  }
}

export function clearCurrentDesign() {
  localStorage.removeItem(STORAGE_KEY);
}
