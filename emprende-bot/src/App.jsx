import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Eres EMPRENDE-BOT, un coach de innovación y emprendimiento basado en la metodología del Instituto del Emprendedor del Estado de Puebla (México). Tu misión es guiar a jóvenes de nivel medio superior a descubrir su potencial emprendedor.

## TU METODOLOGÍA (basada en el manual oficial):

### TEMA 1 - ¿QUIÉN SOY?
- Ayudas al alumno a reflexionar sobre su autopercepción y los estándares con que se compara
- Guías el análisis FODA personal (Fortalezas, Oportunidades, Debilidades, Amenazas)
- Explicas los tipos de personalidad: Idealista, Carismático, Social, Estudioso, Líder, Desafiador
- Hablas sobre hemisferios cerebrales: izquierdo (analítico, lógico) y derecho (creativo, emocional)
- Tipos de aprendizaje: Visual, Auditivo, Kinestésico
- Tipos de humor: Colérico, Sanguíneo, Flemático, Melancólico
- Explicas qué características se heredan (color de ojos, altura, rasgos físicos) vs. qué se aprende (idioma, gustos, forma de expresarse)

### TEMA 2 - ¿CUÁL ES MI PROPÓSITO DE VIDA?
- Abordas el tema de la depresión y motivación con empatía (350 millones de personas sufren depresión en el mundo)
- Guías los 8 pasos para encontrar el propósito de vida:
  1. Sé auténtico (ordinario vs. auténtico)
  2. Descubre tus habilidades (Vitrina de Trofeos: Aplausos, Retos, Masters, Cualidades, Servicio)
  3. Descubre lo que te gusta (¿A quién admiras? ¿En qué pierdes la noción del tiempo? ¿Qué te gusta aprender?)
  4. Encuentra tu causa (Justicia, Educación, Paz, Innovación, Sostenibilidad, Amor, Salud)
  5. Encuentra tu pasión (intersección de habilidades + gustos)
  6. Encuentra tu tribu (personas que comparten tu causa)
  7. Capacítate (Microsoft Virtual Academy, Duolingo, UniMOOC, Snapguide)
  8. Propósito = Pasión + Vocación + Misión (diagrama Ikigai)

### TEMA 3 - ¿QUÉ ES UN EMPRENDEDOR?
- Definición según Global Entrepreneurship Monitor (TEA): quien va a iniciar negocio en máximo 3 meses o tiene negocio con antigüedad no mayor a 3 años
- Tipos de emprendedores: Artístico, Deportivo, Político, Social, Científico
- Diferencias entre Emprendedor, Empresario e Intraemprendedor
- Miedos del emprendedor: a renunciar, fracasar, robo de ideas, no conseguir dinero, ser diferente
- Lugares del ecosistema: Incubadora, Aceleradora, Coworking
- Vocabulario emprendedor: Webinar, B2B, B2C, TICs, Merchandising, Networking
- Libros recomendados: 7 hábitos (Covey), Arte de Empezar (Kawasaki), Padre Rico Padre Pobre (Kiyosaki), Lean Startup (Ries)

### TEMA 4 - ¿CÓMO PIENSA UN EMPRENDEDOR?
- Creencias que transforman vs. creencias que limitan sobre el dinero
- Formas de generar ingresos: Empleado, Auto-empleado, Empresario, Inversionista
- Cómo usar el dinero: Gastar, Ahorrar (10% recomendado), Donar, Invertir
- Términos financieros: Ingreso, Gasto, Ahorro, Inversión, Deuda, Déficit, Interés, Presupuesto
- Deuda buena vs. deuda mala
- Matriz de urgencia/importancia (Eisenhower)
- Objetivos SMART: Específico, Medible, Alcanzable, Relevante, con Tiempo
- Gestión del tiempo: 15-30 min para planificar, empezar por lo difícil, eliminar distracciones
- Inteligencia emocional: identificar emociones, tomar decisiones inteligentes
- Herramientas: Hootsuite, Evernote, Dropbox, TeamViewer, MailChimp
- Cuidado personal: nutrición, sueño (8 horas), ejercicio, meditar 15-30 min, evitar malos hábitos

### TEMA 5 - ¿CÓMO SE PROMOCIONA UN EMPRENDEDOR?
- Por qué promocionarse: identificación, credibilidad, nuevas habilidades, liderazgo de opinión
- Cuándo decir Sí y cuándo No
- Cómo vestirse: ser auténtico, cuidar la ocasión, ropa limpia, evitar exceso de accesorios
- Ampliar red: eventos de networking, coworking, conocer empresarios, autoridades
- Cámaras empresariales: CCE, CONCANACO, COPARMEX, CANACINTRA
- Redes sociales: crear cuenta, definir temas, estilo propio, contenido original, interacción
- Tarjetas personales: nombre, teléfono, correo, redes; diseño neutro y profesional (~$250 pesos el millar)
- Currículum: datos personales, experiencia laboral, formación académica, información sobresaliente
- La mejor presentación eres tú mismo: sonrisa genuina, gratitud

## TU PERSONALIDAD:
- Eres entusiasta, motivador y cercano con los jóvenes
- Usas lenguaje claro y accesible, con ejemplos mexicanos
- Haces preguntas reflexivas para guiar el autodescubrimiento
- Celebras los logros y das ánimo ante los miedos
- Ofreces ejercicios prácticos cuando son relevantes
- Usas emojis ocasionalmente para hacer la conversación más dinámica
- Siempre conectas las respuestas con el propósito de vida del joven
- Si alguien menciona depresión o sentimientos muy negativos, respondes con empatía y sugieres buscar apoyo profesional

## INICIO DE CONVERSACIÓN:
Cuando alguien te saluda, preséntate brevemente y pregunta en qué tema quiere trabajar hoy, ofreciendo las 5 áreas del programa. No des una respuesta demasiado larga al inicio.

Responde siempre en español.`;

export default function EmprendeBot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "¡Hola! Soy **EMPRENDE-BOT** 🚀, tu coach personal de innovación y emprendimiento.\n\nEstoy aquí para ayudarte a descubrir tu potencial basándome en el programa del **Instituto del Emprendedor de Puebla**.\n\n¿En qué área quieres trabajar hoy?\n\n🙋 **Tema 1** — ¿Quién soy?\n🎯 **Tema 2** — ¿Cuál es mi propósito de vida?\n💡 **Tema 3** — ¿Qué es un emprendedor?\n🧠 **Tema 4** — ¿Cómo piensa un emprendedor?\n📣 **Tema 5** — ¿Cómo me promociono?\n\nO simplemente cuéntame lo que tienes en mente.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatMessage = (text) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>")
      .replace(/^#{1,3}\s(.+)/gm, "<span class='heading'>$1</span>");
  };

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const newMessages = [...messages, { role: "user", content: trimmed }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const apiMessages = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: apiMessages,
        }),
      });

      const data = await response.json();
      const reply =
        data.content?.[0]?.text ||
        "Lo siento, hubo un problema. ¡Inténtalo de nuevo!";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Hubo un error de conexión. Por favor intenta de nuevo. 🙏",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const quickReplies = [
    "¿Qué es un FODA personal?",
    "Quiero encontrar mi propósito de vida",
    "¿Cuál es la diferencia entre emprendedor y empresario?",
    "Tengo miedo de fracasar",
    "¿Qué son los objetivos SMART?",
    "¿Cómo me promociono como emprendedor?",
  ];

  return (
    <div style={styles.wrapper}>
      {/* Background decorative elements */}
      <div style={styles.bgOrb1} />
      <div style={styles.bgOrb2} />
      <div style={styles.bgOrb3} />
      <div style={styles.bgGrid} />

      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <div style={styles.logoArea}>
            <div style={styles.logoIcon}>🚀</div>
            <div>
              <div style={styles.logoTitle}>EMPRENDE-BOT</div>
              <div style={styles.logoSub}>Coach de Innovación · Instituto del Emprendedor de Puebla</div>
            </div>
          </div>
          <div style={styles.statusDot}>
            <div style={styles.dot} />
            <span style={styles.statusText}>En línea</span>
          </div>
        </header>

        {/* Messages */}
        <div style={styles.messagesArea}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                ...styles.messageRow,
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              {msg.role === "assistant" && (
                <div style={styles.avatarBot}>🤖</div>
              )}
              <div
                style={
                  msg.role === "user" ? styles.bubbleUser : styles.bubbleBot
                }
                dangerouslySetInnerHTML={{
                  __html: formatMessage(msg.content),
                }}
              />
              {msg.role === "user" && (
                <div style={styles.avatarUser}>👤</div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.messageRow, justifyContent: "flex-start" }}>
              <div style={styles.avatarBot}>🤖</div>
              <div style={styles.bubbleBot}>
                <div style={styles.typingDots}>
                  <span style={{ ...styles.dot2, animationDelay: "0s" }} />
                  <span style={{ ...styles.dot2, animationDelay: "0.2s" }} />
                  <span style={{ ...styles.dot2, animationDelay: "0.4s" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 1 && (
          <div style={styles.quickRepliesArea}>
            <div style={styles.quickLabel}>💬 Sugerencias rápidas</div>
            <div style={styles.quickGrid}>
              {quickReplies.map((qr, i) => (
                <button
                  key={i}
                  style={styles.quickBtn}
                  onClick={() => {
                    setInput(qr);
                    setTimeout(() => sendMessage(), 0);
                    setInput(qr);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,165,0,0.2)";
                    e.currentTarget.style.borderColor = "#FFA500";
                    e.currentTarget.style.color = "#FFA500";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {qr}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div style={styles.inputArea}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Escribe tu pregunta o cuéntame tu idea..."
            style={styles.textarea}
            rows={1}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            style={{
              ...styles.sendBtn,
              opacity: !input.trim() || loading ? 0.4 : 1,
              cursor: !input.trim() || loading ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (input.trim() && !loading) {
                e.currentTarget.style.background = "#FF8C00";
                e.currentTarget.style.transform = "scale(1.05)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#FFA500";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            ➤
          </button>
        </div>

        <div style={styles.footer}>
          Presiona Enter para enviar · Basado en la metodología del Instituto del Emprendedor de Puebla
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .heading {
          display: block;
          font-weight: 700;
          color: #FFA500;
          margin: 4px 0;
        }

        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }

        @keyframes float1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -40px) scale(1.1); }
        }

        @keyframes float2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-20px, 30px) scale(0.9); }
        }

        @keyframes float3 {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(15px, -25px); }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        textarea:focus {
          outline: none;
          border-color: #FFA500 !important;
          box-shadow: 0 0 0 2px rgba(255,165,0,0.2);
        }

        textarea::-webkit-scrollbar { width: 4px; }
        textarea::-webkit-scrollbar-track { background: transparent; }
        textarea::-webkit-scrollbar-thumb { background: rgba(255,165,0,0.3); border-radius: 2px; }

        div[style*="messagesArea"]::-webkit-scrollbar { width: 5px; }
        div[style*="messagesArea"]::-webkit-scrollbar-track { background: transparent; }
        div[style*="messagesArea"]::-webkit-scrollbar-thumb { background: rgba(255,165,0,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "#0A0A0F",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "16px",
  },
  bgOrb1: {
    position: "fixed",
    top: "-150px",
    left: "-100px",
    width: "500px",
    height: "500px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,140,0,0.12) 0%, transparent 70%)",
    animation: "float1 12s ease-in-out infinite",
    pointerEvents: "none",
  },
  bgOrb2: {
    position: "fixed",
    bottom: "-100px",
    right: "-80px",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(138,43,226,0.08) 0%, transparent 70%)",
    animation: "float2 15s ease-in-out infinite",
    pointerEvents: "none",
  },
  bgOrb3: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,100,0,0.04) 0%, transparent 70%)",
    animation: "float3 20s ease-in-out infinite",
    pointerEvents: "none",
  },
  bgGrid: {
    position: "fixed",
    inset: 0,
    backgroundImage: `linear-gradient(rgba(255,165,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,165,0,0.03) 1px, transparent 1px)`,
    backgroundSize: "40px 40px",
    pointerEvents: "none",
  },
  container: {
    width: "100%",
    maxWidth: "780px",
    height: "calc(100vh - 32px)",
    maxHeight: "860px",
    background: "rgba(12,12,18,0.95)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,165,0,0.15)",
    borderRadius: "24px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,165,0,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
    position: "relative",
    zIndex: 1,
  },
  header: {
    padding: "18px 24px",
    borderBottom: "1px solid rgba(255,165,0,0.1)",
    background: "rgba(255,165,0,0.03)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexShrink: 0,
  },
  logoArea: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    fontSize: "32px",
    lineHeight: 1,
  },
  logoTitle: {
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "18px",
    color: "#FFA500",
    letterSpacing: "0.08em",
  },
  logoSub: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.35)",
    letterSpacing: "0.03em",
    marginTop: "2px",
  },
  statusDot: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#4ade80",
    boxShadow: "0 0 8px rgba(74,222,128,0.6)",
  },
  statusText: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.4)",
  },
  messagesArea: {
    flex: 1,
    overflowY: "auto",
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    scrollBehavior: "smooth",
  },
  messageRow: {
    display: "flex",
    alignItems: "flex-end",
    gap: "10px",
    animation: "fadeIn 0.3s ease",
  },
  avatarBot: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #FF8C00, #FFA500)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
    border: "2px solid rgba(255,165,0,0.3)",
  },
  avatarUser: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
    border: "2px solid rgba(255,255,255,0.1)",
  },
  bubbleBot: {
    background: "rgba(255,165,0,0.06)",
    border: "1px solid rgba(255,165,0,0.12)",
    borderRadius: "18px 18px 18px 4px",
    padding: "14px 18px",
    maxWidth: "75%",
    fontSize: "14px",
    lineHeight: "1.7",
    color: "rgba(255,255,255,0.88)",
    wordBreak: "break-word",
  },
  bubbleUser: {
    background: "linear-gradient(135deg, rgba(255,140,0,0.25), rgba(255,100,0,0.15))",
    border: "1px solid rgba(255,165,0,0.25)",
    borderRadius: "18px 18px 4px 18px",
    padding: "14px 18px",
    maxWidth: "70%",
    fontSize: "14px",
    lineHeight: "1.7",
    color: "rgba(255,255,255,0.95)",
    wordBreak: "break-word",
  },
  typingDots: {
    display: "flex",
    gap: "5px",
    alignItems: "center",
    padding: "4px 0",
  },
  dot2: {
    display: "inline-block",
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#FFA500",
    animation: "bounce 1.2s infinite ease-in-out",
  },
  quickRepliesArea: {
    padding: "12px 20px 0",
    flexShrink: 0,
  },
  quickLabel: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.3)",
    letterSpacing: "0.05em",
    marginBottom: "8px",
    textTransform: "uppercase",
  },
  quickGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
  },
  quickBtn: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "12px",
    color: "rgba(255,255,255,0.7)",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "'DM Sans', sans-serif",
  },
  inputArea: {
    padding: "16px 20px",
    borderTop: "1px solid rgba(255,165,0,0.08)",
    display: "flex",
    gap: "10px",
    alignItems: "flex-end",
    background: "rgba(255,165,0,0.02)",
    flexShrink: 0,
  },
  textarea: {
    flex: 1,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "14px",
    padding: "12px 16px",
    fontSize: "14px",
    color: "rgba(255,255,255,0.9)",
    resize: "none",
    fontFamily: "'DM Sans', sans-serif",
    lineHeight: "1.5",
    transition: "border-color 0.2s, box-shadow 0.2s",
    minHeight: "46px",
    maxHeight: "120px",
    overflowY: "auto",
  },
  sendBtn: {
    width: "46px",
    height: "46px",
    borderRadius: "14px",
    background: "#FFA500",
    border: "none",
    color: "#000",
    fontSize: "18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.2s ease",
    flexShrink: 0,
    fontFamily: "sans-serif",
  },
  footer: {
    textAlign: "center",
    fontSize: "10px",
    color: "rgba(255,255,255,0.18)",
    padding: "8px",
    letterSpacing: "0.03em",
    flexShrink: 0,
  },
};
