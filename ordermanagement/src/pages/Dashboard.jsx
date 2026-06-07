import { useEffect, useState } from "react";
import api from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [userCounts, setUserCounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    fetchUserCounts();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard");
      setData(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchUserCounts = async () => {
    try {
      const res = await api.get("/orders/user-count");
      setUserCounts(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="dashboard">

      {/* KPI CARDS */}
      {/* <div className="cards">

        <div className="card">
          <h4>Total Customers</h4>
          <p>{data.totalCustomers}</p>
        </div>

        <div className="card">
          <h4>Total Orders</h4>
          <p>{data.totalOrders}</p>
        </div>

        <div className="card">
          <h4>Today's Orders</h4>
          <p>{data.todayOrders}</p>
        </div>

        <div className="card revenue">
          <h4>Today's Revenue</h4>
          <p>₹ {data.todayRevenue}</p>
        </div>

      </div> */}

      {/* SECOND ROW */}
      {/* <div className="cards">

        <div className="card paid">
          <h4>Paid Orders</h4>
          <p>{data.paidOrders}</p>
        </div>

        <div className="card unpaid">
          <h4>Unpaid Orders</h4>
          <p>{data.unpaidOrders}</p>
        </div>

      </div> */}

      {/* USER ORDER COUNT */}
     <div className="user-order-card">

  <h3>Today's User Performance</h3>

  <div className="table-wrapper">
    <table className="user-table">

      <thead>
        <tr>
          <th>User</th>
          <th>Orders</th>
          <th>Bottles Qty</th>
          <th>Cash</th>
          <th>Cash ₹</th>
          <th>GPay</th>
          <th>GPay ₹</th>
          <th>Unpaid</th>
          <th>Unpaid ₹</th>
        </tr>
      </thead>

      <tbody>
        {userCounts.length > 0 ? (
          userCounts.map((user, index) => (
            <tr key={index}>
              <td>{user.username}</td>
              <td>{user.totalOrders}</td>
              <td>{user.totalQuantity}</td>
              <td>{user.cashCount}</td>
            <td>₹ {(user.cashAmount ?? 0).toFixed(2)}</td>
              <td>{user.gpayCount}</td>
              <td>₹ {(user.gpayAmount ?? 0).toFixed(2)}</td>
              <td>{user.unpaidCount}</td>
               <td>₹ {(user.unpaidAmount ?? 0).toFixed(2)}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="9">No Data Found</td>
          </tr>
        )}
      </tbody>

    </table>
  </div>
<div className="mobile-user-cards">
  {userCounts.map((user, index) => (
    <div className="user-card" key={index}>
      <h4>{user.username}</h4>

      <div><strong>Orders:</strong> {user.totalOrders}</div>
      <div><strong>Bottles Qty:</strong> {user.totalQuantity}</div>

      <div><strong>Cash:</strong> {user.cashCount}</div>
      <div><strong>Cash ₹:</strong> ₹ {(user.cashAmount ?? 0).toFixed(2)}</div>

      <div><strong>GPay:</strong> {user.gpayCount}</div>
      <div><strong>GPay ₹:</strong> ₹ {(user.gpayAmount ?? 0).toFixed(2)}</div>

      <div><strong>Unpaid:</strong> {user.unpaidCount}</div>
    <div><strong>Unpaid ₹:</strong> ₹ {(user.unpaidAmount ?? 0).toFixed(2)}</div>
    </div>
  ))}
</div>
</div>

      {/* CHART */}
      <div className="chart-box">

        <h3>Last 7 Days Orders</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data.weeklyOrders}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default Dashboard;