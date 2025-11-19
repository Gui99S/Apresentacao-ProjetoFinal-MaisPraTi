import Presentation from './components/Presentation';
import { colors } from './colors';
import './App.css';

function App() {
  const slides = [
    // Slide 1 - Capa
    {
      content: (
        <div className="cover-slide">
          <h1>Soc<span style={{ color: "var(--color-primary)" }}>ia</span>l Tr<span style={{ color: "var(--color-primary)" }}>ia</span>l</h1>
          <p className="subtitle">Desenvolvido por Guilherme Santos</p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.bgDark} 0%, ${colors.primary}20 100%)`
    },

    // Slide 2 - O que é?
    {
      content: (
        <div>
          <h2>O que é a Social Trial?</h2>
          <p>
            Uma plataforma de rede social que utiliza um sistema de mock-bots para simular um ecossistema de rede social ativo, replicando a complexidade 
            de um produto real em funcionamento.
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.primary}20 0%, ${colors.secondary}20 100%)`
    },

    // Slide 3 - Público-alvo
    {
      content: (
        <div>
          <h2>Público-Alvo</h2>
          <p>
            Pela sua natureza generalista, o projeto visa o <span className="highlight">público geral</span>, não se restringindo a um grupo demográfico específico.
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.secondary}20 0%, ${colors.accent}20 100%)`
    },

    // Slide 4 - Diferencial Técnico
    {
      content: (
        <div>
          <h2>Diferencial Técnico: Mock-Bots</h2>
          <p>
            Sistema de mock-bots implementado em <span className="highlight">Python com a biblioteca APScheduler</span>, 
            onde 10 bots com "personalidades" distintas realizam atividades autônomas programadas.
          </p>
          <p>
            Os bots enviam mensagens diretas esporadicamente, postam conteúdo gerado a partir de seus templates de personalidade e respondem mensagens, simulando uma plataforma social <span className="highlight">ativa e dinâmica</span>.
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.accent}20 0%, ${colors.info}20 100%)`
    },

    // Slide 5 - Arquitetura & Stack
    {
      content: (
        <div>
          <h2>Arquitetura & Stack Tecnológica</h2>
          <p>
            <span className="highlight">Frontend:</span> React e CSS
          </p>
          <p>
            <span className="highlight">Backend:</span> FastAPI + PostgreSQL, containerização Docker, 
            e deploy em produção via Netlify (frontend) + Render (backend).
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.info}20 0%, ${colors.success}20 100%)`
    },

    // Slide 6 - Funcionalidades Principais
    {
      content: (
        <div>
          <h2>Funcionalidades</h2>
          <p>
            • Sistema de amizades 
            <br />• Mensagens em tempo real (WebSocket) 
            <br />• Comunidades categorizadas 
            <br />• Marketplace 
            <br />• Galeria de fotos 
            <br />• Autenticação JWT 
            <br />• Responsividade
            <br />• Temas claro/escuro 
            <br />• Internacionalização em 3 idiomas: português, inglês e espanhol 
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.success}20 0%, ${colors.primary}20 100%)`
    },

    // Slide 7 - Conclusão
    {
      content: (
        <div className="cover-slide">
          <h2>Obrigado pela atenção!</h2>
          <p className="subtitle">
            Alguma pergunta?
          </p>
        </div>
      ),
      background: `linear-gradient(to right, ${colors.primary}20 0%, ${colors.bgDark} 100%)`
    },
  ];

  return <Presentation slides={slides} />;
}

export default App;
