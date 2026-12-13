/**
 * Per-frame scene parameters. The camera rig writes them, the sky shader and
 * the orbit read them. A plain module object, like `scrollState`, because
 * none of this should ever go through React.
 */
export const sceneState = {
  disk: 0,
  stars: 0.35,
  nebula: 0,
  /** 0 → 1 visibility of the orbiting pipeline. */
  orbit: 0,
};
