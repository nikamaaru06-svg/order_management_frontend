import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import "../styles/orders.css";
import "../styles/mobile.css";

const UserOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();

    const interval = setInterval(fetchOrders, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/today");

      const filteredOrders = res.data.filter(
        (o) =>
          o.assignedUser &&
          o.assignedUser.role?.toUpperCase() !== "ROLE_ADMIN"
      );

      setOrders(filteredOrders);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const filtered = orders.filter((o) => {
    const keyword = search.toLowerCase();

    return (
      o.customer?.custId?.toLowerCase()?.includes(keyword) ||
      o.assignedUser?.username?.toLowerCase()?.includes(keyword) ||
      o.paymentMode?.mode?.toLowerCase()?.includes(keyword) ||
      o.status?.statusName?.toLowerCase()?.includes(keyword)
    );
  });

  if (loading) {
    return <h3>Loading...</h3>;
  }

  return (
    <div className="customer-container">
      {/* HEADER */}
      <div className="customer-header">
        <h2>User Orders</h2>
      </div>

      {/* SEARCH */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search Customer, User, Payment, Status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* DESKTOP TABLE */}
      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Working By</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center" }}>
                  No Orders Found
                </td>
              </tr>
            ) : (
              filtered.map((o) => (
                <tr key={o.orderId}>
                  <td>{o.customer?.custId}</td>
                  <td>{o.quantity}</td>
                  <td>
                    {new Date(o.orderDate).toLocaleString()}
                  </td>
                  <td>
                    {o.assignedUser?.username || "Not Assigned"}
                  </td>
                  <td>
                    {o.paymentMode?.mode || "UNPAID"}
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        o.status?.statusId === 1
                          ? "pending"
                          : o.status?.statusId === 2
                          ? "process"
                          : "completed"
                      }`}
                    >
                      {o.status?.statusName}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}
      <div className="mobile-cards">
        {filtered.length === 0 ? (
          <div className="customer-card">
            No Orders Found
          </div>
        ) : (
          filtered.map((o) => (
            <div className="customer-card" key={o.orderId}>
              <p>
                <strong>Customer:</strong>{" "}
                {o.customer?.custId}
              </p>

              <p>
                <strong>Quantity:</strong>{" "}
                {o.quantity}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(o.orderDate).toLocaleString()}
              </p>

              <p>
                <strong>Working By:</strong>{" "}
                {o.assignedUser?.username || "Not Assigned"}
              </p>

              <p>
                <strong>Payment:</strong>{" "}
                {o.paymentMode?.mode || "UNPAID"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`status-badge ${
                    o.status?.statusId === 1
                      ? "pending"
                      : o.status?.statusId === 2
                      ? "process"
                      : "completed"
                  }`}
                >
                  {o.status?.statusName}
                </span>
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserOrdersPage;