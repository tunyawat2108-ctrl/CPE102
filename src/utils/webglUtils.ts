import * as THREE from 'three';

let cachedSoftwareGl: boolean | null = null;

function inspectSoftwareRendererString(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function detectSoftwareGlFromContext(
  gl: WebGLRenderingContext | WebGL2RenderingContext
): boolean {
  if (cachedSoftwareGl === null) {
    cachedSoftwareGl = inspectSoftwareRendererString(gl);
  }
  return cachedSoftwareGl;
}

export function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return true;
  try {
    const probe = document.createElement('canvas');
    const gl =
      (probe.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probe.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    cachedSoftwareGl = inspectSoftwareRendererString(gl);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export interface SafeWebGLRendererResult {
  renderer: THREE.WebGLRenderer;
  isSoftwareGl: boolean;
}

export function createSafeWebGLRenderer(
  width: number,
  height: number
): SafeWebGLRendererResult | null {
  if (typeof document === 'undefined') return null;
  try {
    const canvas = document.createElement('canvas');
    const preferAntialias = cachedSoftwareGl !== true;
    const attrs: WebGLContextAttributes = {
      alpha: false,
      antialias: preferAntialias,
      powerPreference: 'default',
      failIfMajorPerformanceCaveat: false,
    };
    const gl =
      (canvas.getContext('webgl2', attrs) as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl', attrs) as WebGLRenderingContext | null);
    if (!gl) return null;

    const isSoftwareGl = detectSoftwareGlFromContext(gl);
    const renderer = new THREE.WebGLRenderer({
      canvas,
      context: gl,
      antialias: !isSoftwareGl && preferAntialias,
      powerPreference: 'default',
    });
    renderer.setSize(Math.max(width, 1), Math.max(height, 1), false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    return { renderer, isSoftwareGl };
  } catch {
    return null;
  }
}

export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  isDisposed: () => boolean,
  onTimerId: (id: number) => void,
  throttleMs = 80
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext | null;
  if (!gl || typeof gl.fenceSync !== 'function') {
    onTimerId(window.setTimeout(cb, throttleMs));
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    if (isDisposed()) {
      if (sync) gl.deleteSync(sync);
      return;
    }
    const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
    if (state === gl.UNSIGNALED) {
      onTimerId(window.setTimeout(poll, 5));
    } else {
      if (sync) gl.deleteSync(sync);
      onTimerId(window.setTimeout(cb, throttleMs));
    }
  };
  onTimerId(window.setTimeout(poll, 5));
}
