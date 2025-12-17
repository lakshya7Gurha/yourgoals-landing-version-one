/**
 * Check if WebGL is available in the browser
 */
export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    // Try WebGL2 first (more modern), then WebGL1, then experimental
    const gl2 = canvas.getContext('webgl2');
    const gl1 = gl2 ? null : canvas.getContext('webgl');
    const glExp = gl2 || gl1 ? null : canvas.getContext('experimental-webgl');
    const gl = gl2 || gl1 || glExp;
    const available = !!gl;

    return available;
  } catch (e) {
    return false;
  }
}
