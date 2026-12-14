// Lets the 3D world open the HTML windows (About, Projects, Contact, Help, Settings). PanelProvider listens for this.
export const OPEN_PANEL = "open-panel";
export const openPanel = (id: "about" | "projects" | "contact" | "help" | "settings") => window.dispatchEvent(new CustomEvent(OPEN_PANEL, { detail: id }));
