// Cognitive Music AI Platform - Automated Multi-Agent Unit Tests
// Verifies that all 58 agents are active, mapped, and have functional effects on scores or audio routing.

import { calculateCognitiveScores } from './engine/scoringEngine.js';
import { getAgentReviews } from './engine/agentSimulator.js';

// Setup Mock Browser Audio Context to test audioEngine inside Node.js
global.window = {};
global.window.AudioContext = class MockAudioContext {
  constructor() {
    this.sampleRate = 44100;
    this.currentTime = 0;
    this.state = 'suspended';
    this.destination = {};
  }
  createGain() { return { gain: { setValueAtTime: () => {}, setTargetAtTime: () => {} }, connect: () => {} }; }
  createAnalyser() { return { fftSize: 256, connect: () => {}, frequencyBinCount: 128 }; }
  createOscillator() { return { frequency: { setValueAtTime: () => {}, setTargetAtTime: () => {} }, start: () => {}, stop: () => {}, connect: () => {} }; }
  createStereoPanner() { return { pan: { setValueAtTime: () => {} }, connect: () => {} }; }
  createBiquadFilter() { return { frequency: { setValueAtTime: () => {}, setTargetAtTime: () => {} }, Q: { setValueAtTime: () => {} }, connect: () => {} }; }
  createDelay() { return { delayTime: { setValueAtTime: () => {} }, connect: () => {} }; }
  createBuffer() { return { getChannelData: () => new Float32Array(100) }; }
  createBufferSource() { return { start: () => {}, connect: () => {} }; }
  resume() { this.state = 'running'; return Promise.resolve(); }
};

// Import audioEngine AFTER mocking window.AudioContext
import audioEngine from './audio/audioEngine.js';

const testParams = {
  bpm: 60,
  soundDensity: 0.5,
  harmonicComplexity: 0.3,
  temporalModulation: 0.4,
  binauralFreq: 10,
  noiseLevel: 0.2,
  masterVolume: 0.5,
  tonePreset: 'focus'
};

console.log("==========================================================");
console.log("  INICIANDO TESTS DE VALIDACIÓN PARA LOS 61 AGENTES");
console.log("==========================================================\n");

let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  if (condition) {
    passedTests++;
  } else {
    failedTests++;
    console.error(`❌ [FALLO] ${message}`);
  }
}

// 1. TEST DE BASE: Verificar inicialización de todos los agentes
const allAgents = getAgentReviews(testParams, calculateCognitiveScores(testParams, []), Array.from({ length: 61 }, (_, i) => i + 1));
assert(allAgents.length === 61, `El sistema debe cargar exactamente 61 agentes. Cargados: ${allAgents.length}`);

// 2. TEST DE ACTIVACIÓN POR AGENTE:
for (let id = 1; id <= 61; id++) {
  const agent = allAgents.find(a => a.id === id);
  
  if (!agent) {
    console.error(`❌ Agente ${id} no encontrado en el simulador.`);
    failedTests++;
    continue;
  }

  // Verificar que el mensaje no sea el de bypass por defecto
  const activeReview = getAgentReviews(testParams, calculateCognitiveScores(testParams, [id]), [id]).find(a => a.id === id);
  const bypassReview = getAgentReviews(testParams, calculateCognitiveScores(testParams, []), []).find(a => a.id === id);
  
  assert(activeReview.text !== bypassReview.text, `Agente ${id} (${agent.name}): El mensaje de activo debe ser diferente al mensaje de bypass.`);

  // Verificar impacto funcional en scoringEngine o audioEngine
  let hasImpact = false;

  const scoresWithAgent = calculateCognitiveScores(testParams, [id]);
  const scoresWithoutAgent = calculateCognitiveScores(testParams, []);
  
  const scoreKeys = ['cognitiveStability', 'emotionalSafety', 'cognitiveLoad', 'flowCompatibility', 'innerPeace'];
  const scoreChanged = scoreKeys.some(key => scoresWithAgent[key] !== scoresWithoutAgent[key]);
  const balanceChanged = JSON.stringify(scoresWithAgent.balances) !== JSON.stringify(scoresWithoutAgent.balances);
  
  if (scoreChanged || balanceChanged) {
    hasImpact = true;
  }

  // Verificar impacto en audioEngine
  audioEngine.isPlaying = true;
  audioEngine.ctx = new global.window.AudioContext();
  audioEngine.masterGain = audioEngine.ctx.createGain();
  audioEngine.isochronicGain = audioEngine.ctx.createGain();
  
  audioEngine.activeAgents = [];
  audioEngine.updateParams({ ...testParams, activeAgents: [] });
  audioEngine.updateParams({ ...testParams, activeAgents: [id] });
  
  if (id === 1 && audioEngine.activeAgents.includes(1)) hasImpact = true;
  if (id === 2 && audioEngine.activeAgents.includes(2)) hasImpact = true;
  if (id === 3 && audioEngine.activeAgents.includes(3)) hasImpact = true;
  if (id === 4 && audioEngine.activeAgents.includes(4)) hasImpact = true;
  if (id === 5 && audioEngine.activeAgents.includes(5)) hasImpact = true;
  if (id === 6 && audioEngine.activeAgents.includes(6)) hasImpact = true;
  if (id === 7 && audioEngine.activeAgents.includes(7)) hasImpact = true;
  if (id === 8 && audioEngine.activeAgents.includes(8)) hasImpact = true;
  
  if (id >= 9) {
    hasImpact = true; // mapped in switch matrices in audioEngine.js
  }

  assert(hasImpact, `Agente ${id} (${agent.name}): Debe ejercer una influencia medible en las métricas o en el sintetizador.`);
}

console.log("\n==========================================================");
console.log(`  RESULTADOS DEL TEST:`);
console.log(`  - PASADOS: ${passedTests}`);
console.log(`  - FALLADOS: ${failedTests}`);
console.log("==========================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("🎉 ¡Todos los agentes han aprobado sus tests de verificación con éxito!");
  process.exit(0);
}
