import { useEffect, useState } from 'react';
import { comicsApi, editorialesApi } from '../api';

// Valores iniciales del formulario (los 5 atributos de Comic + la editorial)
const FORM_VACIO = {
  titulo: '',
  numeroEdicion: '',
  fechaPublicacion: '',
  precio: '',
  esPrimeraEdicion: false,
  editorialId: '',
};

export default function Comics() {
  const [comics, setComics] = useState([]);
  const [editoriales, setEditoriales] = useState([]); // opciones del <select>
  const [form, setForm] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState('');

  const cargar = async () => {
    try {
      const [listaComics, listaEditoriales] = await Promise.all([
        comicsApi.listar(),
        editorialesApi.listar(),
      ]);
      setComics(listaComics);
      setEditoriales(listaEditoriales);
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
    // La API espera la relación como { editorial: { id } }
    const datos = {
      titulo: form.titulo,
      numeroEdicion: Number(form.numeroEdicion),
      fechaPublicacion: form.fechaPublicacion,
      precio: Number(form.precio),
      esPrimeraEdicion: form.esPrimeraEdicion,
      editorial: { id: form.editorialId },
    };
    try {
      if (editandoId) {
        await comicsApi.actualizar(editandoId, datos);
      } else {
        await comicsApi.crear(datos);
      }
      cancelar();
      cargar();
    } catch (e) {
      setError(e.message);
    }
  };

  const editar = (comic) => {
    setEditandoId(comic.id);
    setForm({
      titulo: comic.titulo,
      numeroEdicion: comic.numeroEdicion ?? '',
      fechaPublicacion: comic.fechaPublicacion ?? '',
      precio: comic.precio ?? '',
      esPrimeraEdicion: Boolean(comic.esPrimeraEdicion),
      editorialId: comic.editorial?.id ?? '',
    });
  };

  const cancelar = () => {
    setEditandoId(null);
    setForm(FORM_VACIO);
  };

  const eliminar = async (comic) => {
    if (!window.confirm(`¿Eliminar el cómic "${comic.titulo}"?`)) return;
    setError('');
    try {
      await comicsApi.eliminar(comic.id);
      if (editandoId === comic.id) cancelar();
      cargar();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section>
      <h2>{editandoId ? 'Editar cómic' : 'Nuevo cómic'}</h2>

      {editoriales.length === 0 && (
        <p className="aviso">Primero crea una editorial para poder asignarla al cómic.</p>
      )}

      <form onSubmit={guardar} className="formulario">
        <label>
          Título
          <input name="titulo" value={form.titulo} onChange={cambiar} required />
        </label>
        <label>
          Número de edición
          <input
            name="numeroEdicion"
            type="number"
            value={form.numeroEdicion}
            onChange={cambiar}
            required
          />
        </label>
        <label>
          Fecha de publicación
          <input
            name="fechaPublicacion"
            type="date"
            value={form.fechaPublicacion}
            onChange={cambiar}
            required
          />
        </label>
        <label>
          Precio
          <input
            name="precio"
            type="number"
            step="0.01"
            min="0"
            value={form.precio}
            onChange={cambiar}
            required
          />
        </label>
        <label>
          Editorial
          <select name="editorialId" value={form.editorialId} onChange={cambiar} required>
            <option value="">-- Selecciona una editorial --</option>
            {editoriales.map((ed) => (
              <option key={ed.id} value={ed.id}>
                {ed.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="check">
          <input
            name="esPrimeraEdicion"
            type="checkbox"
            checked={form.esPrimeraEdicion}
            onChange={cambiar}
          />
          Primera edición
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

      <h2>Cómics</h2>
      <table>
        <thead>
          <tr>
            <th>Título</th>
            <th>N.º edición</th>
            <th>Publicación</th>
            <th>Precio</th>
            <th>1.ª edición</th>
            <th>Editorial</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {comics.length === 0 && (
            <tr>
              <td colSpan="7" className="vacio">No hay cómics registrados</td>
            </tr>
          )}
          {comics.map((c) => (
            <tr key={c.id}>
              <td>{c.titulo}</td>
              <td>{c.numeroEdicion}</td>
              <td>{c.fechaPublicacion}</td>
              <td>${c.precio?.toFixed(2)}</td>
              <td>{c.esPrimeraEdicion ? 'Sí' : 'No'}</td>
              <td>{c.editorial?.nombre ?? '—'}</td>
              <td className="acciones">
                <button onClick={() => editar(c)}>Editar</button>
                <button className="peligro" onClick={() => eliminar(c)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
