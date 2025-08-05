// src/components/ModuleCard.tsx

import React from 'react';

// Modelo de dados: define a estrutura de um módulo de aprendizado.
export interface ModuleData {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  level: number;
  isLocked?: boolean;
}

// Props do componente: define que o componente recebe um objeto 'module'.
export interface ModuleCardProps {
  module: ModuleData;
}

// O componente renderiza o card e é envolvido pela div de coluna do Bootstrap.
const ModuleCard: React.FC<ModuleCardProps> = ({ module }) => {
  const cardClasses = `card h-100 shadow-sm ${module.isLocked ? 'bg-light' : ''}`;
  const imageClasses = `card-img-top ${module.isLocked ? 'opacity-50' : ''}`;
  const buttonClasses = `btn mt-auto ${module.isLocked ? 'btn-secondary disabled' : 'btn-primary'}`;

  return (
    <div className="col-md-4 mb-4">
      <div className={cardClasses}>
        {/* Renderização condicional para o estado de bloqueio */}
        {module.isLocked && (
          <div className="position-absolute top-0 start-0 p-2 z-1">
            <i className="bi bi-lock-fill fs-4 text-muted"></i>
          </div>
        )}
        
        <div className="position-absolute top-0 end-0 p-2 z-1">
            <span className="badge bg-dark">Nível {module.level}</span>
        </div>

        <img
          src={module.imageUrl}
          className={imageClasses}
          alt={module.title}
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body text-center d-flex flex-column">
          <h5 className="card-title">{module.title}</h5>
          <p className="card-text text-muted flex-grow-1">{module.description}</p>
          <a href="#" className={buttonClasses}>
            {module.isLocked ? 'Bloqueado' : 'Iniciar Módulo'}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ModuleCard;