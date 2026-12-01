import { useState } from 'react';
import Editoriales from './components/Editoriales';
import Comics from './components/Comics';

// Vista principal: dos pestañas, una por entidad
export default function App() {
  const [vista, setVista] = useState('editoriales');

  return (
    <div className="contenedor">
      <header>
        <h1>Universo Cómic</h1>
        <nav>
          <button
            className={vista === 'editoriales' ? 'activa' : ''}
            onClick={() => setVista('editoriales')}
          >
            Editoriales
          </button>
          <button
            className={vista === 'comics' ? 'activa' : ''}
            onClick={() => setVista('comics')}
          >
            Cómics
          </button>
        </nav>
      </header>

      <main>{vista === 'editoriales' ? <Editoriales /> : <Comics />}</main>
    </div>
  );
}
