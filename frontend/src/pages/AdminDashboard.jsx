import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  return (
    <>
      <div className="p-6">
        <div className="flex justify-between mb-4">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        </div>

        <p>
          Welcome, <strong>{user?.name}</strong> 👋
        </p>

        <div className="mt-4">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => {
              window.location.href = "/create-event";
            }}
          >
            Create New Event
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-500 shadow rounded">
            <h3 className="font-semibold">Total Users</h3>
            <p className="text-2xl mt-2">128</p>
          </div>

          <div className="p-4 bg-gray-500 shadow rounded">
            <h3 className="font-semibold">Active Sessions</h3>
            <p className="text-2xl mt-2">32</p>
          </div>

          <div className="p-4 bg-gray-500 shadow rounded">
            <h3 className="font-semibold">Revenue</h3>
            <p className="text-2xl mt-2">$4,200</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </>
  );
}
