import { buildStreamPlan } from "./liveStreamRouter.ts";
import { shouldPauseControlLoop } from "./overlayGuards.ts";

const plan = buildStreamPlan({
  backboneModel: "gpt-6.1-terra",
  videoFps: 15,
  duplexVoice: true,
  onScreenAnnotations: true,
});

console.log(JSON.stringify({ plan, pauseTriggered: shouldPauseControlLoop({ escapePressCount: 2, mouseMovedByUser: false }) }, null, 2));
