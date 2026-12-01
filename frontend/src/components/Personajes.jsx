import { useState } from 'react';
import { EQUIPOS, PERSONAJES } from '../data/personajes';

const ROLES = {
  heroe: { texto: 'Héroe', clase: 'insignia--verde' },
  antiheroe: { texto: 'Antihéroe', clase: 'insignia--dorada' },
  villano: { texto: 'Villano', clase: 'insignia--roja' },
};

// "Doctor Doom" -> "DD", "Thor" -> "TH"
const iniciales = (nombre) => {
  const palabras = nombre.replace(/[^\p{L}\s]/gu, '').split(/\s+/).filter(Boolean);
  return palabras.length > 1
    ? (palabras[0][0] + palabras[1][0]).toUpperCase()
    : palabras[0].slice(0, 2).toUpperCase();
};

// Número estable a partir del id, para que cada emblema sea distinto
const semilla = (texto) => [...texto].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 9973, 7);

/**
 * Emblema original (SVG generado): marco hexagonal, anillo de marcas y las iniciales.
 * No usa logos ni imágenes oficiales.
 */
function Emblema({ personaje, grande = false }) {
  const color = EQUIPOS[personaje.equipo].color;
  const s = semilla(personaje.id);
  const marcas = 8 + (s % 5) * 2; // entre 8 y 16 marcas en el anillo
  const giro = s % 360;
  const tam = grande ? 220 : 120;

  return (
    <svg viewBox="0 0 120 120" width={tam} height={tam} className="emblema" aria-hidden="true">
      <defs>
        <radialGradient id={`brillo-${personaje.id}`} cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor={color} stopOpacity="0.55" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill={`url(#brillo-${personaje.id})`} />
      <g className="emblema-anillo" style={{ transformOrigin: '60px 60px', transform: `rotate(${giro}deg)` }}>
        {Array.from({ length: marcas }, (_, i) => (
          <rect
            key={i}
            x="58.5"
            y="6"
            width="3"
            height={i % 2 ? 6 : 10}
            fill={color}
            opacity={i % 2 ? 0.45 : 0.9}
            transform={`rotate(${(360 / marcas) * i} 60 60)`}
          />
        ))}
      </g>
      <polygon
        points="60,22 93,41 93,79 60,98 27,79 27,41"
        fill="rgba(5,7,10,0.85)"
        stroke={color}
        strokeWidth="2"
      />
      <polygon
        points="60,30 86,45 86,75 60,90 34,75 34,45"
        fill="none"
        stroke={color}
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <text
        x="60"
        y="61"
        textAnchor="middle"
        dominantBaseline="central"
        fill="#fff"
        fontFamily="Bebas Neue, Impact, sans-serif"
        fontSize="30"
        letterSpacing="1"
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      >
        {iniciales(personaje.nombre)}
      </text>
    </svg>
  );
}

// Muestra la imagen propia si existe; si no, el emblema
function Retrato({ personaje, grande }) {
  const [fallo, setFallo] = useState(false);
  if (personaje.imagen && !fallo) {
    return (
      <img
        className="retrato-imagen"
        src={personaje.imagen}
        alt={personaje.nombre}
        onError={() => setFallo(true)}
      />
    );
  }
  return <Emblema personaje={personaje} grande={grande} />;
}

export default function Personajes() {
  const [equipo, setEquipo] = useState('todos');
  const [soloTrailer, setSoloTrailer] = useState(false);

  const villano = PERSONAJES.find((p) => p.rol === 'villano');
  const resto = PERSONAJES.filter(
    (p) =>
      p.rol !== 'villano' &&
      (equipo === 'todos' || p.equipo === equipo) &&
      (!soloTrailer || p.enTrailer),
  );

  const enTrailer = PERSONAJES.filter((p) => p.enTrailer).length;

  return (
    <div className="personajes">
      {/* Amenaza principal */}
      <section className="panel amenaza" style={{ '--color-equipo': EQUIPOS[villano.equipo].color }}>
        <div className="amenaza-retrato">
          <Retrato personaje={villano} grande />
        </div>
        <div className="amenaza-info">
          <span className="panel-codigo amenaza-codigo">⚠ Amenaza nivel omega · {EQUIPOS[villano.equipo].nombre}</span>
          <h2 className="amenaza-nombre">{villano.nombre}</h2>
          <p className="amenaza-identidad">
            {villano.identidad} · interpretado por <strong>{villano.actor}</strong>
          </p>
          <p className="amenaza-descripcion">{villano.descripcion}</p>
          <div className="amenaza-datos">
            <div>
              <strong>{enTrailer}</strong>
              <span>personajes vistos en los tráilers</span>
            </div>
            <div>
              <strong>{PERSONAJES.length - enTrailer}</strong>
              <span>confirmados sin aparecer aún</span>
            </div>
            <div>
              <strong>18·12·2026</strong>
              <span>estreno en cines</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filtros */}
      <div className="filtro-equipos" role="group" aria-label="Filtrar por equipo">
        <button
          className={`chip ${equipo === 'todos' ? 'chip--activo' : ''}`}
          onClick={() => setEquipo('todos')}
        >
          Todos
        </button>
        {Object.entries(EQUIPOS)
          .filter(([clave]) => clave !== 'latveria')
          .map(([clave, info]) => (
            <button
              key={clave}
              className={`chip ${equipo === clave ? 'chip--activo' : ''}`}
              style={{ '--color-equipo': info.color }}
              onClick={() => setEquipo(clave)}
            >
              <span className="chip-punto" />
              {info.nombre}
            </button>
          ))}
        <label className="interruptor interruptor--chip">
          <input type="checkbox" checked={soloTrailer} onChange={(e) => setSoloTrailer(e.target.checked)} />
          <span className="interruptor-pista" />
          <span>Solo vistos en tráiler</span>
        </label>
      </div>

      {/* Tarjetas */}
      <div className="rejilla-personajes">
        {resto.map((p) => {
          const info = EQUIPOS[p.equipo];
          return (
            <article
              key={p.id}
              className={`panel tarjeta-personaje ${p.enTrailer ? '' : 'tarjeta-personaje--pendiente'}`}
              style={{ '--color-equipo': info.color }}
            >
              <div className="tarjeta-retrato">
                <Retrato personaje={p} />
              </div>
              <div className="tarjeta-cuerpo">
                <span className="tarjeta-equipo">{info.nombre}</span>
                <h3>{p.nombre}</h3>
                <p className="tarjeta-identidad">{p.identidad}</p>
                <p className="tarjeta-actor">{p.actor}</p>
                <p className="tarjeta-descripcion">{p.descripcion}</p>
                <div className="tarjeta-insignias">
                  <span className={`insignia ${ROLES[p.rol].clase}`}>{ROLES[p.rol].texto}</span>
                  {p.enTrailer ? (
                    <span className="insignia insignia--gris">▶ En tráiler</span>
                  ) : (
                    <span className="insignia insignia--gris">Sin aparecer</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
        {resto.length === 0 && <p className="vacio">Ningún personaje coincide con los filtros.</p>}
      </div>

      <p className="nota-fuentes">
        Personajes según la cobertura de prensa de los tráilers oficiales. Emblemas originales generados
        por la app; no se usan imágenes ni logos oficiales.
      </p>
    </div>
  );
}
