import React from 'react';

const AdminReports = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg p-8 mb-8 text-white">
          <h1 className="text-4xl font-bold mb-4">Reports & Analytics</h1>
          <p className="text-xl">Comprehensive insights and performance metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-blue-600">1,247</h3>
            <p className="text-gray-600">Total Students</p>
            <p className="text-green-600 text-sm">↗ +12% from last month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-green-600">298</h3>
            <p className="text-gray-600">Placements This Year</p>
            <p className="text-green-600 text-sm">↗ +18% from last year</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-purple-600">156</h3>
            <p className="text-gray-600">Active Job Postings</p>
            <p className="text-green-600 text-sm">↗ +8% from last month</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-3xl font-bold text-orange-600">78%</h3>
            <p className="text-gray-600">Placement Rate</p>
            <p className="text-green-600 text-sm">↗ +5% from last year</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Monthly Placements</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {[45, 52, 38, 61, 47, 55].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-green-500 rounded-t"
                    style={{ height: `${(value / 61) * 200}px` }}
                  ></div>
                  <div className="text-sm text-gray-600 mt-2">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}
                  </div>
                  <div className="text-xs font-bold text-green-600">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Application Trends</h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {[234, 267, 198, 289, 245, 278].map((value, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-blue-500 rounded-t"
                    style={{ height: `${(value / 289) * 200}px` }}
                  ></div>
                  <div className="text-sm text-gray-600 mt-2">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}
                  </div>
                  <div className="text-xs font-bold text-blue-600">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h3 className="text-xl font-bold mb-4">Department Performance</h3>
          {[
            { dept: 'Computer Science', placed: 89, total: 120, rate: 74 },
            { dept: 'Information Technology', placed: 67, total: 85, rate: 79 },
            { dept: 'Electronics', placed: 45, total: 65, rate: 69 },
            { dept: 'Mechanical', placed: 38, total: 55, rate: 69 }
          ].map((dept, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded mb-2">
              <div>
                <h4 className="font-semibold">{dept.dept}</h4>
                <p className="text-sm text-gray-600">{dept.placed}/{dept.total} students placed</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${dept.rate}%` }}
                  ></div>
                </div>
                <span className="text-lg font-bold text-indigo-600">{dept.rate}%</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4">Quick Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-blue-600 text-white p-4 rounded hover:bg-blue-700">
              Monthly Report
            </button>
            <button className="bg-green-600 text-white p-4 rounded hover:bg-green-700">
              Student Report
            </button>
            <button className="bg-purple-600 text-white p-4 rounded hover:bg-purple-700">
              Company Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;