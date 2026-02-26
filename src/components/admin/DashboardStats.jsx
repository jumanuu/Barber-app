import { useState, useEffect } from 'react';
import { getAllUsers } from '../../api/user.api';
import { getAllWorkers } from '../../api/worker.api';
import { getAllFranchises } from '../../api/franchise.api';
import { getAllAppointments, getAppointmentsByFranchise } from '../../api/appointment.api';

const DashboardStats = ({ franchiseId }) => {
  const [stats, setStats] = useState({
    users: 0,
    workers: 0,
    franchises: 0,
    appointments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, [franchiseId]);

  const loadStats = async () => {
    try {
      setLoading(true);
      
      let usersRes, workersRes, franchisesRes, appointmentsRes;

      if (franchiseId) {
        const franchiseRes = await getAllFranchises();
        const workersByFranchise = await getAllWorkers();
        const workersFiltered = workersByFranchise.data.filter(w => w.franchiseId?._id === franchiseId);
        
        const appointmentsFiltered = await getAppointmentsByFranchise(franchiseId);
        
        usersRes = { data: [] };
        workersRes = { data: workersFiltered };
        franchisesRes = { data: franchiseRes.data.filter(f => f._id === franchiseId) };
        appointmentsRes = { data: appointmentsFiltered.data };
      } else {
        [usersRes, workersRes, franchisesRes, appointmentsRes] = await Promise.all([
          getAllUsers(),
          getAllWorkers(),
          getAllFranchises(),
          getAllAppointments()
        ]);
      }

      setStats({
        users: usersRes.data.length,
        workers: workersRes.data.length,
        franchises: franchisesRes.data.length,
        appointments: appointmentsRes.data.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-400">Cargando estadísticas...</p>;
  }

  const statCards = [
    { title: 'Usuarios', value: stats.users, color: 'bg-blue-500' },
    { title: 'Trabajadores', value: stats.workers, color: 'bg-green-500' },
    { title: 'Citas Totales', value: stats.appointments, color: 'bg-amber-500' },
    { title: 'Franquicias', value: stats.franchises, color: 'bg-purple-500' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statCards.map((stat, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-full ${stat.color} flex items-center justify-center`}>
              <span className="text-white text-xl font-bold">{stat.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
