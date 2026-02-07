import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Sample data
const data = [
  { month: "Jan", sales: 4000, revenue: 2400, profit: 1200 },
  { month: "Feb", sales: 3000, revenue: 1398, profit: 800 },
  { month: "Mar", sales: 2000, revenue: 9800, profit: 4500 },
  { month: "Apr", sales: 2780, revenue: 3908, profit: 2000 },
  { month: "May", sales: 1890, revenue: 4800, profit: 1500 },
  { month: "Jun", sales: 2390, revenue: 3800, profit: 1200 },
  { month: "Jul", sales: 3490, revenue: 4300, profit: 2500 },
];

const pieData = [
  { name: "Sales", value: 4000 },
  { name: "Revenue", value: 3000 },
  { name: "Profit", value: 2000 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

export default function ChartsPage() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
    
      
        
       
  

      {/* Main Content */}
      <main className="p-6">
        <h2 className="text-3xl font-semibold mb-6">Analytics Overview</h2>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Line Chart */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Sales & Revenue (Line Chart)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={3} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="revenue" stroke="#00C49F" strokeWidth={3} />
                <Line type="monotone" dataKey="profit" stroke="#FFBB28" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Sales & Revenue (Bar Chart)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#0088FE" />
                <Bar dataKey="revenue" fill="#00C49F" />
                <Bar dataKey="profit" fill="#FFBB28" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-lg shadow-lg lg:col-span-2">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Sales Distribution (Pie Chart)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

    
      
    </div>
  );
}
