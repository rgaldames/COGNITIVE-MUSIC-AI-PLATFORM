// Cognitive Music AI Platform - Scoring Engine (58 Agents Edition)
// Calculates the 5 core cognitive metrics with parameters adjusted by all 58 agents

export function calculateCognitiveScores(params, activeAgents = []) {
  const {
    bpm,
    soundDensity,
    harmonicComplexity,
    temporalModulation,
    binauralFreq,
    noiseLevel,
    tonePreset
  } = params;

  // Helper normalizers
  const normBpm = Math.min(Math.max((bpm - 40) / 80, 0), 1);
  
  // 1. COGNITIVE STABILITY SCORE (Agent 2 evaluate)
  let stability = 80;
  if (activeAgents.includes(2)) {
    stability -= Math.abs(soundDensity - 0.5) * 30;
    stability -= harmonicComplexity * 25;
    
    // Original Agent 1 modifier
    if (activeAgents.includes(1) && binauralFreq >= 8 && binauralFreq <= 18) {
      stability += 15;
    }
    
    // Preset modifiers
    if (tonePreset === 'focus' || tonePreset === 'adhd') stability += 8;
    
    // --- 50 Agents Modifiers ---
    if (activeAgents.includes(11)) stability += 5; // Handpan Zen focus
    if (activeAgents.includes(24)) stability += 10; // Minimalism focus
    if (activeAgents.includes(29) || activeAgents.includes(40)) stability += 8; // Isochronic focus
    if (activeAgents.includes(36)) stability += 5; // White noise masking
    if (activeAgents.includes(45)) stability += 4; // Ocean wave breathing sync
    
    stability = Math.min(Math.max(Math.round(stability), 10), 100);
  } else {
    stability = null;
  }

  // 2. EMOTIONAL SAFETY SCORE (Agent 4 evaluate)
  let safety = 90;
  if (activeAgents.includes(4)) {
    safety -= normBpm * 25;
    safety -= harmonicComplexity * 30;
    if (activeAgents.includes(3)) {
      safety -= Math.abs(noiseLevel - 0.25) * 15;
    }
    if (tonePreset === 'calm' || tonePreset === 'recovery') safety += 10;
    
    // --- 50 Agents Modifiers ---
    if (activeAgents.includes(9)) safety += 8;  // Rhodes warmth comfort
    if (activeAgents.includes(10)) safety += 8; // Harp comfort
    if (activeAgents.includes(13)) safety += 5; // Tibetan bowls relaxation
    if (activeAgents.includes(19)) safety += 10; // Ambient drone serenity
    if (activeAgents.includes(31)) safety += 6;  // Solfeggio 432Hz comfort
    if (activeAgents.includes(44)) safety += 5;  // Rain shower calming
    if (activeAgents.includes(28)) safety -= 15; // Cyberpunk high excitement penalty
    
    safety = Math.min(Math.max(Math.round(safety), 10), 100);
  } else {
    safety = null;
  }

  // 3. COGNITIVE LOAD SCORE (Agent 2/4 evaluates)
  let load = 10;
  if (activeAgents.includes(2) || activeAgents.includes(4)) {
    load += normBpm * 25;
    if (activeAgents.includes(6)) load += soundDensity * 30;
    load += harmonicComplexity * 35;
    load += temporalModulation * 15;
    if (activeAgents.includes(3) && noiseLevel > 0.6) load += 15;
    
    // --- 50 Agents Modifiers ---
    if (activeAgents.includes(19)) load -= 15; // Ambient drone reduces load
    if (activeAgents.includes(24)) load -= 10; // Minimalism reduces load
    if (activeAgents.includes(28)) load += 20; // Cyberpunk increases load
    if (activeAgents.includes(17)) load += 8;  // Chimes add processing load
    if (activeAgents.includes(48)) load += 6;  // Library murmur adds load
    if (activeAgents.includes(56)) load -= 12; // Underwater low-pass decreases load
    
    load = Math.min(Math.max(Math.round(load), 5), 100);
  } else {
    load = null;
  }

  // 4. FLOW COMPATIBILITY INDEX (Agent 6 evaluates)
  let flow = 60;
  if (activeAgents.includes(6)) {
    flow += (0.5 - Math.abs(soundDensity - 0.6)) * 30;
    const bpmDist = Math.abs(bpm - 70);
    flow -= Math.min(bpmDist * 0.5, 25);
    if (activeAgents.includes(1) && binauralFreq >= 10 && binauralFreq <= 14) {
      flow += 15;
    }
    if (tonePreset === 'focus') flow += 10;
    
    // --- 50 Agents Modifiers ---
    if (activeAgents.includes(20)) flow += 6;  // Lo-Fi Focus rhythms
    if (activeAgents.includes(24)) flow += 10; // Minimalism loops
    if (activeAgents.includes(25)) flow += 8;  // Deep techno pulse focus
    if (activeAgents.includes(33)) flow += 12; // Gamma 40Hz focus
    if (activeAgents.includes(42)) flow += 5;  // Compressor stability
    
    flow = Math.min(Math.max(Math.round(flow), 10), 100);
  } else {
    flow = null;
  }

  // 5. INNER PEACE INDEX (Agent 4/6/8 evaluates)
  let peace = 85;
  if (activeAgents.includes(4) || activeAgents.includes(6)) {
    peace -= normBpm * 40;
    if (activeAgents.includes(6)) peace -= soundDensity * 25;
    peace -= harmonicComplexity * 20;
    peace += (0.5 - Math.abs(temporalModulation - 0.3)) * 10;
    if (tonePreset === 'calm' || tonePreset === 'recovery') peace += 15;
    
    // --- 50 Agents Modifiers ---
    if (activeAgents.includes(13)) peace += 8;  // Bowls peace
    if (activeAgents.includes(19)) peace += 12; // Ambient drone peace
    if (activeAgents.includes(34)) peace += 10; // Delta sleep induction
    if (activeAgents.includes(45)) peace += 8;  // Ocean waves calming
    if (activeAgents.includes(53)) peace += 5;  // Cave reverberation space
    if (activeAgents.includes(25)) peace -= 15; // Techno pulse penalty
    
    peace = Math.min(Math.max(Math.round(peace), 5), 100);
  } else {
    peace = null;
  }

  // 6. COMPOSITION BALANCE CHECK (Calculates novelty/predictability ratios modified by agents)
  let noveltyFactor = harmonicComplexity * 40 + (activeAgents.includes(6) ? soundDensity * 40 : 0) + temporalModulation * 20;
  if (activeAgents.includes(24)) noveltyFactor *= 0.6; // Minimalism decreases novelty
  if (activeAgents.includes(14)) noveltyFactor *= 1.3; // Creative thinking increases novelty
  
  const novelty = Math.min(Math.max(Math.round(noveltyFactor), 5), 95);
  const predictability = Math.round(100 - novelty);
  
  let complexityFactor = harmonicComplexity * 60 + (activeAgents.includes(6) ? soundDensity * 40 : 0);
  if (activeAgents.includes(56)) complexityFactor *= 0.5; // Underwater cuts complexity
  const complexity = Math.min(Math.max(Math.round(complexityFactor), 5), 95);
  const simplicity = Math.round(100 - complexity);
  
  let energyFactor = normBpm * 50 + (activeAgents.includes(6) ? soundDensity * 30 : 0) + harmonicComplexity * 20;
  if (activeAgents.includes(19)) energyFactor *= 0.4; // Ambient drone cuts energy
  if (activeAgents.includes(28)) energyFactor *= 1.4; // Cyberpunk increases energy
  const energy = Math.min(Math.max(Math.round(energyFactor), 5), 95);
  const serenity = Math.round(100 - energy);

  return {
    cognitiveStability: stability,
    emotionalSafety: safety,
    cognitiveLoad: load,
    flowCompatibility: flow,
    innerPeace: peace,
    balances: {
      novelty,
      predictability,
      complexity,
      simplicity,
      energy,
      serenity
    }
  };
}
