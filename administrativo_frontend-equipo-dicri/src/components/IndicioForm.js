import React, { useState } from 'react';
import { crearIndicio } from '../api/indicios.api';

export default function IndicioForm({ idExpediente, idTecnico, onCreated }) {
  const [form, setForm] = useState({
    descripcion: '',
    color: '',
    tamano: '',
    peso: '',
    ubicacion: '',
  });

  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMensaje(null);

    try {
      await crearIndicio({
        idExpediente,
        idTecnicoRegistra: idTecnico,
        descripcion: form.descripcion,
        color: form.color || null,
        tamano: form.tamano || null,
        peso: form.peso ? Number(form.peso) : null,
        ubicacion: form.ubicacion || null,
      });

      setMensaje('Indicio creado correctamente.');

      setForm({
        descripcion: '',
        color: '',
        tamano: '',
        peso: '',
        ubicacion: '',
      });

      if (onCreated) onCreated();
    } catch (err) {
      console.error(err);
      setError('Hubo un error al guardar el indicio.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form style={{ padding: 16, border: '1px solid #ccc', borderRadius: 8 }} onSubmit={handleSubmit}>
      <h3>Registrar Indicio</h3>

      {mensaje && <p style={{ color: 'green' }}>{mensaje}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <label>Descripción *</label>
      <textarea
        required
        name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        rows="3"
        style={{ width: '100%' }}
      />

      <label>Color</label>
      <input
        name="color"
        value={form.color}
        onChange={handleChange}
        style={{ width: '100%' }}
      />

      <label>Tamaño</label>
      <input
        name="tamano"
        value={form.tamano}
        onChange={handleChange}
        style={{ width: '100%' }}
      />

      <label>Peso</label>
      <input
        name="peso"
        type="number"
        step="0.01"
        value={form.peso}
        onChange={handleChange}
        style={{ width: '100%' }}
      />

      <label>Ubicación</label>
      <input
        name="ubicacion"
        value={form.ubicacion}
        onChange={handleChange}
        style={{ width: '100%' }}
      />

      <button type="submit" disabled={loading} style={{ marginTop: 12 }}>
        {loading ? 'Guardando...' : 'Guardar Indicio'}
      </button>
    </form>
  );
}
