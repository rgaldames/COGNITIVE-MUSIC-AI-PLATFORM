import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Play, 
  Square, 
  Brain, 
  Heart, 
  Wind, 
  Activity, 
  Sliders,
  Info,
  CheckSquare,
  MinusSquare,
  Mic,
  Download
} from 'lucide-react';
import './App.css';
import audioEngine from './audio/audioEngine';
import { calculateCognitiveScores } from './engine/scoringEngine';
import { getAgentReviews } from './engine/agentSimulator';

// Preset configurations
const PRESETS = {
  focus: {
    label: "Deep Work / Focus",
    description: "Para tareas de alta demanda atencional",
    bpm: 72,
    soundDensity: 0.5,
    harmonicComplexity: 0.4,
    temporalModulation: 0.3,
    binauralFreq: 14,
    noiseLevel: 0.15,
    tonePreset: 'focus'
  },
  calm: {
    label: "Calm Space / Paz Interior",
    description: "Diseñado para la serenidad y contemplación",
    bpm: 50,
    soundDensity: 0.25,
    harmonicComplexity: 0.2,
    temporalModulation: 0.5,
    binauralFreq: 6,
    noiseLevel: 0.25,
    tonePreset: 'calm'
  },
  adhd: {
    label: "ADHD Support / Estímulo",
    description: "Enmascaramiento y resonancia estocástica",
    bpm: 80,
    soundDensity: 0.7,
    harmonicComplexity: 0.3,
    temporalModulation: 0.6,
    binauralFreq: 12,
    noiseLevel: 0.45,
    tonePreset: 'adhd'
  },
  recovery: {
    label: "Emotional Recovery",
    description: "Alivio del estrés y sobreestimulación",
    bpm: 56,
    soundDensity: 0.35,
    harmonicComplexity: 0.25,
    temporalModulation: 0.4,
    binauralFreq: 8,
    noiseLevel: 0.3,
    tonePreset: 'recovery'
  }
};

const TABS = [
  { id: 'cognitive', label: '🧠 Cognitivos (11)' },
  { id: 'instrument', label: '🎻 Instrumentos (10)' },
  { id: 'genre', label: '🎵 Géneros (10)' },
  { id: 'entrainment', label: '⚡ Entrenamiento (15)' },
  { id: 'soundscape', label: '🍃 Paisajes (15)' }
];

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePreset, setActivePreset] = useState('focus');
  
  // State for all 61 active agents (all active by default)
  const [activeAgents, setActiveAgents] = useState([1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 14, 15, 26, 27, 39, 42, 45, 59, 60, 61]);
  const [activeTab, setActiveTab] = useState('cognitive');
  
  // Synthesizer parameters state
  const [bpm, setBpm] = useState(PRESETS.focus.bpm);
  const [soundDensity, setSoundDensity] = useState(PRESETS.focus.soundDensity);
  const [harmonicComplexity, setHarmonicComplexity] = useState(PRESETS.focus.harmonicComplexity);
  const [temporalModulation, setTemporalModulation] = useState(PRESETS.focus.temporalModulation);
  const [binauralFreq, setBinauralFreq] = useState(PRESETS.focus.binauralFreq);
  const [noiseLevel, setNoiseLevel] = useState(PRESETS.focus.noiseLevel);
  const [masterVolume, setMasterVolume] = useState(0.4);
  const [tonePreset, setTonePreset] = useState(PRESETS.focus.tonePreset);
  
  // UI states
  const [showManifest, setShowManifest] = useState(false);
  
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Recording states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const recordingTimerRef = useRef(null);

  // Grouped active parameters
  const currentParams = useMemo(() => ({
    bpm,
    soundDensity,
    harmonicComplexity,
    temporalModulation,
    binauralFreq,
    noiseLevel,
    tonePreset,
    masterVolume,
    activeAgents
  }), [bpm, soundDensity, harmonicComplexity, temporalModulation, binauralFreq, noiseLevel, tonePreset, masterVolume, activeAgents]);

  // Real-time scores and balance parameters
  const scores = useMemo(() => calculateCognitiveScores(currentParams, activeAgents), [currentParams, activeAgents]);
  
  // Real-time reviews from the 58 specialized agents
  const allReviews = useMemo(() => getAgentReviews(currentParams, scores, activeAgents), [currentParams, scores, activeAgents]);

  // Filter reviews for active tab
  const filteredReviews = useMemo(() => {
    return allReviews.filter(agent => agent.category === activeTab);
  }, [allReviews, activeTab]);

  // Sync React parameters with the Audio Engine
  useEffect(() => {
    audioEngine.updateParams(currentParams);
  }, [currentParams]);

  // Toggle individual agents
  const toggleAgent = (id) => {
    setActiveAgents(prev => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev;
        return prev.filter(a => a !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // Bulk toggles for the active tab group
  const handleBulkToggle = (activate) => {
    const tabAgentIds = allReviews
      .filter(agent => agent.category === activeTab)
      .map(agent => agent.id);

    setActiveAgents(prev => {
      if (activate) {
        // Add all agents in this tab
        const union = new Set([...prev, ...tabAgentIds]);
        return Array.from(union);
      } else {
        // Remove all agents in this tab
        const difference = prev.filter(id => !tabAgentIds.includes(id));
        if (difference.length === 0) return [1]; // Keep at least one active agent
        return difference;
      }
    });
  };

  // Toggle playback handler
  const handlePlayToggle = () => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      audioEngine.start();
      setIsPlaying(true);
    }
  };

  // Load a preset
  const handleLoadPreset = (key) => {
    setActivePreset(key);
    const p = PRESETS[key];
    setBpm(p.bpm);
    setSoundDensity(p.soundDensity);
    setHarmonicComplexity(p.harmonicComplexity);
    setTemporalModulation(p.temporalModulation);
    setBinauralFreq(p.binauralFreq);
    setNoiseLevel(p.noiseLevel);
    setTonePreset(p.tonePreset);
  };

  // --- RECORDING HANDLER ---
  const handleRecordToggle = async () => {
    if (isRecording) {
      // Stop recording and trigger file download
      const result = await audioEngine.stopRecording();
      setIsRecording(false);
      setRecordingTime(0);
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }

      if (result && result.blob) {
        const ext = result.mimeType.includes('mp4') ? 'mp4'
                  : result.mimeType.includes('ogg') ? 'ogg'
                  : 'webm';
        const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
        const url = URL.createObjectURL(result.blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `CognitiveMusic-${timestamp}.${ext}`;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
    } else {
      // Start recording — auto-start playback if not already playing
      if (!isPlaying) {
        audioEngine.start();
        setIsPlaying(true);
      }
      audioEngine.startRecording();
      setIsRecording(true);
      setRecordingTime(0);
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  const formatRecordingTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  // Cleanup recording timer on unmount
  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, []);

  // Canvas visualizer loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const resizeObserver = new ResizeObserver(() => {
      if (canvas) {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      }
    });
    resizeObserver.observe(canvas);

    const analyser = audioEngine.analyser;
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      
      ctx.fillStyle = 'rgba(11, 14, 30, 0.2)';
      ctx.fillRect(0, 0, width, height);

      if (isPlaying && analyser) {
        analyser.getByteTimeDomainData(dataArray);
        
        ctx.lineWidth = 3;
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#818cf8');
        gradient.addColorStop(0.5, '#22d3ee');
        gradient.addColorStop(1, '#34d399');
        ctx.strokeStyle = gradient;
        
        ctx.beginPath();
        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
          x += sliceWidth;
        }

        ctx.lineTo(width, height / 2);
        ctx.stroke();

        // Pulsing circular visualizer
        analyser.getByteFrequencyData(dataArray);
        const energy = dataArray.reduce((acc, val) => acc + val, 0) / bufferLength;
        if (energy > 40) {
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, energy * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34, 211, 238, ${Math.min(0.08, energy / 1000)})`;
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.strokeStyle = 'rgba(99, 102, 241, 0.2)';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationRef.current);
      resizeObserver.disconnect();
    };
  }, [isPlaying]);

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="app-header">
        <div className="brand-section">
          <h1>COGNITIVE MUSIC AI</h1>
          <div className="brand-subtitle">Modular Neuroacoustic Synthesis & Compliance Platform</div>
        </div>
        <button className="manifest-btn" onClick={() => setShowManifest(true)}>
          <Info size={16} />
          Manifiesto del Sistema
        </button>
      </header>

      {/* DASHBOARD BODY */}
      <div className="dashboard-grid">
        {/* LEFT COLUMN: PARAMETERS */}
        <section className="glass-card">
          <h2 className="card-title">
            <Sliders size={20} className="metric-cognitiveStability" />
            Configurador de Parámetros Sonoros
          </h2>

          <div className="controls-layout">
            {/* PRESETS */}
            <div className="preset-selector">
              <span className="preset-label">Pre-calibración Atencional</span>
              <div className="preset-buttons">
                {Object.entries(PRESETS).map(([key, data]) => (
                  <button 
                    key={key} 
                    className={`preset-btn ${activePreset === key ? 'active' : ''}`}
                    onClick={() => handleLoadPreset(key)}
                  >
                    {data.label}
                    <span>{data.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* SLIDERS */}
            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Tempo del Pulso (BPM)</span>
                <span className="slider-value">{bpm} BPM</span>
              </div>
              <input 
                type="range" 
                min="40" 
                max="120" 
                value={bpm} 
                onChange={(e) => { setBpm(parseInt(e.target.value)); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Densidad Sonora (Capas)</span>
                <span className="slider-value">{Math.round(soundDensity * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={soundDensity * 100} 
                onChange={(e) => { setSoundDensity(parseFloat(e.target.value) / 100); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Complejidad Armónica</span>
                <span className="slider-value">{Math.round(harmonicComplexity * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={harmonicComplexity * 100} 
                onChange={(e) => { setHarmonicComplexity(parseFloat(e.target.value) / 100); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Modulación Temporal (LFO Rate)</span>
                <span className="slider-value">{Math.round(temporalModulation * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={temporalModulation * 100} 
                onChange={(e) => { setTemporalModulation(parseFloat(e.target.value) / 100); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Frecuencia Binaural (EEG Entrainment)</span>
                <span className="slider-value">{binauralFreq} Hz ({binauralFreq < 8 ? 'Theta' : binauralFreq <= 12 ? 'Alpha' : 'Beta'})</span>
              </div>
              <input 
                type="range" 
                min="4" 
                max="25" 
                value={binauralFreq} 
                onChange={(e) => { setBinauralFreq(parseInt(e.target.value)); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Enmascaramiento Acústico</span>
                <span className="slider-value">{Math.round(noiseLevel * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={noiseLevel * 100} 
                onChange={(e) => { setNoiseLevel(parseFloat(e.target.value) / 100); setActivePreset(''); }}
                className="slider-input"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span className="slider-label">Volumen Maestro</span>
                <span className="slider-value">{Math.round(masterVolume * 100)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={masterVolume * 100} 
                onChange={(e) => setMasterVolume(parseFloat(e.target.value) / 100)}
                className="slider-input"
              />
            </div>

            {/* PLAYBACK ACTIVATION */}
            <div className="playback-controls">
              <button 
                className={`play-toggle-btn ${isPlaying ? 'playing' : ''}`} 
                onClick={handlePlayToggle}
              >
                {isPlaying ? (
                  <>
                    <Square size={20} fill="white" />
                    Pausar Frecuencia
                  </>
                ) : (
                  <>
                    <Play size={20} fill="white" />
                    Iniciar Flujo Sonoro
                  </>
                )}
              </button>

              {/* RECORDING BUTTON */}
              <button 
                className={`record-toggle-btn ${isRecording ? 'recording' : ''}`}
                onClick={handleRecordToggle}
                title={isRecording ? 'Detener grabación y descargar archivo' : 'Grabar el flujo sonoro actual'}
              >
                {isRecording ? (
                  <>
                    <Square size={14} fill="white" />
                    <span className="rec-indicator">⏺</span>
                    Detener & Descargar ({formatRecordingTime(recordingTime)})
                  </>
                ) : (
                  <>
                    <Mic size={18} />
                    Grabar Sonido
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: COGNITIVE METRICS */}
        <section className="glass-card metrics-section">
          <h2 className="card-title">
            <Activity size={20} className="metric-flowCompatibility" />
            Motor de Generación Sonora - Índices Cognitivos
          </h2>

          {/* VISUALIZER CANVAS */}
          <div className="visualizer-container">
            <canvas ref={canvasRef} className="visualizer-canvas"></canvas>
            {!isPlaying && <div className="visualizer-status">Sintetizador en Reposo</div>}
            {isPlaying && <div className="visualizer-status" style={{ color: 'var(--accent-cyan)' }}>Modulación en Tiempo Real</div>}
          </div>

          {/* COGNITIVE METRICS PROGRESS BARS */}
          <div className="metrics-grid">
            <div className={`metric-card metric-cognitiveStability ${scores.cognitiveStability === null ? 'inactive' : ''}`}>
              <div className="metric-name">Cognitive Stability Score</div>
              <div className="metric-value">{scores.cognitiveStability !== null ? `${scores.cognitiveStability}%` : 'N/A'}</div>
              <div className="metric-progress-container">
                <div className="metric-progress-bar" style={{ width: `${scores.cognitiveStability || 0}%` }}></div>
              </div>
            </div>

            <div className={`metric-card metric-emotionalSafety ${scores.emotionalSafety === null ? 'inactive' : ''}`}>
              <div className="metric-name">Emotional Safety Score</div>
              <div className="metric-value">{scores.emotionalSafety !== null ? `${scores.emotionalSafety}%` : 'N/A'}</div>
              <div className="metric-progress-container">
                <div className="metric-progress-bar" style={{ width: `${scores.emotionalSafety || 0}%` }}></div>
              </div>
            </div>

            <div className={`metric-card metric-cognitiveLoad ${scores.cognitiveLoad === null ? 'inactive' : ''}`}>
              <div className="metric-name">Cognitive Load Score</div>
              <div className="metric-value">{scores.cognitiveLoad !== null ? `${scores.cognitiveLoad}%` : 'N/A'}</div>
              <div className="metric-progress-container">
                <div className="metric-progress-bar" style={{ width: `${scores.cognitiveLoad || 0}%` }}></div>
              </div>
            </div>

            <div className={`metric-card metric-flowCompatibility ${scores.flowCompatibility === null ? 'inactive' : ''}`}>
              <div className="metric-name">Flow Compatibility Index</div>
              <div className="metric-value">{scores.flowCompatibility !== null ? `${scores.flowCompatibility}%` : 'N/A'}</div>
              <div className="metric-progress-container">
                <div className="metric-progress-bar" style={{ width: `${scores.flowCompatibility || 0}%` }}></div>
              </div>
            </div>

            <div className={`metric-card metric-innerPeace ${scores.innerPeace === null ? 'inactive' : ''}`} style={{ gridColumn: 'span 2' }}>
              <div className="metric-name">Inner Peace Index</div>
              <div className="metric-value">{scores.innerPeace !== null ? `${scores.innerPeace}%` : 'N/A'}</div>
              <div className="metric-progress-container">
                <div className="metric-progress-bar" style={{ width: `${scores.innerPeace || 0}%` }}></div>
              </div>
            </div>
          </div>

          {/* COMPOSITION BALANCE STATS */}
          <div style={{ marginTop: '1rem' }}>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              Reglas de Composición - Equilibrios Estructurales
            </h3>
            
            <div className="balances-panel">
              <div className="balance-item">
                <div className="balance-labels">
                  <span>Previsibilidad</span>
                  <span>Novedad</span>
                </div>
                <div className="balance-slider-track">
                  <div className="balance-slider-fill" style={{ width: `${scores.balances.novelty}%` }}></div>
                </div>
              </div>

              <div className="balance-item">
                <div className="balance-labels">
                  <span>Simplicidad</span>
                  <span>Complejidad</span>
                </div>
                <div className="balance-slider-track">
                  <div className="balance-slider-fill" style={{ width: `${scores.balances.complexity}%` }}></div>
                </div>
              </div>

              <div className="balance-item">
                <div className="balance-labels">
                  <span>Serenidad</span>
                  <span>Energía</span>
                </div>
                <div className="balance-slider-track">
                  <div className="balance-slider-fill" style={{ width: `${scores.balances.energy}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM SECTION: 58 AGENTS ROUTER HUB WITH CATEGORY TABS */}
        <section className="glass-card agents-card">
          <div className="tab-bar-container">
            <div className="tab-buttons">
              {TABS.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="bulk-actions">
              <button className="bulk-btn" onClick={() => handleBulkToggle(true)}>
                <CheckSquare size={12} style={{ marginRight: '4px', display: 'inline' }} />
                Activar Todos
              </button>
              <button className="bulk-btn" onClick={() => handleBulkToggle(false)}>
                <MinusSquare size={12} style={{ marginRight: '4px', display: 'inline' }} />
                Desactivar Todos
              </button>
            </div>
          </div>
          
          <div className="agents-grid">
            {filteredReviews.map((agent) => (
              <div 
                key={agent.id} 
                className={`agent-bubble ${!agent.isActive ? 'inactive' : ''}`}
                onClick={() => toggleAgent(agent.id)}
                title={agent.isActive ? "Haz click para desactivar agente" : "Haz click para activar agente"}
              >
                <div className="agent-header">
                  <div className="agent-avatar">{agent.avatar}</div>
                  <div className="agent-identity">
                    <span className="agent-name">{agent.name}</span>
                    <span className="agent-role">{agent.role}</span>
                  </div>
                </div>
                
                <p className="agent-feedback">"{agent.text}"</p>
                
                <div className="agent-badge-row">
                  {agent.classification ? (
                    <span className="agent-classification">{agent.classification}</span>
                  ) : (
                    <span></span>
                  )}
                  <span className={`agent-status ${!agent.isActive ? 'alert' : agent.approved ? 'approved' : 'alert'}`}>
                    {agent.isActive ? (agent.approved ? 'Activo' : 'Ajuste Requerido') : 'Desactivado'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* MANIFESTO MODAL */}
      {showManifest && (
        <div className="modal-overlay" onClick={() => setShowManifest(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowManifest(false)}>×</button>
            <div className="manifesto-title">Manifiesto del Sistema</div>
            <div className="manifesto-text">
              <p>La música no es una herramienta para forzar el cerebro. Es una tecnología humana para crear condiciones favorables para pensar, aprender, crear, descansar y vivir con mayor equilibrio.</p>
              
              <div className="manifesto-highlight">
                "La paz interior es una métrica tan importante como la concentración. La serenidad es tan importante como el rendimiento. El bienestar es tan importante como la productividad."
              </div>

              <p><strong>Límites Científicos y Cumplimiento de Ética:</strong></p>
              <ul>
                <li>El sistema NO realiza afirmaciones médicas.</li>
                <li>El sistema NO promete resultados garantizados ni curar, tratar o diagnosticar enfermedades.</li>
                <li>Todas las recomendaciones permanecen rigurosamente dentro de los límites de la evidencia científica disponible en neurociencia cognitiva y psicología experimental.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
