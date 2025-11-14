import './App.css';
import { useState } from "react";

const equiposIniciales = [
  { nombre: "Equipo A1", ex: 18 },
  { nombre: "Equipo A2", ex: 15 },
  { nombre: "Equipo A3", ex: 12 },
  { nombre: "Equipo A4", ex: 10 },

  { nombre: "Equipo B1", ex: 17 },
  { nombre: "Equipo B2", ex: 14 },
  { nombre: "Equipo B3", ex: 11 },
  { nombre: "Equipo B4", ex: 9 },

  { nombre: "Equipo C1", ex: 16 },
  { nombre: "Equipo C2", ex: 13 },
  { nombre: "Equipo C3", ex: 12 },
  { nombre: "Equipo C4", ex: 8 },

  { nombre: "Equipo D1", ex: 19 },
  { nombre: "Equipo D2", ex: 14 },
  { nombre: "Equipo D3", ex: 10 },
  { nombre: "Equipo D4", ex: 7 },
];

function App() {
  const [fase, setFase] = useState(1);

  const [fase1, setFase1] = useState(equiposIniciales);
  const [fase2, setFase2] = useState({ izquierda: [], derecha: [] });
  const [fase3, setFase3] = useState({ izquierda: [], derecha: [] });
  const [final, setFinal] = useState({ izquierda: [], derecha: [] });
  const [ganador, setGanador] = useState(null);

  
  const avanzarFase = () => {
    if (fase === 1) {
      const sorted = [...fase1].sort((a,b)=> b.ex - a.ex).slice(0,8);
      setFase2({ izquierda: sorted.slice(0,4), derecha: sorted.slice(4,8) });
      setFase(2);
    } else if (fase === 2) {
      const all = [...fase2.izquierda, ...fase2.derecha].sort((a,b)=> b.ex - a.ex).slice(0,4);
      setFase3({ izquierda: all.slice(0,2), derecha: all.slice(2,4) });
      setFase(3);
    } else if (fase === 3) {
      const all = [...fase3.izquierda, ...fase3.derecha].sort((a,b)=> b.ex - a.ex).slice(0,2);
      setFinal({ izquierda: [all[0]], derecha: [all[1]] });
      setFase(4);
    } else if (fase === 4) {
      const winner = [...final.izquierda, ...final.derecha].sort((a,b)=> b.ex - a.ex)[0];
      setGanador(winner);
      setFase(5);
    }
  };

  return (
    <div className="titulo">
      <h1>Cuadro de Clasificación</h1>
      <Bracket 
        fase1={fase1}
        fase2={fase2}
        fase3={fase3}
        final={final}
        ganador={ganador}
      />
      {fase < 5 && (
        <button className="boton" onClick={avanzarFase}>Siguiente Fase</button>
      )}
    </div>
  );

}function Bracket({ fase1, fase2, fase3, final, ganador }) {
  const grupoA = fase1.slice(0,4);
  const grupoB = fase1.slice(4,8);
  const grupoC = fase1.slice(8,12);
  const grupoD = fase1.slice(12,16);

  return (
    <div className="bracket">

      <div className="col izquierda">
        <h2>Grupo A</h2>
        {grupoA.map(e => <div className="equipo" key={e.nombre}>{e.nombre}</div>)}

        <h2>Grupo B</h2>
        {grupoB.map(e => <div className="equipo" key={e.nombre}>{e.nombre}</div>)}
      </div>
      <div className="col centro">
        {fase2.izquierda.length > 0 && (
          <div className="fase-container">
            <div className="subcol izquierda">
              {fase2.izquierda.map(e => <div className="equipo fase2" key={e.nombre}>{e.nombre}</div>)}
            </div>
            <div className="subcol derecha">
              {fase2.derecha.map(e => <div className="equipo fase2" key={e.nombre}>{e.nombre}</div>)}
            </div>
          </div>
        )}

        {fase3.izquierda.length > 0 && (
          <div className="fase-container">
            <div className="subcol izquierda">
              {fase3.izquierda.map(e => <div className="equipo fase3" key={e.nombre}>{e.nombre}</div>)}
            </div>
            <div className="subcol derecha">
              {fase3.derecha.map(e => <div className="equipo fase3" key={e.nombre}>{e.nombre}</div>)}
            </div>
          </div>
        )}

        {final.izquierda.length > 0 && (
          <div className="fase-container">
            <div className="subcol izquierda">
              {final.izquierda.map(e => <div className="equipo final" key={e.nombre}>{e.nombre}</div>)}
            </div>
            <div className="subcol derecha">
              {final.derecha.map(e => <div className="equipo final" key={e.nombre}>{e.nombre}</div>)}
            </div>
          </div>
        )}
  
        {ganador && (
          <div className="ganador-box">🏆 Ganador: {ganador.nombre}</div>
        )}
      </div>

      <div className="col derecha">
        <h2>Grupo C</h2>
        {grupoC.map(e => <div className="equipo" key={e.nombre}>{e.nombre}</div>)}

        <h2>Grupo D</h2>
        {grupoD.map(e => <div className="equipo" key={e.nombre}>{e.nombre}</div>)}
      </div>
    </div>
  );
}

export default App;


