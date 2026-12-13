// Stroke glyphs (24x24, currentColor)
export const ICONS = {
notebook:'<rect x="2.6" y="4.2" width="18.8" height="12.6" rx="2.2" stroke="currentColor" stroke-width="1.9"/><path d="M1.4 19.8h21.2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="m10.2 8.4-2.4 2.1 2.4 2.1M13.8 8.4l2.4 2.1-2.4 2.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
tuning:'<path d="M5 6.4h14M5 12h14M5 17.6h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="9" cy="6.4" r="2.5" fill="#ffffff" stroke="currentColor" stroke-width="1.9"/><circle cx="15" cy="12" r="2.5" fill="#ffffff" stroke="currentColor" stroke-width="1.9"/><circle cx="8" cy="17.6" r="2.5" fill="#ffffff" stroke="currentColor" stroke-width="1.9"/>',
registry:'<path d="M12 2.9 20.4 7v10L12 21.1 3.6 17V7z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M3.8 7.1 12 11.4l8.2-4.3M12 11.6v9.3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
inference:'<path d="M14.6 2.6 5.2 13.4h5.5l-1.3 8 9.4-10.8h-5.5z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
volume:'<ellipse cx="12" cy="5.8" rx="7.6" ry="2.9" stroke="currentColor" stroke-width="1.9"/><path d="M4.4 5.8v12.4c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9V5.8" stroke="currentColor" stroke-width="1.9"/><path d="M4.4 12c0 1.6 3.4 2.9 7.6 2.9s7.6-1.3 7.6-2.9" stroke="currentColor" stroke-width="1.7"/>',
app:'<rect x="9" y="2.8" width="6" height="5.2" rx="1.4" stroke="currentColor" stroke-width="1.9"/><rect x="2.6" y="16" width="6" height="5.2" rx="1.4" stroke="currentColor" stroke-width="1.9"/><rect x="15.4" y="16" width="6" height="5.2" rx="1.4" stroke="currentColor" stroke-width="1.9"/><path d="M12 8.2v3.6M5.6 16v-2.3h12.8V16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
gpu:'<rect x="5.4" y="5.4" width="13.2" height="13.2" rx="2.4" stroke="currentColor" stroke-width="1.9"/><rect x="9.2" y="9.2" width="5.6" height="5.6" rx="1.2" stroke="currentColor" stroke-width="1.7"/><path d="M9 2.6v2.6M15 2.6v2.6M9 18.8v2.6M15 18.8v2.6M2.6 9h2.6M2.6 15h2.6M18.8 9h2.6M18.8 15h2.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
key:'<circle cx="8.2" cy="8.4" r="4.4" stroke="currentColor" stroke-width="1.9"/><path d="m11.4 11.6 8.2 8.2M16.4 16.6l2-2M14 14.2l2-2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
layers:'<path d="M12 2.9 21 7l-9 4.1L3 7z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="m3 12.2 9 4.1 9-4.1M3 17l9 4.1L21 17" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
globe:'<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M3.2 12h17.6M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" stroke-width="1.7"/>',
chart:'<path d="M3.6 3.4v15.4a1.6 1.6 0 0 0 1.6 1.6h15.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7.4 15.4 11 10.6l3.2 3 3.9-6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
shield:'<path d="M12 3 5 5.9v5.3c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V5.9z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="m8.9 12.1 2.2 2.2 4-4.4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
cloud:'<path d="M7.2 18.4A4.2 4.2 0 0 1 7.6 10a5.6 5.6 0 0 1 10.8 1.5 3.6 3.6 0 0 1-.6 6.9z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
code:'<path d="m8.4 7.6-5 4.4 5 4.4M15.6 7.6l5 4.4-5 4.4M13.6 4.4 10.4 19.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
} as const;

export type IconName = keyof typeof ICONS;

export const svgIcon = (n: IconName) =>
  `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${ICONS[n]}</svg>`;
