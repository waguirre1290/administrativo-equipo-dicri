import React, { useEffect, useState } from 'react';
import IndicioForm from '../components/IndicioForm';
import { obtenerIndicios } from '../api/indicios.api';

export default function ExpedienteDetalle() {
  const idExpediente = 1; // prueba — luego viene dinámico
  const idTecnico = 2;    // tu técnico real

  const [indicios, setIndicios] = useState([]);

  const cargarIndicios = async () => {
    const response = await obtenerIndicios();
    setIndicios(response.data.data || response.data);
  };

  useEffect(() => {
    cargarIndicios();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Expediente #{idExpediente}</h2>

      <IndicioForm
        idExpediente={idExpediente}
        idTecnico={idTecnico}
        onCreated={cargarIndicios}
      />

      <h3 style={{ marginTop: 30 }}>Indicios registrados</h3>
      <ul>
        {indicios.map((ind) => (
          <li key={ind.IdIndicio}>
            {ind.Descripcion} — {ind.Color} ({ind.Ubicacion})
          </li>
        ))}
      </ul>
    </div>
  );
}
