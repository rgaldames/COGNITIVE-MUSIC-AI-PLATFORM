# 🧠 COGNITIVE MUSIC AI PLATFORM

**Plataforma de Síntesis Neuroacústica Modular y Cumplimiento Cognitivo**

[![React](https://img.shields.io/badge/React-19.2.6-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0.12-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Native-ff69b4?style=for-the-badge)](https://developer.mozilla.org/es/docs/Web/API/Web_Audio_API)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](https://opensource.org/licenses/MIT)

> 🌟 **Proyecto de Portafolio:** Este proyecto demuestra habilidades avanzadas en síntesis de audio en tiempo real con Web Audio API, arquitectura multi-agente, optimización de renderizado con React 19 y Canvas 2D, así como diseño de interfaces inmersivas con estética premium (Glassmorphism).

> *"La música no es una herramienta para forzar el cerebro. Es una tecnología humana para crear condiciones favorables para pensar, aprender, crear, descansar y vivir con mayor equilibrio."*

---

## 📋 Descripción General

**Cognitive Music AI Platform** es una aplicación web de síntesis de audio generativo en tiempo real, diseñada para crear paisajes sonoros cognitivamente optimizados mediante un sistema de **61 agentes inteligentes especializados**. Cada agente representa un módulo funcional que influye en la generación de sonido, la evaluación de métricas cognitivas, o ambas simultáneamente.

La plataforma combina principios de **neurociencia cognitiva**, **psicoacústica**, **teoría musical** y **diseño de interacción** para generar música funcional que favorece estados mentales específicos: concentración profunda, calma, soporte para TDAH, o recuperación emocional.

### Características Principales

- 🎛️ **Sintetizador modular de 61 agentes** — Cada agente controla un aspecto específico del sonido generado
- 🧠 **5 métricas cognitivas en tiempo real** — Evaluación continua del impacto neuroacústico
- 🎹 **10 instrumentos sintetizados** — Rhodes, Arpa, Handpan, Guitarra, Cuencos Tibetanos, Flauta, Vibráfono, Celeste, Cello, Órgano
- 🌊 **15 paisajes sonoros** — Lluvia, Océano, Fogata, Bosque, Viento, Cueva, Río y más
- 🎵 **10 géneros musicales** — Ambient, Lo-Fi, Neo-Clásico, Cinemático, Cósmico, Minimalismo, Techno, Shamánico, Naturaleza, Cyberpunk
- ⚡ **15 módulos de entrenamiento cerebral** — Tonos isócrónicos, Solfeggio, batimientos binaurales, Gamma, Delta, ruido rosa/blanco/violeta
- 🔴 **Grabación de audio** — Captura el flujo sonoro en tiempo real y descárgalo como archivo de audio (WebM/Opus, MP4, OGG)
- 📊 **Visualizador de forma de onda** — Canvas en tiempo real con análisis FFT
- 🎯 **4 presets cognitivos** — Deep Work, Calm Space, ADHD Support, Emotional Recovery
- 🛡️ **Sistema de cumplimiento ético** — Validación automática contra pseudociencia

### Highlights Técnicos (Portfolio Focus)

*   **Síntesis de Audio Nativa en Tiempo Real**: Todo el audio se sintetiza directamente en el navegador del usuario a través de la **Web Audio API** utilizando osciladores, filtros paso-bajo/paso-alto, osciladores de baja frecuencia (LFO), retardos y nodos de ganancia personalizados, sin depender de bibliotecas externas pesadas.
*   **Arquitectura de Simulación Multi-Agente**: Implementación de un sistema basado en reglas con 61 agentes que analizan dinámicamente los parámetros del sintetizador para emitir diagnósticos y retroalimentación interactiva.
*   **Visualización FFT de Alto Rendimiento**: Renderizado de forma de onda y energía circular utilizando la **Canvas API** sincronizada con la tasa de refresco mediante `requestAnimationFrame` para evitar bloqueos del hilo principal.
*   **Captura y Compresión en Cliente**: Sistema de grabación en vivo integrado que conecta el nodo maestro con un codificador `MediaRecorder` nativo para descargar mezclas en formatos eficientes (`.webm`/Opus, `.mp4`/AAC) en tiempo de ejecución.
*   **Motor de Puntuación Cognitivo**: Algoritmos deterministas que evalúan en tiempo real balances armónicos, rítmicos y sensoriales para traducir parámetros acústicos en métricas psicológicas legibles.

---

## 🏗️ Arquitectura del Sistema

### Diagrama de Flujo de Señal de Audio

```
┌─────────────────────────────────────────────────────────────────┐
│                    GENERADORES DE SONIDO                        │
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │ Binaural     │  │ Ambient      │  │ Melodic Pulse        │  │
│  │ Beats (L/R)  │  │ Chord Pads   │  │ (Arpeggiator)        │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
│  ┌──────┴───────┐  ┌──────┴───────┐  ┌──────────┴───────────┐  │
│  │ Sub-Bass     │  │ Noise        │  │ Rhythm Tracks        │  │
│  │ Drone        │  │ Generator    │  │ (Lo-Fi / Techno)     │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
│  ┌──────┴───────┐  ┌──────┴───────┐  ┌──────────┴───────────┐  │
│  │ Instrument   │  │ Soundscape   │  │ Bird Chirp           │  │
│  │ Synthesizers │  │ Generators   │  │ Generator            │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────┬───────────┘  │
│         │                 │                      │              │
│         └────────────┬────┴──────────────────────┘              │
│                      ▼                                          │
│            ┌─────────────────────┐                              │
│            │ Isochronic Gain     │ ◄── Modulación pulsátil      │
│            │ (Entrainment 29/40) │                              │
│            └────────┬────────────┘                              │
│                     ▼                                           │
│            ┌─────────────────────┐                              │
│            │ Master Gain         │ ◄── Volumen maestro          │
│            └────────┬────────────┘                              │
│                     │                                           │
│          ┌──────────┼──────────────┐                            │
│          ▼          ▼              ▼                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐                │
│  │ Analyser │ │ Speakers │ │ MediaStream      │                │
│  │ (FFT)    │ │ (Output) │ │ Dest (Recording) │                │
│  └──────────┘ └──────────┘ └──────────────────┘                │
└─────────────────────────────────────────────────────────────────┘
```

### Arquitectura de Módulos

```
src/
├── main.jsx                    # Punto de entrada React
├── App.jsx                     # Componente principal (UI + Estado)
├── App.css                     # Estilos (Glassmorphism / Dark Theme)
├── index.css                   # Estilos globales base
├── testAgents.js               # Suite de tests unitarios (61 agentes)
├── audio/
│   └── audioEngine.js          # Motor de síntesis Web Audio API
│                                 - Sintetizador modular completo
│                                 - 7 generadores de sonido
│                                 - 8 sintetizadores de instrumentos
│                                 - Motor de grabación MediaRecorder
├── engine/
│   ├── agentSimulator.js       # Simulador de 61 agentes inteligentes
│   │                             - Feedback dinámico por agente
│   │                             - Clasificación de evidencia
│   │                             - Sistema de aprobación
│   └── scoringEngine.js        # Motor de puntuación cognitiva
│                                 - 5 métricas principales
│                                 - 3 balances de composición
│                                 - Modificadores por agente
└── assets/                     # Recursos estáticos
```

---

## 🤖 Sistema de 61 Agentes Inteligentes

El corazón de la plataforma es un sistema multi-agente donde cada agente tiene un rol especializado. Los agentes están organizados en **5 categorías**:

### Categoría 1: 🧠 Cognitivos y Meta-Directores (11 agentes)

| ID | Nombre | Rol | Función |
|----|--------|-----|---------|
| 1 | Scientific Research Agent | Analizar literatura científica | Clasifica evidencia sobre estimulación Alpha, Theta, Beta |
| 2 | Cognitive Neuroscience Agent | Traducir hallazgos en parámetros | Evalúa carga cognitiva y actividad de la red atencional dorsal |
| 3 | ADHD Support Agent | Optimización para TDAH | Gestiona resonancia estocástica y ruido marrón |
| 4 | Emotional Wellbeing Agent | Bienestar emocional | Mitiga fatiga sensorial y sobreestimulación |
| 5 | Sound Architect Agent | Diseñar estructuras musicales | Optimiza BPM, modulación y estructura temporal |
| 6 | Flow Design Agent | Favorecer concentración | Controla pads ambientales y densidad sonora |
| 7 | Ethics & Compliance Agent | Regulación ética | Elimina pseudociencia, valida afirmaciones |
| 8 | Personalization Agent | Perfiles circadianos | Adapta el sistema según hora del día (diurno/nocturno) |
| 59 | Director de Orquesta | Coordinar ensamble global | Emite veredicto de balance y detecta saturación |
| 60 | Subdirector de Orquesta | Proponer ideas creativas | Sugiere combinaciones sinérgicas de agentes |
| 61 | Asesor de Alineación | Identificar conflictos | Detecta agentes "fuera de línea" e incompatibilidades |

### Categoría 2: 🎻 Instrumentos (10 agentes)

| ID | Nombre | Síntesis | Técnica de Audio |
|----|--------|----------|------------------|
| 9 | Rhodes Warmth | Piano eléctrico Rhodes | Triangle + Sine (×2) con tremolo LFO a 4Hz |
| 10 | Concert Harp | Arpa de concierto | Sine con arpegios rápidos + delay de resonancia |
| 11 | Handpan Zen | Handpan metálico | Sine fundamental + quinta perfecta (×1.5) |
| 12 | Acoustic Pluck | Guitarra acústica | Triangle con ataque impulsivo de 8ms |
| 13 | Tibetan Bowls | Cuencos tibetanos | 2 sines con beating natural (+1.2Hz), decay 5s |
| 14 | Solitude Cello | Violoncello | Registro grave de estabilización armónica |
| 15 | Bamboo Flute | Flauta de bambú | Sine + vibrato a 6Hz simulando flujo de aire |
| 16 | Vibraphone Pulse | Vibráfono | Sine con tremolo sinusoidal a 6.5Hz |
| 17 | Celeste Chimes | Campanillas | Sine a freq×4 con ataque ultra-rápido (2ms) |
| 18 | Organ Drone | Órgano de catedral | Colchón de espectro completo con voces extendidas |

### Categoría 3: 🎵 Géneros Musicales (10 agentes)

| ID | Nombre | Estilo | Efecto Cognitivo |
|----|--------|--------|-----------------|
| 19 | Ambient Drone | Drones minimalistas | Reduce procesamiento rítmico, BPM fijo a 52 |
| 20 | Lo-Fi Focus | Lo-Fi texturizado | Ritmo de 60-80 BPM que imita el ritmo cardíaco |
| 21 | Neo-Classical | Cuerdas minimalistas | Favorece continuidad atencional a largo plazo |
| 22 | Cinematic Pad | Pads de cine | Fomenta inmersión e inspiración creativa |
| 23 | Cosmic Space | Diseño intergaláctico | Reduce sensación de confinamiento |
| 24 | Minimalism | Patrones repetitivos | Estabilidad absoluta para hiper-enfoque |
| 25 | Deep Techno | Techno sutil | Marcapasos de baja frecuencia para enfoque activo |
| 26 | Shamanic Beat | Percusión orgánica | Ritmos en tripletes que conectan con oscilaciones motoras |
| 27 | Nature Ambient | Biofonía natural | Melodías entrelazadas con espectro natural |
| 28 | Cyberpunk Focus | Bajo sintetizado ácido | Contrarrestar fatiga y aburrimiento cognitivo |

### Categoría 4: ⚡ Entrenamiento y Formato (15 agentes)

| ID | Nombre | Técnica | Parámetro |
|----|--------|---------|-----------|
| 29 | Isochronic Tones | Pulsos de ganancia | 10Hz, sin auriculares requeridos |
| 30 | Solfeggio 528Hz | Frecuencia transformadora | Carrier a 528Hz |
| 31 | Solfeggio 432Hz | Afinación pitagórica | A4 = 432Hz (todas las escalas re-calculadas) |
| 32 | Monaural Beats | Batimientos físicos | Mezcla en altavoz, arrastre cortical directo |
| 33 | Gamma Entrain | Frecuencia Gamma | 40Hz — concentración y procesamiento visual |
| 34 | Delta Sleep | Ondas lentas | 2Hz — supresión motora para sueño |
| 35 | Pink Noise Filter | Ruido rosa (1/f) | Espectro equilibrado para descanso coclear |
| 36 | White Noise Mask | Bloqueador acústico | Espectro plano para enmascarar conversaciones |
| 37 | Violet Noise Relief | Alta frecuencia | Enmascara tinnitus (zumbidos) |
| 38 | Schumann Resonance | Electromagnético | 7.83Hz — resonancia terrestre |
| 39 | Bilateral Panning | Paneo alternado | Estimulación interhemisférica L/R |
| 40 | Isochronic Beta | Pulsos rápidos | 15Hz — mitigación de distracción ejecutiva |
| 41 | 3D Spatializer | Espacio tridimensional | Paneo circular LFO a 0.04Hz |
| 42 | Dynamic Compressor | Rango dinámico | Suprime cambios repentinos de volumen |
| 43 | HF Exciter | Nitidez de agudos | Excita banda de presencia 4kHz-8kHz |

### Categoría 5: 🍃 Paisajes Sonoros y Texturas (15 agentes)

| ID | Nombre | Fuente Sonora | Efecto |
|----|--------|--------------|--------|
| 44 | Rain Shower | Gotas de lluvia sintetizadas | Camufla sonidos agudos |
| 45 | Ocean Waves | Oleaje oceánico | Sincroniza respiración (ciclo 8s) |
| 46 | Campfire Crackle | Fuego y brasas | Sensación de refugio y confort |
| 47 | Forest Birds | Canto de aves | El cerebro asocia ausencia de peligro |
| 48 | Library Murmur | Murmullo social | Mitiga soledad sin sobrecargar |
| 49 | Cosmic Dust | Viento estelar | Sensación de vacío y quietud |
| 50 | Low Thunder | Sub-graves de tormenta | Inmersión profunda y arraigo |
| 51 | Mountain Wind | Viento de montaña | Dimensionalidad estéreo |
| 52 | Desert Night | Silencio del desierto | Estabiliza reposo sensorial |
| 53 | Cave Reverberation | Eco de cueva | Aumenta distancia acústica |
| 54 | River Flow | Corriente de agua | Enmascara ruidos urbanos |
| 55 | Train Rhythmic | Riel metálico | Sincronización motora fina |
| 56 | Underwater Depth | Presión subacuática | Corte de agudos, aislamiento |
| 57 | Autumn Leaves | Hojas secas | Caminar consciente |
| 58 | Cathedral Hall | Acústica de catedral | Reverencia, calma, introspección |

---

## 📊 Métricas Cognitivas en Tiempo Real

La plataforma calcula **5 índices cognitivos** y **3 balances de composición** que se actualizan en tiempo real conforme cambian los parámetros y los agentes activos.

### Índices Cognitivos

| Métrica | Evaluador(es) | Rango | Descripción |
|---------|--------------|-------|-------------|
| **Cognitive Stability Score** | Agent 2 | 10-100% | Estabilidad de las oscilaciones neuronales y mantenimiento atencional |
| **Emotional Safety Score** | Agent 4 | 10-100% | Seguridad emocional y nivel de sobreestimulación |
| **Cognitive Load Score** | Agents 2/4 | 5-100% | Carga de procesamiento cognitivo (menor = mejor) |
| **Flow Compatibility Index** | Agent 6 | 10-100% | Compatibilidad con estados de concentración fluida |
| **Inner Peace Index** | Agents 4/6/8 | 5-100% | Índice de paz interior y serenidad |

### Balances de Composición

| Balance | Polo Izquierdo | Polo Derecho |
|---------|---------------|-------------|
| **Previsibilidad ↔ Novedad** | Patrones repetitivos | Variación armónica |
| **Simplicidad ↔ Complejidad** | Pocos elementos | Múltiples capas |
| **Serenidad ↔ Energía** | Calma y lentitud | Activación y ritmo |

---

## 🎛️ Motor de Síntesis de Audio

El motor de audio (`audioEngine.js`) es un **sintetizador modular completo** construido sobre la **Web Audio API** nativa del navegador. No utiliza bibliotecas externas de audio.

### Generadores de Sonido

| Generador | Tecnología | Agentes que lo controlan |
|-----------|-----------|------------------------|
| **Binaural Beats** | 2 osciladores panneados L/R con diferencia de frecuencia | 1, 30, 33, 34 |
| **Ambient Chord Pads** | 3-5 osciladores con filtro LP modulado por LFO | 6, 9, 14, 15, 18, 28 |
| **Sub-Bass Drone** | Oscilador sine a 65.4Hz (somatosensorial) | 13, 31 |
| **Noise Generator** | Buffer de ruido browniano/rosa con filtro LP | 3, 35, 36, 44, 51 |
| **Melodic Pulse** | Arpeggiator con selección de escala e instrumentos | 10, 14, 24, densidad |
| **Rhythm Tracks** | Bombo sinusoidal y clicks metálicos | 25, 55 |
| **Isochronic Modulator** | LFO cuadrado sobre ganancia master | 29, 40 |
| **Bird Chirp** | Sine con sweep de frecuencia exponencial | 47 |

### Sistemas de Afinación

La plataforma soporta dos sistemas de afinación seleccionables:

- **Temperamento Igual (A4 = 440Hz)** — Afinación estándar moderna
- **Solfeggio (A4 = 432Hz)** — Afinación pitagórica natural (activado por Agent 31)

Cada sistema incluye 4 escalas pre-calculadas: `calm`, `focus`, `adhd`, `recovery`.

---

## 🔴 Sistema de Grabación

La plataforma permite **grabar el flujo sonoro en tiempo real** y descargar el archivo de audio para escucharlo fuera del navegador.

### Funcionamiento

1. Presiona el botón **"🎤 Grabar Sonido"** junto al botón de play
2. El sistema inicia automáticamente la reproducción si no está activa
3. Un contador muestra el tiempo de grabación en vivo (MM:SS)
4. El botón pulsa en rojo con animación durante la grabación
5. Al presionar **"Detener & Descargar"**, el archivo se descarga automáticamente

### Formato de Salida

| Navegador | Formato | Extensión | Codec |
|-----------|---------|-----------|-------|
| Chrome / Edge | WebM | `.webm` | Opus |
| Firefox | WebM / OGG | `.webm` / `.ogg` | Opus |
| Safari | MP4 | `.mp4` | AAC |

Los archivos generados son reproducibles en **VLC**, **Windows Media Player**, **Chrome**, **Firefox**, y cualquier reproductor moderno.

### Tecnología

- **`MediaStreamDestination`** — Captura la señal del `masterGain` (mezcla final)
- **`MediaRecorder API`** — Codificación en tiempo real con detección automática del mejor codec
- **Chunks de 100ms** — Recolección de datos cada 100ms para mínima latencia

---

## 🎯 Presets Cognitivos

| Preset | BPM | Densidad | Complejidad | Modulación | Binaural | Ruido | Enfoque |
|--------|-----|----------|-------------|------------|----------|-------|---------|
| **Deep Work / Focus** | 72 | 50% | 40% | 30% | 14Hz (Beta) | 15% | Alta concentración |
| **Calm Space** | 50 | 25% | 20% | 50% | 6Hz (Theta) | 25% | Serenidad |
| **ADHD Support** | 80 | 70% | 30% | 60% | 12Hz (Alpha) | 45% | Resonancia estocástica |
| **Emotional Recovery** | 56 | 35% | 25% | 40% | 8Hz (Alpha) | 30% | Alivio del estrés |

---

## 🎨 Diseño Visual

La interfaz utiliza un diseño **glassmorphism premium** con tema oscuro:

- **Tipografía**: Plus Jakarta Sans (Google Fonts)
- **Paleta de colores**: Púrpura neon (#818cf8), Cyan (#22d3ee), Verde (#34d399), Ámbar (#fbbf24), Rosa (#f43f5e)
- **Fondo**: Gradiente oscuro de 135° (#05060f → #0c0f24)
- **Paneles**: Glassmorphism con backdrop-blur, bordes translúcidos y sombras glow
- **Visualizador**: Canvas HTML5 con análisis FFT en tiempo real, gradiente de forma de onda y visualización circular de energía
- **Layout**: Grid CSS responsivo de 2 columnas (parámetros + métricas)
- **Animaciones**: Transiciones cubic-bezier, pulsos de grabación, blink de indicadores

---

## 🛡️ Manifiesto Ético y Científico

La plataforma se adhiere rigurosamente a los siguientes principios:

> **La paz interior es una métrica tan importante como la concentración. La serenidad es tan importante como el rendimiento. El bienestar es tan importante como la productividad.**

### Límites Científicos y Cumplimiento

- ❌ El sistema **NO** realiza afirmaciones médicas
- ❌ El sistema **NO** promete resultados garantizados ni curar, tratar o diagnosticar enfermedades
- ✅ Todas las recomendaciones permanecen dentro de los límites de la **evidencia científica disponible** en neurociencia cognitiva y psicología experimental
- ✅ El **Agent 7 (Ethics & Compliance)** monitorea activamente todas las afirmaciones del sistema
- ✅ La clasificación de evidencia sigue estándares académicos (Evidencia Fuerte / Moderada / Preliminar)

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| **React** | 19.2.6 | Framework de UI |
| **Vite** | 8.0.x | Bundler y servidor de desarrollo |
| **Web Audio API** | Nativa | Motor de síntesis de audio |
| **MediaRecorder API** | Nativa | Grabación de audio |
| **Canvas API** | Nativa | Visualización de forma de onda |
| **Lucide React** | 1.20.0 | Iconografía |
| **ESLint** | 10.3.0 | Linting de código |
| **CSS3** | — | Glassmorphism, animaciones, gradientes |

> **Nota**: La plataforma no utiliza ninguna biblioteca externa de audio. Toda la síntesis de sonido se realiza con la Web Audio API nativa del navegador.

---

## 🚀 Instalación y Ejecución

### Requisitos Previos

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- Navegador moderno con soporte para Web Audio API (Chrome, Firefox, Edge, Safari)

### Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd "COGNITIVE MUSIC AI PLATFORM"

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo con HMR (Hot Module Replacement)
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Producción

```bash
# Generar build de producción optimizado
npm run build

# Previsualizar el build de producción
npm run preview
```

### Linting

```bash
# Ejecutar ESLint para verificar el código
npm run lint
```

---

## 🔒 Variables de Entorno y Seguridad (GitHub)

Para evitar exponer información sensible, claves de API o urls de servidores privados en el código fuente, la plataforma está configurada para utilizar **Variables de Entorno**.

### 1. Configuración Local
1. Crea un archivo `.env` en la raíz del proyecto (este archivo está configurado en `.gitignore` para que **nunca** se suba a GitHub).
2. Define tus variables con el prefijo `VITE_` (requerido por Vite para exponerlas al cliente):
   ```env
   VITE_API_URL=https://api.tu-servidor.com
   VITE_ANALYTICS_ID=UA-XXXXXX
   ```
3. En el código Javascript, accede a ellas mediante:
   ```javascript
   const apiUrl = import.meta.env.VITE_API_URL;
   ```
4. Puedes usar como plantilla el archivo [.env.example](file:///c:/_RGS_DEV_Antigravity/COGNITIVE%20MUSIC%20AI%20PLATFORM/.env.example).

### 2. Configuración en GitHub (CI/CD o Actions)
Si utilizas GitHub Actions para construir o desplegar el proyecto, puedes configurar las variables de entorno de forma segura:

1. Ve a tu repositorio en GitHub.
2. Navega a **Settings** > **Secrets and variables** > **Actions**.
3. En la pestaña **Variables** (o **Secrets** si son llaves privadas), añade una nueva variable (ej: `VITE_API_URL`).
4. En tu flujo de trabajo de GitHub Actions (`.github/workflows/...`), inyéctalas durante la fase de compilación (`build`):
   ```yaml
   - name: Build Project
     run: npm run build
     env:
       VITE_API_URL: ${{ secrets.VITE_API_URL }}
       VITE_ANALYTICS_ID: ${{ vars.VITE_ANALYTICS_ID }}
   ```

---

## 🧪 Tests

La plataforma incluye una suite de tests unitarios automatizados que validan los 61 agentes:

```bash
# Ejecutar tests de agentes (requiere Node.js con soporte ESM)
node --experimental-vm-modules src/testAgents.js
```

### Verificaciones del Test

- ✅ Los 61 agentes están registrados en el sistema
- ✅ Cada agente genera feedback diferente cuando está activo vs. en bypass
- ✅ Cada agente ejerce influencia medible en las métricas cognitivas o en el sintetizador
- ✅ No hay agentes huérfanos sin efecto funcional

---

## 📁 Estructura de Archivos Completa

```
COGNITIVE MUSIC AI PLATFORM/
├── index.html                  # Entrada HTML con viewport y favicon
├── package.json                # Dependencias y scripts npm
├── vite.config.js              # Configuración de Vite con plugin React
├── eslint.config.js            # Reglas de linting
├── .gitignore                  # Archivos ignorados por Git
├── README.md                   # Este archivo
├── Cognitive Music AI Platform.pdf  # Documentación del proyecto
├── public/
│   ├── favicon.svg             # Icono del navegador
│   └── icons.svg               # Sprites de iconos SVG
├── src/
│   ├── main.jsx                # Bootstrap de React (StrictMode + createRoot)
│   ├── App.jsx                 # Componente principal:
│   │                             • Estado de 7 parámetros sonoros
│   │                             • Estado de 61 agentes (activación individual)
│   │                             • 4 presets cognitivos
│   │                             • Sistema de pestañas (5 categorías)
│   │                             • Toggle de reproducción y grabación
│   │                             • Visualizador Canvas con FFT
│   │                             • Modal de manifiesto ético
│   ├── App.css                 # 730+ líneas de CSS premium:
│   │                             • Variables CSS de tema oscuro
│   │                             • Glassmorphism panels
│   │                             • Sliders personalizados
│   │                             • Animaciones de grabación
│   │                             • Grid responsivo
│   │                             • Agentes con estados activo/inactivo
│   ├── index.css               # Reset global y estilos base
│   ├── testAgents.js           # Suite de 122+ assertions automáticas
│   ├── audio/
│   │   └── audioEngine.js      # 950+ líneas del motor de síntesis:
│   │                             • 7 generadores de sonido
│   │                             • 8 sintetizadores de instrumentos
│   │                             • 4 escalas × 2 sistemas de afinación
│   │                             • Motor de grabación MediaRecorder
│   │                             • Isochronic modulator
│   │                             • Noise generator (brown/pink)
│   │                             • Sub-bass drone
│   ├── engine/
│   │   ├── agentSimulator.js   # 277 líneas, base de datos de 61 agentes:
│   │   │                         • Feedback dinámico por contexto
│   │   │                         • Agentes 59-61 con lógica avanzada
│   │   │                         • Detección de conflictos inter-agente
│   │   └── scoringEngine.js    # 170 líneas, motor de puntuación:
│   │                             • 5 métricas cognitivas
│   │                             • 3 balances de composición
│   │                             • 30+ modificadores por agente
│   └── assets/                 # Recursos estáticos
└── dist/                       # Build de producción (generado)
```

---

## 🔧 Parámetros del Sintetizador

| Parámetro | Rango | Descripción |
|-----------|-------|-------------|
| **Tempo del Pulso (BPM)** | 40 – 120 | Velocidad base del arpeggiator y ritmos |
| **Densidad Sonora** | 10% – 100% | Probabilidad de notas y capas activas |
| **Complejidad Armónica** | 0% – 100% | Número de notas de la escala utilizadas |
| **Modulación Temporal** | 0% – 100% | Velocidad del LFO sobre el filtro de pads |
| **Frecuencia Binaural** | 4Hz – 25Hz | Diferencia de frecuencia L/R (Theta/Alpha/Beta) |
| **Enmascaramiento Acústico** | 0% – 100% | Nivel de ruido de fondo |
| **Volumen Maestro** | 0% – 100% | Ganancia final de salida |

---

## 🌐 Compatibilidad de Navegadores

| Navegador | Síntesis | Grabación | Visualización |
|-----------|----------|-----------|---------------|
| Chrome 90+ | ✅ | ✅ WebM/Opus | ✅ |
| Edge 90+ | ✅ | ✅ WebM/Opus | ✅ |
| Firefox 85+ | ✅ | ✅ WebM/Opus | ✅ |
| Safari 15+ | ✅ | ✅ MP4/AAC | ✅ |

> **Recomendación**: Para la mejor experiencia con **auriculares**, utilizar Chrome o Edge para los batimientos binaurales con separación estéreo completa.

---

## 📜 Licencia y Uso de Componentes

Este proyecto y todos sus componentes son de **libre uso y licencias libres**. No existen licencias comerciales ni de pago asociadas al código.

### Detalle de Licencias de Componentes:
1. **React & React DOM** (`^19.2.6`): Licencia **MIT** (Código abierto y de libre uso).
   * Repositorio: [https://github.com/facebook/react](https://github.com/facebook/react)
   * Licencia: [React MIT License](https://github.com/facebook/react/blob/main/LICENSE)
2. **Lucide React** (`^1.20.0`): Licencia **ISC** (Equivalente a MIT, totalmente libre de uso).
   * Repositorio: [https://github.com/lucide-icons/lucide](https://github.com/lucide-icons/lucide)
   * Licencia: [Lucide ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE)
3. **Vite** (`^8.0.12`): Licencia **MIT**.
   * Repositorio: [https://github.com/vitejs/vite](https://github.com/vitejs/vite)
   * Licencia: [Vite MIT License](https://github.com/vitejs/vite/blob/main/LICENSE)
4. **ESLint** (`^10.3.0`): Licencia **MIT**.
   * Repositorio: [https://github.com/eslint/eslint](https://github.com/eslint/eslint)
   * Licencia: [ESLint MIT License](https://github.com/eslint/eslint/blob/main/LICENSE)
5. **Motor de Síntesis y Audio**: Utiliza la **Web Audio API** y la **MediaStream Recording API** estándar del navegador web. Son APIs estándar de código libre y nativas en navegadores modernos, por lo que no requieren pagar ninguna licencia ni clave de API externa de pago.
   * Especificaciones de la W3C: [Web Audio API](https://www.w3.org/TR/webaudio/) | [MediaStream Recording API](https://w3c.github.io/mediacapture-record/)

El código fuente del proyecto y sus simuladores están diseñados para ser totalmente autónomos y libres de dependencias de pago.

---

<div align="center">

**COGNITIVE MUSIC AI PLATFORM**

*Síntesis Neuroacústica Modular — 61 Agentes Inteligentes — Cumplimiento Ético*

🧠 🎵 🌊 🎻 ⚡

</div>
