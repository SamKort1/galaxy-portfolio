/**
 * DOM nodes for the orbit's station labels. They live outside the WebGL
 * canvas (crisp text, real fonts); the scene projects each station to screen
 * space and moves its label every frame.
 */
export const orbitLabelEls: (HTMLDivElement | null)[] = [];
