import { useEffect, useState } from 'react';
import { editorialesApi } from '../api';

// Valores iniciales del formulario (los 5 atributos de Editorial)
const FORM_VACIO = {
  nombre: '',
  paisOrigen: '',
  anioFundacion: '',
  sitioWeb: '',
  activa: true,
};

export default function Editoriales() {
  const [editoriales, setEditoriales] = useState([]);
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null); // null = creando, id = editando
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      setEditoriales(await editorialesApi.listar());
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    setError('');
    const datos = { ...form, anioFundacion: Number(form.anioFundacion) };
    try {
      if (editandoId) {
        await editorialesApi.actualizar(editandoId, datos);
      } else {
        await editorialesApi.crear(datos);
      }
      cancelar();
      cargar();
    } catch (e) {
      setError(e.message);
    }
  };

  const editar = (editorial) => {
    setEditandoId(editorial.id);
    setForm({
      nombre: editorial.nombre,
      paisOrigen: editorial.paisOrigen ?? '',
      anioFundacion: editorial.anioFundacion ?? '',
      sitioWeb: editorial.sitioWeb ?? '',
      activa: Boolean(editorial.activa),
    });
  };

  const cancelar = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
  };

  const eliminar = async (editorial) => {
    if (!window.confirm(`¿Eliminar la editorial "${editorial.nombre}"?`)) return;
    setError('');
    try {
      await editorialesApi.eliminar(editorial.id);
      if (editandoId === editorial.id) cancelar();
      cargar();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section>
      <h2>{editandoId ? 'Editar editorial' : 'Nueva editorial'}</h2>

      <form onSubmit={guardar} className="formulario">
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={cambiar} required />
        </label>
        <label>
          País de origen
          <input name="paisOrigen" value={form.paisOrigen} onChange={cambiar} required />
        </label>
        <label>
          Año de fundación
          <input
            name="anioFundacion"
            type="number"
            value={form.anioFundacion}
            onChange={cambiar}
            required
          />
        </label>
        <label>
          Sitio web
          <input name="sitioWeb" type="url" value={form.sitioWeb} onChange={cambiar} required />
        </label>
        <label className="check">
          <input name="activa" type="checkbox" checked={form.activa} onChange={cambiar} />
          Activa
        </label>
        <div className="acciones">
          <button type="submit">{editandoId ? 'Guardar cambios' : 'Crear'}</button>
          {editandoId && (
            <button type="button" className="secundario" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      <h2>Editoriales</h2>
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>País</th>
            <th>Fundación</th>
            <th>Sitio web</th>
            <th>Activa</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {editoriales.length === 0 && (
            <tr>
              <td colSpan="6" className="vacio">No hay editoriales registradas</td>
            </tr>
          )}
          {editoriales.map((ed) => (
            <tr key={ed.id}>
              <td>{ed.nombre}</td>
              <td>{ed.paisOrigen}</td>
              <td>{ed.anioFundacion}</td>
              <td>
                <a href={ed.sitioWeb} target="_blank" rel="noreferrer">{ed.sitioWeb}</a>
              </td>
              <td>{ed.activa ? 'Sí' : 'No'}</td>
              <td className="acciones">
                <button onClick={() => editar(ed)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(ed)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
