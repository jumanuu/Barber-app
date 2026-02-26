import { useState, useEffect } from 'react';
import { getAllWorkers, deleteWorker } from '../../api/worker.api';

const WorkersTable = ({ franchiseId }) => {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWorkers();
  }, [franchiseId]);

  const loadWorkers = async () => {
    try {
      setLoading(true);
      const { data } = await getAllWorkers();
      
      if (franchiseId) {
        setWorkers(data.filter(w => w.franchiseId?._id === franchiseId));
      } else {
        setWorkers(data);
      }
    } catch (error) {
      console.error('Error loading workers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este trabajador?')) {
      try {
        await deleteWorker(id);
        loadWorkers();
      } catch (error) {
        alert('Error al eliminar trabajador');
      }
    }
  };

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-400">Cargando trabajadores...</p>;
  }

  if (workers.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No hay trabajadores en esta sede</p>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Nombre</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Franquicia</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Especialidades</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Estado</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Acciones</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {workers.map((worker) => (
            <tr key={worker._id} className="dark:hover:bg-gray-700">
              <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">{worker.userId?.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{worker.userId?.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{worker.franchiseId?.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">
                {worker.specialties?.join(', ') || '-'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 rounded text-xs ${
                  worker.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {worker.isActive ? 'Activo' : 'Inactivo'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  onClick={() => handleDelete(worker._id)}
                  className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default WorkersTable;
