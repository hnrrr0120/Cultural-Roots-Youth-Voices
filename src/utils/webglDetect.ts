export interface WebGLCapabilitiesReport {
  available: boolean;
  isSoftwareGl: boolean;
  rendererName: string;
}

export function probeWebGLCapabilities(): WebGLCapabilitiesReport {
  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: false, rendererName: 'SSR' };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      return { available: false, isSoftwareGl: false, rendererName: 'Unavailable' };
    }

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const param = debugInfo ? debugInfo.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererName = String(gl.getParameter(param) || 'Unknown');
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererName
    );

    gl.getExtension('WEBGL_lose_context')?.loseContext();

    return {
      available: true,
      isSoftwareGl,
      rendererName,
    };
  } catch {
    return { available: false, isSoftwareGl: false, rendererName: 'Error' };
  }
}
