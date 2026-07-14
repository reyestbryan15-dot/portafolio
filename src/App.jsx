import { useState, useEffect, useRef } from 'react';

export default function App() {
  const [theme, setTheme] = useState('light'); // 'light', 'dark', 'purple'
  const [toastVisible, setToastVisible] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { sender: 'ai', text: '¡Hola! Soy el asistente inteligente de Bryan. Pregúntame sobre sus tecnologías, formación o proyectos de ciberseguridad.' }
  ]);
  const chatEndRef = useRef(null);

  // Referencias para el scroll suave
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    changeTheme(savedTheme);
  }, []);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory]);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    const html = document.documentElement;
    html.classList.remove('dark');
    if (newTheme === 'dark') {
      html.classList.add('dark');
    }
  };

  const copyEmail = () => {
    const email = "reyestbryan15@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 3000);
    }).catch(err => {
      alert("Error al copiar el correo: " + err);
    });
  };

  const scrollToSection = (elementRef) => {
    elementRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSendAI = () => {
    if (!aiInput.trim()) return;

    const userText = aiInput.trim();
    const newHistory = [...chatHistory, { sender: 'user', text: userText }];
    setChatHistory(newHistory);
    setAiInput('');

    setTimeout(() => {
      let reply = "Bryan tiene un perfil altamente capacitado en Desarrollo Web, Ciberseguridad e IA. Domina React.js, Tailwind CSS, Vite, HTML, CSS y Python.";
      const lower = userText.toLowerCase();

      if (lower.includes('seguridad') || lower.includes('cyber') || lower.includes('ciber')) {
        reply = "La ciberseguridad es un pilar clave en el desarrollo de Bryan. Asegura la sanitización de entradas, encriptación en bases de datos y la implementación de flujos seguros de autenticación.";
      } else if (lower.includes('proyecto') || lower.includes('proyectos') || lower.includes('creado')) {
        reply = "Bryan cuenta con excelentes desarrollos: 1. 'Reserva la bonanza' (Portal de reservas), 2. 'Liontech' (Marketplace), 3. 'Sambip' (Plataforma educativa) y 4. 'Centro de belleza silena' (Catálogo moderno).";
      } else if (lower.includes('tecnologia') || lower.includes('habilidades') || lower.includes('stack') || lower.includes('vite')) {
        reply = "Su stack tecnológico principal incluye: React.js, Tailwind CSS, Vite, HTML, CSS, Python y herramientas avanzadas de Ciberseguridad.";
      } else if (lower.includes('educacion') || lower.includes('estudio') || lower.includes('formacion')) {
        reply = "Bryan cuenta con formación como Tecnólogo en Desarrollo de Software y se encuentra en proceso de homologación a Ingeniería de Sistemas.";
      } else if (lower.includes('contacto') || lower.includes('correo') || lower.includes('telefono')) {
        reply = "Puedes escribirle directamente a reyestbryan15@gmail.com o enviarle un mensaje de WhatsApp / Llamar al +57 3171933175.";
      }

      setChatHistory(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 600);
  };

  // Clases dinámicas según el tema seleccionado
  const getBgClass = () => {
    if (theme === 'purple') return 'bg-[#1e1b4b] text-[#f5f3ff]';
    if (theme === 'dark') return 'bg-slate-900 text-slate-100';
    return 'bg-white text-slate-900';
  };

  const getCardClass = () => {
    if (theme === 'purple') return 'bg-[#312e81] border-[#4338ca] text-[#f5f3ff]';
    if (theme === 'dark') return 'bg-slate-800 border-slate-700 text-slate-100';
    return 'bg-slate-50 border-slate-200 text-slate-900';
  };

  const getBtnPrimary = () => {
    if (theme === 'purple') return 'bg-rose-500 hover:bg-rose-600 text-white';
    return 'bg-blue-600 hover:bg-blue-700 text-white';
  };

  const getBtnSecondary = () => {
    if (theme === 'purple') return 'border-[#4338ca] text-[#f5f3ff] hover:bg-[#4338ca]/30';
    if (theme === 'dark') return 'border-slate-700 text-slate-100 hover:bg-slate-700/50';
    return 'border-slate-300 text-slate-800 hover:bg-slate-100';
  };

  return (
    <div className={`min-h-screen ${getBgClass()} transition-colors duration-300 pb-16`}>
      
      {/* Header */}
      <header className={`sticky top-0 z-50 border-b px-4 md:px-6 py-4 flex flex-col md:flex-row gap-4 justify-between items-center ${theme === 'purple' ? 'bg-[#1e1b4b] border-[#4338ca]' : 'bg-inherit border-slate-200 dark:border-slate-800'}`}>
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl tracking-tight">BRT</span>
          <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-400 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
            🛡️ Sec SSL v3
          </span>
        </div>

        {/* Barra de Navegación de Secciones */}
        <nav className="flex flex-wrap justify-center gap-1 md:gap-2">
          <button onClick={() => scrollToSection(aboutRef)} className="px-2.5 py-1 rounded text-xs font-medium hover:bg-slate-500/10 transition">Sobre Mí</button>
          <button onClick={() => scrollToSection(skillsRef)} className="px-2.5 py-1 rounded text-xs font-medium hover:bg-slate-500/10 transition">Habilidades</button>
          <button onClick={() => scrollToSection(educationRef)} className="px-2.5 py-1 rounded text-xs font-medium hover:bg-slate-500/10 transition">Educación</button>
          <button onClick={() => scrollToSection(projectsRef)} className="px-2.5 py-1 rounded text-xs font-medium hover:bg-slate-500/10 transition">Proyectos</button>
          <button onClick={() => scrollToSection(contactRef)} className="px-2.5 py-1 rounded text-xs font-medium hover:bg-slate-500/10 transition">Contacto</button>
        </nav>

        {/* Ajustes de Tema */}
        <div className="flex gap-1.5">
          <button onClick={() => changeTheme('light')} className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${theme === 'light' ? 'border-blue-500 bg-blue-500/10 text-blue-500' : 'border-slate-300 dark:border-slate-700'}`}>☀️ Blanco</button>
          <button onClick={() => changeTheme('dark')} className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${theme === 'dark' ? 'border-blue-400 bg-blue-400/10 text-blue-400' : 'border-slate-300 dark:border-slate-700'}`}>🌙 Negro</button>
          <button onClick={() => changeTheme('purple')} className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${theme === 'purple' ? 'border-purple-400 bg-purple-400/10 text-purple-400' : 'border-slate-300 dark:border-slate-700'}`}>🔮 Morado</button>
        </div>
      </header>

      {/* Container */}
      <main className="max-w-4xl mx-auto px-4 mt-8">
        
        {/* Profile/Hero Section */}
        <section className={`relative rounded-2xl border p-6 md:p-8 shadow-lg overflow-hidden ${getCardClass()}`}>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Bryan Antonio Reyes Toncel</h1>
          <p className="text-lg md:text-xl font-medium text-blue-500 dark:text-blue-400 mb-4">
            Ingeniero en Sistemas & Desarrollador de Software
          </p>

          <div className="flex flex-col gap-2 mb-2 text-sm opacity-90">
            <div className="flex items-center gap-2">📍 <span>Santa Marta, Colombia</span></div>
            <div className="flex items-center gap-2">🛡️ <span>Enfoque: Desarrollo web, plataformas digitales, IA, ciberseguridad y soluciones para negocios locales</span></div>
          </div>
        </section>

        {/* Sobre Mí */}
        <section ref={aboutRef} className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold border-b pb-2 flex items-center gap-2 mb-4 border-slate-200 dark:border-slate-800">
            👤 Sobre Mí
          </h2>
          <p className="leading-relaxed opacity-90 text-justify text-sm md:text-base">
            Profesional dinámico y detallista enfocado en crear soluciones tecnológicas eficientes, modernas y con un alto estándar de ciberseguridad. Mi especialidad radica en el ecosistema de desarrollo frontend con React, optimización de flujos de trabajo con Vite, diseño responsivo mediante Tailwind CSS y desarrollo escalable. Combino mis habilidades técnicas con un fuerte sentido del trabajo en equipo y el despliegue de integraciones inteligentes para resolver problemas reales en entornos digitales.
          </p>
        </section>

        {/* Habilidades */}
        <section ref={skillsRef} className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold border-b pb-2 flex items-center gap-2 mb-4 border-slate-200 dark:border-slate-800">
            🛠️ Habilidades Técnicas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`p-4 rounded-xl border ${getCardClass()}`}>
              <h3 className="font-bold text-sm mb-2 text-blue-500 dark:text-blue-400">Desarrollo Frontend</h3>
              <div className="flex flex-wrap gap-1.5">
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">React.js</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Tailwind JS</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Vite</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">HTML</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">CSS</span>
              </div>
            </div>
            <div className={`p-4 rounded-xl border ${getCardClass()}`}>
              <h3 className="font-bold text-sm mb-2 text-blue-500 dark:text-blue-400">Backend & Datos</h3>
              <div className="flex flex-wrap gap-1.5">
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Supabase</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Python</span>
              </div>
            </div>
            <div className={`p-4 rounded-xl border ${getCardClass()}`}>
              <h3 className="font-bold text-sm mb-2 text-blue-500 dark:text-blue-400">Especialidades & Soft</h3>
              <div className="flex flex-wrap gap-1.5">
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Ciberseguridad</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">IA</span>
                <span className="bg-slate-500/10 dark:bg-slate-400/10 px-2 py-0.5 rounded text-xs font-semibold">Trabajo en equipo</span>
              </div>
            </div>
          </div>
        </section>

        {/* Educación */}
        <section ref={educationRef} className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold border-b pb-2 flex items-center gap-2 mb-4 border-slate-200 dark:border-slate-800">
            🎓 Educación
          </h2>
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${getCardClass()}`}>
              <h3 className="font-bold text-lg">Ingeniería de Sistemas</h3>
              <p className="text-sm opacity-80">En proceso de homologación</p>
            </div>
            <div className={`p-4 rounded-xl border ${getCardClass()}`}>
              <h3 className="font-bold text-lg">Tecnólogo en Desarrollo de Software</h3>
              <p className="text-sm opacity-80">Graduado / Formación Técnica Profesional</p>
            </div>
          </div>
        </section>

        {/* Proyectos */}
        <section ref={projectsRef} className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold border-b pb-2 flex items-center gap-2 mb-4 border-slate-200 dark:border-slate-800">
            📂 Proyectos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Proj 1 */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between relative ${getCardClass()}`}>
              <span className="absolute top-3 right-3 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">🔒 Secure</span>
              <div>
                <h3 className="font-bold text-xl mb-2 pr-12">Reserva la bonanza</h3>
                <p className="text-sm opacity-85 mb-4">
                  Es una página de reservas turísticas que ofrece tanto alquiler como ventas y paquetes turísticos. Es una página muy moderna con muy buena seguridad.
                </p>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://www.reservasturismo.com.co/" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition ${getBtnPrimary()}`}>Ver Demo</a>
                <a href="https://github.com/reyestbryan15-dot/Reserva-la-bonza.git" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold border transition ${getBtnSecondary()}`}>Ver Código</a>
              </div>
            </div>

            {/* Proj 2 */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between relative ${getCardClass()}`}>
              <span className="absolute top-3 right-3 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">🔒 Secure</span>
              <div>
                <h3 className="font-bold text-xl mb-2 pr-12">Liontech</h3>
                <p className="text-sm opacity-85 mb-4">
                  Es un marketplace donde van a ver muchos servicios tecnológicos juveniles, modernos, excelentes tecnologías de diseño, muy profesionales y excelente seguridad.
                </p>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://www.lionchshop.com.co/" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition ${getBtnPrimary()}`}>Ver Demo</a>
                <a href="https://github.com/reyestbryan15-dot/lion-tech-web.git" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold border transition ${getBtnSecondary()}`}>Ver Código</a>
              </div>
            </div>

            {/* Proj 3 */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between relative ${getCardClass()}`}>
              <span className="absolute top-3 right-3 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">🔒 Secure</span>
              <div>
                <h3 className="font-bold text-xl mb-2 pr-12">Sambip</h3>
                <p className="text-sm opacity-85 mb-4">
                  Una página de educación tanto para empresas con cursos dentro de la página, por cursos personalizados, estudiantes independientes y profesores virtuales con seguridad excelente y buenas tecnologías.
                </p>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://sabimp.vercel.app/" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition ${getBtnPrimary()}`}>Ver Demo</a>
                <a href="https://github.com/reyestbryan15-dot/sabimp.git" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold border transition ${getBtnSecondary()}`}>Ver Código</a>
              </div>
            </div>

            {/* Proj 4 */}
            <div className={`p-5 rounded-xl border flex flex-col justify-between relative ${getCardClass()}`}>
              <span className="absolute top-3 right-3 text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">🔒 Secure</span>
              <div>
                <h3 className="font-bold text-xl mb-2 pr-12">Centro de belleza silena</h3>
                <p className="text-sm opacity-85 mb-4">
                  Una página estilo catálogo, algo básico y sencillo pero construida con excelentes tecnologías y segura.
                </p>
              </div>
              <div className="flex gap-2 mt-auto">
                <a href="https://centro-de-belleza-silena.vercel.app/" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold transition ${getBtnPrimary()}`}>Ver Demo</a>
                <a href="https://github.com/reyestbryan15-dot/centro-de-belleza-silena.git" target="_blank" rel="noopener noreferrer" className={`flex-1 text-center py-2 rounded-lg text-xs font-bold border transition ${getBtnSecondary()}`}>Ver Código</a>
              </div>
            </div>

          </div>
        </section>

        {/* Sección de Contacto Dedicada */}
        <section ref={contactRef} className="mt-10 scroll-mt-24">
          <h2 className="text-2xl font-bold border-b pb-2 flex items-center gap-2 mb-4 border-slate-200 dark:border-slate-800">
            ✉️ Contacto
          </h2>
          <p className="text-sm opacity-85 mb-6">
            ¿Tienes algún proyecto en mente o buscas un perfil con fuertes habilidades en desarrollo y ciberseguridad? ¡Hablemos! Puedes contactarme a través de cualquiera de los siguientes medios:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Correo */}
            <div onClick={copyEmail} className={`p-4 rounded-xl border cursor-pointer hover:scale-[1.02] transition duration-200 flex flex-col items-center text-center justify-center ${getCardClass()}`}>
              <span className="text-3xl mb-2">✉️</span>
              <h3 className="font-bold text-sm mb-1">Correo Electrónico</h3>
              <p className="text-xs text-blue-500 dark:text-blue-400 break-all">reyestbryan15@gmail.com</p>
              <span className="text-[10px] opacity-60 mt-2 bg-slate-500/10 px-2 py-0.5 rounded">Click para copiar</span>
            </div>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/bryan-toncel-434963316" target="_blank" rel="noopener noreferrer" className={`p-4 rounded-xl border hover:scale-[1.02] transition duration-200 flex flex-col items-center text-center justify-center ${getCardClass()}`}>
              <span className="text-3xl mb-2">👔</span>
              <h3 className="font-bold text-sm mb-1">LinkedIn Profesional</h3>
              <p className="text-xs text-blue-500 dark:text-blue-400">bryan-toncel-434963316</p>
              <span className="text-[10px] opacity-60 mt-2 bg-slate-500/10 px-2 py-0.5 rounded">Ir al perfil</span>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/573171933175" target="_blank" rel="noopener noreferrer" className={`p-4 rounded-xl border hover:scale-[1.02] transition duration-200 flex flex-col items-center text-center justify-center ${getCardClass()}`}>
              <span className="text-3xl mb-2">📱</span>
              <h3 className="font-bold text-sm mb-1">WhatsApp & Llamadas</h3>
              <p className="text-xs text-blue-500 dark:text-blue-400">+57 3171933175</p>
              <span className="text-[10px] opacity-60 mt-2 bg-slate-500/10 px-2 py-0.5 rounded">Enviar Mensaje</span>
            </a>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="text-center mt-16 text-xs opacity-70">
        <p>&copy; 2026 Bryan Reyes. Todos los derechos reservados de forma segura.</p>
        <p className="mt-1">Vite + React + Tailwind CSS Native Architecture</p>
      </footer>

      {/* Copy Email Notification Toast */}
      {toastVisible && (
        <div className="fixed bottom-6 right-6 bg-emerald-500 text-white font-bold px-4 py-2 rounded-lg shadow-xl z-[1000] animate-bounce text-xs md:text-sm">
          ¡Correo copiado al portapapeles! ✉️
        </div>
      )}

      {/* AI Button Trigger */}
      {!aiOpen && (
        <button onClick={() => setAiOpen(true)} className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white text-2xl w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition hover:scale-110 z-50">
          🤖
        </button>
      )}

      {/* AI Assistant Dialog */}
      {aiOpen && (
        <div className={`fixed bottom-6 right-6 w-80 rounded-2xl border shadow-2xl flex flex-col overflow-hidden z-50 ${getCardClass()}`}>
          <div className="bg-blue-600 text-white px-4 py-3 font-bold flex justify-between items-center">
            <span>Asistente IA - Bryan</span>
            <button onClick={() => setAiOpen(false)} className="text-white text-xl focus:outline-none">&times;</button>
          </div>
          <div className="h-64 p-4 overflow-y-auto space-y-2 text-xs flex flex-col">
            {chatHistory.map((item, index) => (
              <div key={index} className={`p-2 rounded-lg max-w-[85%] ${item.sender === 'user' ? 'bg-blue-600 text-white align-self-end ml-auto' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100 mr-auto'}`}>
                {item.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 p-2 flex gap-1">
            <input 
              type="text" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendAI()}
              placeholder="Pregúntame algo..." 
              className="flex-1 bg-transparent text-xs p-2 outline-none"
            />
            <button onClick={handleSendAI} className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 rounded-lg font-bold">Enviar</button>
          </div>
        </div>
      )}

    </div>
  );
}