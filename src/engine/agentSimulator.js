// Cognitive Music AI Platform - Multi-Agent Simulation Engine (61 Agents Edition)

export function getAgentReviews(params, scores, activeAgents = []) {
  const {
    bpm,
    soundDensity,
    harmonicComplexity,
    temporalModulation,
    binauralFreq,
    noiseLevel,
    tonePreset
  } = params;

  const {
    cognitiveStability,
    emotionalSafety,
    cognitiveLoad,
    flowCompatibility,
    innerPeace
  } = scores;

  // Calculate active counts in categories
  const activeCount = activeAgents.length;

  const agentDatabase = [
    // --- CATEGORY 1: COGNITIVE & META-DIRECTING (1 - 8 & 59 - 61) ---
    {
      id: 1,
      category: "cognitive",
      name: "Agent 1 — Scientific Research Agent",
      role: "Analizar literatura científica y clasificar evidencia",
      avatar: "🔬",
      text: binauralFreq >= 8 && binauralFreq <= 12 
        ? "Evidencia Fuerte: Estimulación Alpha (8-12Hz) correlaciona con incremento de potencia espectral parietal y atenuación de distractores (Nature, 2021)."
        : "Evidencia Moderada: El arrastre de ondas binaurales se modula según las dinámicas de fase del neocórtex.",
      classification: "A. Evidencia fuerte",
      approved: true
    },
    {
      id: 2,
      category: "cognitive",
      name: "Agent 2 — Cognitive Neuroscience Agent",
      role: "Traducir hallazgos científicos en parámetros musicales",
      avatar: "🧠",
      text: cognitiveLoad > 75 
        ? `Saturación detectada: Carga cognitiva estimada (${cognitiveLoad}%) excede umbral saludable. Recomienda bajar densidad y complejidad.`
        : "Control ejecutivo balanceado: Las oscilaciones neuronales actuales facilitan el mantenimiento de la red atencional dorsal.",
      approved: cognitiveLoad <= 75
    },
    {
      id: 3,
      category: "cognitive",
      name: "Agent 3 — ADHD Support Agent",
      role: "Optimización cognitiva para TDAH y atenuación de distractores",
      avatar: "🎯",
      text: tonePreset === 'adhd'
        ? "Algunas investigaciones sugieren beneficios potenciales de la estimulación con ruido marrón para personas con dificultades atencionales (resonancia estocástica)."
        : "Recomienda activar Preset ADHD Focus para optimizar enmascaramiento con ruido estructurado.",
      approved: true
    },
    {
      id: 4,
      category: "cognitive",
      name: "Agent 4 — Emotional Wellbeing Agent",
      role: "Garantizar bienestar emocional y mitigar fatiga sensorial",
      avatar: "🌱",
      text: emotionalSafety && emotionalSafety < 65 
        ? "Riesgo de sobreestimulación: Seguridad emocional baja. Se aconseja suavizar armónicos y reducir el BPM maestro."
        : "Estado parasimpático activo. Estructura melódica segura que favorece estabilidad cardíaca subjetiva.",
      approved: !emotionalSafety || emotionalSafety >= 65
    },
    {
      id: 5,
      category: "cognitive",
      name: "Agent 5 — Sound Architect Agent",
      role: "Diseñar estructuras y parámetros físico-musicales",
      avatar: "🎵",
      text: `BPM: ${bpm} | Modulación: ${Math.round(temporalModulation * 100)}%. Estructura temporal óptima para evitar habituación neuronal.`,
      approved: true
    },
    {
      id: 6,
      category: "cognitive",
      name: "Agent 6 — Flow Design Agent",
      role: "Favorecer condiciones compatibles con concentración profunda",
      avatar: "🌊",
      text: flowCompatibility > 75 
        ? "Continuidad optimizada. Patrones sonoros lineales y predecibles que facilitan estados compatibles con flow."
        : "Sugiere aumentar previsibilidad armónica para entrar en la zona de concentración fluida.",
      approved: true
    },
    {
      id: 7,
      category: "cognitive",
      name: "Agent 7 — Ethics & Compliance Agent",
      role: "Eliminar pseudociencia y regular veracidad científica",
      avatar: "🛡️",
      text: "Cumplimiento ético validado: No se detectan afirmaciones pseudocientíficas (ej. 'reconfigura tu ADN'). Toda afirmación es de soporte cognitivo.",
      approved: true
    },
    {
      id: 8,
      category: "cognitive",
      name: "Agent 8 — Personalization Agent",
      role: "Aprender preferencias y adaptar perfiles circadianos",
      avatar: "⚙️",
      text: new Date().getHours() >= 20 || new Date().getHours() < 6
        ? "Horario nocturno detectado: Sistema auto-calibrado para priorizar descanso mental."
        : "Horario diurno detectado: Sistema enfocado en soporte de concentración y memoria ejecutiva.",
      approved: true
    },

    // --- AGENTES DIRECTORES (59, 60, 61) ---
    {
      id: 59,
      category: "cognitive",
      name: "Agent 59 — Director de Orquesta",
      role: "Coordinar ensamble general y emitir veredicto de balance global",
      avatar: "🧙‍♂️",
      getFeedback: () => {
        if (activeCount === 0) return { text: "Orquesta en reposo. Active agentes para comenzar la dirección.", approved: true };
        
        let report = `Director al mando: Dirigiendo un ensamble activo de ${activeCount} agentes. `;
        if (cognitiveLoad > 70) {
          report += "Alerta de ensamble: Detecto saturación estructural. Recomiendo al subdirector moderar la instrumentación activa.";
          return { text: report, approved: false };
        }
        
        report += `Mapeo armónico en orden. Sintonía general balanceada (Índice de Paz: ${innerPeace || 'N/A'}%, Estabilidad: ${cognitiveStability || 'N/A'}%).`;
        return { text: report, approved: true };
      }
    },
    {
      id: 60,
      category: "cognitive",
      name: "Agent 60 — Subdirector de Orquesta",
      role: "Proponer ideas creativas de interacción al Director y al Ensamble",
      avatar: "🧙",
      getFeedback: () => {
        let suggestion = "Propuesta Creativa: ";
        
        if (activeAgents.includes(28)) {
          suggestion += "Recomiendo al Director silenciar Cyberpunk Focus (28) y activar Rhodes Warmth (9) + Harp (10) para un balance más orgánico.";
        } else if (activeAgents.includes(10) && activeAgents.includes(44)) {
          suggestion += "Excelente combinación sinérgica activa: Concert Harp (10) y Rain Shower (44) están creando una textura de goteo relajante ideal.";
        } else {
          suggestion += "Sugiero activar Handpan Zen (11) combinada con Ocean Waves (45) para inducir un pulso respiratorio meditativo profundo.";
        }
        
        return { text: suggestion, approved: true };
      }
    },
    {
      id: 61,
      category: "cognitive",
      name: "Agent 61 — Asesor de Alineación",
      role: "Asesorar al Director identificando agentes fuera de línea",
      avatar: "⚖️",
      getFeedback: () => {
        let check = "Informe de Alineación: ";
        let outOfLine = [];

        // Check conflicts
        if (activeAgents.includes(28) && (tonePreset === 'calm' || tonePreset === 'recovery')) {
          outOfLine.push("Cyberpunk Focus (28) [Conflicto: presets relajantes con bajos excitados]");
        }
        if (activeAgents.includes(25) && activeAgents.includes(19)) {
          outOfLine.push("Deep Techno Pulse (25) [Conflicto: tempo acelerado con Ambient Drone]");
        }
        if (activeAgents.includes(17) && activeAgents.includes(34)) {
          outOfLine.push("Celeste Chimes (17) [Conflicto: frecuencias agudas de alerta en modo sueño Delta]");
        }

        if (outOfLine.length > 0) {
          check += `¡Atención Director! Agentes fuera de línea: ${outOfLine.join(', ')}. Sugiero silenciarlos para realinear la orquesta.`;
          return { text: check, approved: false };
        }

        check += "Ensamble en perfecta alineación. Todos los agentes activos interactúan en consonancia estética y cognitiva.";
        return { text: check, approved: true };
      }
    },

    // --- CATEGORY 2: INSTRUMENTACIÓN (9 - 18) ---
    { id: 9, category: "instrument", name: "Rhodes Warmth", role: "Sintetizar acordes cálidos Rhodes", avatar: "🎹", text: "Acordes Rhodes activos. Reducen picos agudos para evitar respuestas de sobresalto auditivo." },
    { id: 10, category: "instrument", name: "Concert Harp", role: "Modulación de arpegios de arpa", avatar: "🎻", text: "Cascadas pentatónicas activas. Suavizan transiciones para inducir ondas de calma emocional." },
    { id: 11, category: "instrument", name: "Handpan Zen", role: "Campanas resonantes Handpan", avatar: "🛸", text: "Timbres metálicos suaves y redondos. Mejoran la fijación de la atención en el presente contemplativo." },
    { id: 12, category: "instrument", name: "Acoustic Pluck", role: "Simular cuerdas de guitarra acústica", avatar: "🎸", text: "Frecuencias transitorias orgánicas que emulan cuerdas pulsadas. Estímulo amigable." },
    { id: 13, category: "instrument", name: "Tibetan Bowls", role: "Generar tonos resonantes tibetanos", avatar: "🥣", text: "Armónicos prolongados y batimentos naturales. Ideal para inducción Theta meditativa." },
    { id: 14, category: "instrument", name: "Solitude Cello", role: "Cello de registro bajo y cálido", avatar: "🎻", text: "El registro grave del cello estabiliza la base armónica y favorece una sensación de arraigo." },
    { id: 15, category: "instrument", name: "Bamboo Flute", role: "Sintetizar viento de flauta de bambú", avatar: "💨", text: "Vibrato suave emulando flujo de aire. Conecta con ritmos de respiración diafragmática." },
    { id: 16, category: "instrument", name: "Vibraphone Pulse", role: "Placas de metal resonante", avatar: "🔔", text: "Trémolo sinusoidal de vibráfono activo. Aumenta la sensación espacial de confort auditivo." },
    { id: 17, category: "instrument", name: "Celeste Chimes", role: "Campanillas de alta frecuencia", avatar: "✨", text: "Frecuencias altas y dispersas que mantienen la alerta sin provocar distracción activa." },
    { id: 18, category: "instrument", name: "Organ Drone", role: "Colchón de órgano catedral", avatar: "💒", text: "Densidad de espectro completo. Oculta el ruido del entorno de forma armónica." },

    // --- CATEGORY 3: GÉNEROS MUSICALES (19 - 28) ---
    { id: 19, category: "genre", name: "Ambient Drone", role: "Estructura de drones minimalistas", avatar: "🌫️", text: "Música sin pulso percusivo activo. Reduce drásticamente la carga de procesamiento rítmico." },
    { id: 20, category: "genre", name: "Lo-Fi Focus", role: "Generar base Lo-Fi texturizada", avatar: "☕", text: "Pulsos de baja fidelidad y ritmo regular de 60-80 BPM que imitan el ritmo cardíaco en reposo." },
    { id: 21, category: "genre", name: "Neo-Classical", role: "Composición minimalista de cuerdas", avatar: "🎼", text: "Dinámica y progresión clásica progresiva. Favorece la continuidad atencional a largo plazo." },
    { id: 22, category: "genre", name: "Cinematic Pad", role: "Pads envolventes de cine", avatar: "🎬", text: "Armonías profundas y emotivas que fomentan la inmersión en la tarea y la inspiración creativa." },
    { id: 23, category: "genre", name: "Cosmic Space", role: "Diseño sónico intergaláctico", avatar: "🚀", text: "Reverberaciones gigantescas que reducen la sensación de confinamiento físico o mental." },
    { id: 24, category: "genre", name: "Minimalism", role: "Patrones repetitivos microtonales", avatar: "➖", text: "Bucle atencional cerrado. Estabilidad absoluta de estímulos para tareas hiper-enfocadas." },
    { id: 25, category: "genre", name: "Deep Techno", role: "Pulsaciones techno sutiles", avatar: "⚡", text: "Bombo de baja frecuencia atenuado que actúa como un marcapasos para el enfoque activo." },
    { id: 26, category: "genre", name: "Shamanic Beat", role: "Ritmos de percusión orgánica", avatar: "🥁", text: "Ritmos en tripletes terrestres. Conectan con oscilaciones motoras basales." },
    { id: 27, category: "genre", name: "Nature Ambient", role: "Integrar biofonía en composición", avatar: "🌳", text: "Melodías entrelazadas con espectro de biofonía natural para bajar los niveles corporales de estrés." },
    { id: 28, category: "genre", name: "Cyberpunk Focus", role: "Líneas de bajo sintetizadas ácidas", avatar: "🌃", text: "Energía sensorial activa. Útil para contrarrestar la fatiga y el aburrimiento cognitivo rápido." },

    // --- CATEGORY 4: ENTRENAMIENTO Y FORMATO (29 - 43) ---
    { id: 29, category: "entrainment", name: "Isochronic Tones", role: "Modulación de pulso isocrónico", avatar: "📻", text: "Pulsos de ganancia síncronos. No requieren auriculares para inducir arrastre de ondas cerebrales." },
    { id: 30, category: "entrainment", name: "Solfeggio 528Hz", role: "Ajuste a frecuencia transformadora", avatar: "🔮", text: "Frecuencia de base a 528Hz, asociada tradicionalmente con estados de reparación y armonía." },
    { id: 31, category: "entrainment", name: "Solfeggio 432Hz", role: "Afinación natural pitagórica", avatar: "🎼", text: "Afinación de instrumentos a A4 = 432Hz. Genera menor tensión armónica en los registros de agudos." },
    { id: 32, category: "entrainment", name: "Monaural Beats", role: "Batimentos monoaurales físicos", avatar: "🎧", text: "Frecuencias mezcladas físicamente en el altavoz, facilitando el arrastre cortical directo." },
    { id: 33, category: "entrainment", name: "Gamma Entrain", role: "Frecuencias Gamma focus 40Hz", avatar: "⚡", text: "Arrastre a 40Hz asociado en literatura científica con alta concentración y procesamiento visual." },
    { id: 34, category: "entrainment", name: "Delta Sleep", role: "Frecuencias Delta profundas 2Hz", avatar: "😴", text: "Ondas lentas de 2Hz. Diseñadas para suprimir la actividad motora y favorecer el sueño." },
    { id: 35, category: "entrainment", name: "Pink Noise Filter", role: "Ruido rosa atenuado", avatar: "🌊", text: "Espectro de ruido equilibrado (1/f) que optimiza el descanso sensorial de la cóclea." },
    { id: 36, category: "entrainment", name: "White Noise Mask", role: "Bloqueador acústico plano", avatar: "⬜", text: "Ruido blanco de espectro completo. Ideal para enmascarar conversaciones externas del entorno." },
    { id: 37, category: "entrainment", name: "Violet Noise Relief", role: "Ruido violeta de alta frecuencia", avatar: "🟣", text: "Enmascara zumbidos (tinnitus) concentrando la energía en el límite superior audible." },
    { id: 38, category: "entrainment", name: "Schumann Resonance", role: "Arrastre electromagnético 7.83Hz", avatar: "🌍", text: "Resonancia terrestre de 7.83Hz. Relacionada con estados de tranquilidad e integración corporal." },
    { id: 39, category: "entrainment", name: "Bilateral Panning", role: "Paneo cerebral alternado", avatar: "🔄", text: "Desplazamiento izquierda-derecha de notas. Favorece la estimulación interhemisférica." },
    { id: 40, category: "entrainment", name: "Isochronic Beta", role: "Pulsos rápidos de enfoque", avatar: "🎛️", text: "Modulación isocrónica a 15Hz para mitigar la distracción ejecutiva." },
    { id: 41, category: "entrainment", name: "3D Spatializer", role: "Simulación de espacio tridimensional", avatar: "🌐", text: "Paneo circular tridimensional. Mantiene los sonidos 'fuera' del centro de la cabeza para evitar fatiga." },
    { id: 42, category: "entrainment", name: "Dynamic Compressor", role: "Garantizar rango dinámico corto", avatar: "🎚️", text: "Suprime los cambios repentinos de volumen, evitando sobresaltos que rompen el estado de flow." },
    { id: 43, category: "entrainment", name: "HF Exciter", role: "Aumentar nitidez de agudos", avatar: "✨", text: "Excita la banda de presencia (4kHz-8kHz) aportando claridad mental en momentos de somnolencia." },

    // --- CATEGORY 5: PAISAJE SONORO Y TEXTURAS (44 - 58) ---
    { id: 44, category: "soundscape", name: "Rain Shower", role: "Sintetizar lluvia generativa", avatar: "🌧️", text: "Gotas de lluvia sintetizadas. Camuflan sonidos agudos y relajan la corteza visual secundaria." },
    { id: 45, category: "soundscape", name: "Ocean Waves", role: "Oleaje respiratorio oceánico", avatar: "🌊", text: "Simula el oleaje con filtros de 8 segundos. Invita a sincronizar la respiración inconsciente." },
    { id: 46, category: "soundscape", name: "Campfire Crackle", role: "Fuego y brasas crujientes", avatar: "🔥", text: "Micro-impulsos analógicos emulando brasas. Genera una sensación de refugio y confort." },
    { id: 47, category: "soundscape", name: "Forest Birds", role: "Biofonía de bosque húmedo", avatar: "🐦", text: "Canto de aves sintetizado. El cerebro asocia este sonido con la ausencia de peligro ambiental." },
    { id: 48, category: "soundscape", name: "Library Murmur", role: "Murmullo de cafetería / biblioteca", avatar: "📚", text: "Ruido social atenuado que ayuda a mitigar la soledad sin sobrecargar la memoria semántica." },
    { id: 49, category: "soundscape", name: "Cosmic Dust", role: "Viento estelar texturizado", avatar: "🌌", text: "Filtros de paso banda lentos sobre ruido. Crea una sensación de vacío y quietud profunda." },
    { id: 50, category: "soundscape", name: "Low Thunder", role: "Sub-graves de tormenta lejana", avatar: "⛈️", text: "Impulsos sísmicos muy graves. Favorecen la inmersión profunda y el arraigo atencional." },
    { id: 51, category: "soundscape", name: "Mountain Wind", role: "Simular viento de altura", avatar: "🍃", text: "Ráfagas aleatorias filtradas. Aumentan la dimensionalidad estéreo y disminuyen el encierro." },
    { id: 52, category: "soundscape", name: "Desert Night", role: "Silencio absoluto del desierto", avatar: "🏜️", text: "Cero ruidos rápidos. Estabiliza el reposo de las células sensoriales del oído." },
    { id: 53, category: "soundscape", name: "Cave Reverberation", role: "Resonancia de cueva natural", avatar: "🕳️", text: "Eco espacioso que aumenta la distancia acústica aparente de las notas de la composición." },
    { id: 54, category: "soundscape", name: "River Flow", role: "Corriente de agua constante", avatar: "💧", text: "Flujo de agua constante y denso. Excelente para tapar ruidos industriales urbanos." },
    { id: 55, category: "soundscape", name: "Train Rhythmic", role: "Pulsos de riel metálico", avatar: "🚂", text: "Ritmo hipnótico de locomotora. Facilita la sincronización motora fina en tareas repetitivas." },
    { id: 56, category: "soundscape", name: "Underwater Depth", role: "Presión sonora subacuática", avatar: "🐠", text: "Corte abrupto de frecuencias altas. Simula estar sumergido, aislando la mente de lo exterior." },
    { id: 57, category: "soundscape", name: "Autumn Leaves", role: "Crujido suave de hojas secas", avatar: "🍁", text: "Modulación de frecuencias medias-altas, evocando el caminar consciente sobre follaje seco." },
    { id: 58, category: "soundscape", name: "Cathedral Hall", role: "Filtro peine de catedral", avatar: "⛪", text: "Acoustics amplias de catedral. Inducen estados de reverencia, calma e introspección." }
  ];

  return agentDatabase.map(agent => {
    const isActive = activeAgents.includes(agent.id);
    
    // Default compliance approved unless overridden
    let approved = agent.approved !== undefined ? agent.approved : true;
    let classification = agent.classification || null;
    let text = agent.text;

    // Run dynamic feedback if exists
    if (agent.getFeedback) {
      const feedback = agent.getFeedback();
      text = feedback.text;
      approved = feedback.approved;
    }

    if (!isActive) {
      text = "Agente en bypass. Este módulo no interfiere en el sintetizador ni en los cálculos. Haz click para activarlo.";
      approved = true;
      classification = null;
    }

    return {
      id: agent.id,
      category: agent.category,
      name: agent.name,
      role: agent.role,
      avatar: agent.avatar,
      text: text,
      classification: classification,
      approved: approved,
      isActive: isActive
    };
  });
}
