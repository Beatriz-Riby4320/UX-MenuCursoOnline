import './App.css';

function App() {
  return (
    <div className="App">
      <ul className="menu">
        <li><a href="#">Início</a></li>
        <li className="dropdown">
          <a href="#">Cursos</a>
          <ul className="submenu">
            <li className="dropdown">
              <a href="#">Programação</a>
              <ul className="submenu lateral">
                <li className="dropdown">
                  <a href="#">Front-end</a>
                  <ul className="subdosub">
                    <li><a href="#">React</a></li>
                  </ul>
                </li>
                <li className="dropdown">
                  <a href="#">Back-end</a>
                  <ul className="subdosub">
                    <li><a href="#">Node.js</a></li>
                  </ul>
                </li>
                <li><a href="#">Full Stack</a></li>
          </ul>
        </li>
            <li className="dropdown">
              <a href="#">Design</a>
              <ul className="submenu lateral">
                <li><a href="#">UX</a></li>
                <li><a href="#">Prototipagem</a></li>
                <li><a href="#">Design Gráfico</a></li>
              </ul>
            </li>
        <li><a href="#">Blog</a></li>
          </ul>
        </li>
        <li><a href="#">Contato</a></li>
        <li><a href="#">Minha Conta</a></li>
      </ul>
      <main>
        <h1>Bem-vindo ao nosso site!</h1>
        <p>Explore nossos <a href="#">Cursos</a>.</p>
        
                           
      </main>
    </div>
  );
}

export default App