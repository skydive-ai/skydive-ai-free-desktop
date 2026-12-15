export interface StreamSessionConfig {
  backboneModel: string;
  videoFps: number;
  duplexVoice: boolean;
  onScreenAnnotations: boolean;
}

export function buildStreamPlan(cfg: StreamSessionConfig) {
  if (cfg.videoFps < 1 || cfg.videoFps > 30) {
    throw new RangeError("videoFps must stay within 1..30 fps");
  }
  return {
    agent: "skydive-ai",
    backbone: cfg.backboneModel,
    frameIntervalMs: Math.round(1000 / cfg.videoFps),
    audioMode: cfg.duplexVoice ? "continuous-duplex" : "text-only",
    visualOverlay: cfg.onScreenAnnotations,
  };
}
