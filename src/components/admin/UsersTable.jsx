import { useState, useEffect } from 'react';
import { getAllUsers, deleteUser } from '../../api/user.api';
import { getAppointmentsByFranchise } from '../../api/appointment.api';

const UsersTable = ({ franchiseId }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, [franchiseId]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      
      if (franchiseId) {
        const { data: appointments } = await getAppointmentsByFranchise(franchiseId);
        const userIds = [...new Set(appointments.map(apt => apt.userId?._id))];
        const { data: allUsers } = await getAllUsers();
        setUsers(allUsers.filter(u => userIds.includes(u._id)));
      } else {
        const { data } = await getAllUsers();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await deleteUser(id);
        loadUsers();
      } catch (error) {
        alert('Error al eliminar usuario');
      }
    }
  };

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-400">Cargando usuarios...</p>;
  }

  if (users.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">No hay usuarios con citas en esta sede</p>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Nombre</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Teléfono</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Rol</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Acciones</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {users.map((user) => (
            <tr key={user._id} className="dark:hover:bg-gray-700">
              <td className="px-6 py-4 whitespace-nowrap text-gray-900 dark:text-white">{user.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{user.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300">{user.phone}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 rounded text-xs ${
                  user.role === 'admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  onClick={() => handleDelete(user._id)}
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

export default UsersTable;
