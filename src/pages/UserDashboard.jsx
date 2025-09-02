import React from "react";

function UserDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <button
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
            onClick={() => window.location.href = "/login"}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Info Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg col-span-1 md:col-span-1">
          <h2 className="text-xl font-bold mb-4">User Information</h2>
          <p><strong>Name:</strong> Hanzala Khan</p>
          <p><strong>Email:</strong> hanzala130q@gmail.com</p>
          <p><strong>Role:</strong> User</p>
        </div>

        {/* Stats Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4">Statistics</h2>
          <div className="space-y-2">
            <p>Total Orders: 12</p>
            <p>Pending Tasks: 5</p>
            <p>Messages: 3</p>
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Logged in 2 hours ago</li>
            <li>Updated profile yesterday</li>
            <li>Placed an order last week</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default UserDashboard;
