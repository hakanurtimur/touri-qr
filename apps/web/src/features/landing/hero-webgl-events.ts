export function registerWebGLContextLoss(
  canvas: HTMLCanvasElement,
  onFailure: () => void,
) {
  const handleContextLost = (event: Event) => {
    event.preventDefault();
    onFailure();
  };

  canvas.addEventListener("webglcontextlost", handleContextLost);

  return () => {
    canvas.removeEventListener("webglcontextlost", handleContextLost);
  };
}
