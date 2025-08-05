// src/App.tsx

import { useState, useRef, useLayoutEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import ModuleCard, { type ModuleData } from './components/ModuleCard';

function App() {
  const appTitle: string = "HandMind";
  const subTitle: string = "Sua jornada para aprender Libras começa aqui!";
  
  const [modules, setModules] = useState<ModuleData[]>([
    {
      id: 1,
      title: "Alfabeto Manual",
      description: "Aprenda os sinais que representam cada letra do alfabeto.",
      level: 1,
      imageUrl: "images/alfabeto.png",
      isLocked: false,
    },
    {
      id: 2,
      title: "Saudações",
      description: "Comunique-se com 'Oi', 'Tudo bem?', 'Bom dia' e mais.",
      level: 2,
      imageUrl: "images/saudacoes.png",
      isLocked: false,
    },
    {
      id: 3,
      title: "Números",
      description: "Domine os números de 0 a 100 em Libras.",
      level: 3,
      imageUrl: "images/numeros.jpg",
      isLocked: true,
    },
    {
      id: 4,
      title: "Família",
      description: "Aprenda a sinalizar 'mãe', 'pai', 'irmão' e outros membros.",
      level: 4,
      imageUrl: "images/familia.png",
      isLocked: true,
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [containerHeight, setContainerHeight] = useState<number | 'auto'>('auto');
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
  
    if (searchTerm === '' && containerRef.current) {
      setContainerHeight(containerRef.current.offsetHeight);
    }
  }, [searchTerm, modules]); 


  const addNewModule = () => {
    const newModule: ModuleData = {
      id: modules.length + 1,
      title: 'Novo Módulo',
      description: 'Em breve: um novo desafio de Libras para você!',
      level: modules.length + 1,
      imageUrl: 'images/novo.png',
      isLocked: true
    };
    setModules([...modules, newModule]);
  };
  
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };
  
  const filteredModules = modules.filter(module =>
    module.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid bg-light min-vh-100">
      <header
        className="py-5 px-3 mb-4 text-white text-center"
        style={{ backgroundColor: '#005f73' }}
      >
        <div className="container">
          <h1 className="display-4 fw-bold">{appTitle}</h1>
          <p className="lead col-lg-8 mx-auto">{subTitle}</p>
        </div>
      </header>

      <main className="container">
        
        <section className="my-4">
          <div className="row">
            <div className="col-md-8 mx-auto">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar módulo pelo título..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>
              </div>
            </div>
          </div>
        </section>
        
        {/* A aplicação da altura mínima na seção continua a mesma */}
        <section className="my-5" style={{ minHeight: containerHeight }}>
          <h2 className="text-center mb-4">Módulos de Aprendizado</h2>
          <div ref={containerRef} className="row justify-content-center"> 
            {filteredModules.length > 0 ? (
              filteredModules.map(module => (
                <ModuleCard
                  key={module.id}
                  module={module}
                />
              ))
            ) : (
              <div className="col-12 text-center">
                <p className="lead text-muted">Nenhum módulo encontrado com o termo "{searchTerm}".</p>
              </div>
            )}
          </div>
        </section>
        
        <section className="my-5">
          <div className="col-md-4 mx-auto">
            <button className="btn btn-outline-success w-100" onClick={addNewModule}>
              Adicionar Novo Módulo (Teste)
            </button>
          </div>
        </section>

      </main>

      <footer className="mt-5 py-4 border-top">
        <p className="text-center text-muted">
          &copy; {new Date().getFullYear()} Lucas Marques da Cunha - Projeto HandMind.
        </p>
      </footer>
    </div>
  );
}

export default App;