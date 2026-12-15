export interface SafetyInterruptState {
  escapePressCount: number;
  mouseMovedByUser: boolean;
}

export function shouldPauseControlLoop(state: SafetyInterruptState): boolean {
  return state.escapePressCount >= 2 || state.mouseMovedByUser;
}
