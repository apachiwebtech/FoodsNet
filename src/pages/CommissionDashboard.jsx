import React, { useEffect, useMemo, useState } from "react";
import {
  FaRupeeSign,
  FaChartLine,
  FaCalendarDay,
  FaCalendarAlt,
  FaArrowLeft,
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { BaseUrl } from "../baseURL";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const CommissionDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("daily"); // daily | weekly | cumulative | summary
  const navigate = useNavigate();

  /* ================= FETCH ORDERS ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchOrders: true,
        userId: Number(localStorage.getItem("user_id")),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setOrders(data.orders);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ================= DATE HELPERS ================= */
  const today = new Date();
  const isSameDay = (d1, d2) =>
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();

  /* ================= CALCULATIONS ================= */
  const {
    totalCommission,
    todayCommission,
    monthlyCommission,
    dailyGraph,
    weeklyGraph,
    pieData,
    cumulativeGraph,
  } = useMemo(() => {
    let total = 0;
    let todayTotal = 0;
    let monthTotal = 0;

    const dailyMap = {};
    const weeklyMap = {};
    let cumulative = 0;
    const cumulativeArr = [];

    orders.forEach((o) => {
      const commission = Number(o.total_commission || 0);
      const date = new Date(o.order_date);

      total += commission;

      if (isSameDay(date, today)) todayTotal += commission;

      if (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      ) {
        monthTotal += commission;

        const day = date.getDate();
        dailyMap[day] = (dailyMap[day] || 0) + commission;

        const week = `Week ${Math.ceil(day / 7)}`;
        weeklyMap[week] = (weeklyMap[week] || 0) + commission;
      }
    });

    Object.keys(dailyMap)
      .sort((a, b) => a - b)
      .forEach((d) => {
        cumulative += dailyMap[d];
        cumulativeArr.push({ day: d, total: cumulative });
      });

    return {
      totalCommission: total.toFixed(2),
      todayCommission: todayTotal.toFixed(2),
      monthlyCommission: monthTotal.toFixed(2),

      dailyGraph: Object.keys(dailyMap).map((d) => ({
        day: d,
        commission: dailyMap[d],
      })),

      weeklyGraph: Object.keys(weeklyMap).map((w) => ({
        week: w,
        commission: weeklyMap[w],
      })),

      pieData: [
        { name: "Today", value: todayTotal },
        { name: "This Month", value: monthTotal },
        { name: "Total", value: total },
      ],

      cumulativeGraph: cumulativeArr,
    };
  }, [orders]);

  const simpleSummaryGraph = [
    { name: "Today", value: Number(todayCommission) },
    { name: "This Month", value: Number(monthlyCommission) },
    { name: "Total", value: Number(totalCommission) },
  ];

  if (loading) return <p className="text-center mt-5">Loading dashboard...</p>;

  return (
    <div style={{ background: "#eef1f5", minHeight: "100vh" }}>
      {/* ================= HEADER ================= */}
      <div
        style={{
          background: "linear-gradient(135deg,#ff3b3b,#ff8f8f)",
          color: "#fff",
          padding: "24px 16px 40px",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: "none",
              background: "#fff",
              color: "#ff3b3b",
            }}
          >
            <FaArrowLeft />
          </button>
          <div className="text-end">
            <h5 className="fw-bold mb-0">Commission Dashboard</h5>
            <small>Your earnings & performance</small>
          </div>
        </div>
      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="container-fluid px-3 mt-3">
        <div className="row g-3">
          <SummaryCard
            title="Today"
            value={todayCommission}
            icon={<FaCalendarDay />}
            color="#28a745"
          />
          <SummaryCard
            title="This Month"
            value={monthlyCommission}
            icon={<FaCalendarAlt />}
            color="#007bff"
          />
          <SummaryCard
            title="Total"
            value={totalCommission}
            icon={<FaChartLine />}
            color="#ff9800"
          />
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="container mt-4">
        <div className="d-flex gap-2 mb-3 flex-nowrap overflow-auto">
  {[
    { key: "daily", label: "Daily", icon: <FaCalendarDay /> },
    { key: "weekly", label: "Weekly", icon: <FaCalendarAlt /> },
    { key: "cumulative", label: "Cumulative", icon: <FaChartLine /> },
    { key: "summary", label: "Summary", icon: <FaRupeeSign /> },
  ].map((tab) => (
    <div
      key={tab.key}
      onClick={() => setActiveTab(tab.key)}
      className={`d-flex flex-column align-items-center justify-content-center p-2 px-3 rounded-3 cursor-pointer transition ${
        activeTab === tab.key
          ? "bg-primary text-white shadow-sm"
          : "bg-white text-secondary"
      }`}
      style={{
        minWidth: 70,
        border: "1px solid #ddd",
        boxShadow:
          activeTab === tab.key
            ? "0 4px 12px rgba(0,0,0,0.15)"
            : "0 1px 3px rgba(0,0,0,0.08)",
        transition: "all 0.3s ease",
      }}
    >
      <div style={{ fontSize: 18, marginBottom: 4 }}>{tab.icon}</div>
      <small className="fw-bold">{tab.label}</small>
    </div>
  ))}
</div>


        {/* ================= TAB CONTENT ================= */}
        <div className="row g-3">
          {activeTab === "daily" && (
            <div className="col-12">
              <GraphCard title="Daily Commission">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={dailyGraph}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line dataKey="commission" stroke="#ff3b3b" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </GraphCard>
            </div>
          )}

          {activeTab === "weekly" && (
            <div className="col-12">
              <GraphCard title="Weekly Commission">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={weeklyGraph}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="commission" fill="#007bff" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </GraphCard>
            </div>
          )}

          {activeTab === "cumulative" && (
            <div className="col-12">
              <GraphCard title="Cumulative Growth">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={cumulativeGraph}>
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ff3b3b" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#ff3b3b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area dataKey="total" stroke="#ff3b3b" fill="url(#grad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </GraphCard>
            </div>
          )}

          {activeTab === "summary" && (
            <>
              <div className="col-12 col-md-6">
                <GraphCard title="Earnings Comparison">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={simpleSummaryGraph}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#007bff" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </GraphCard>
              </div>
              <div className="col-12 col-md-6">
                <GraphCard title="Commission Split">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" outerRadius={80} label>
                        {pieData.map((_, i) => (
                          <Cell
                            key={i}
                            fill={["#28a745", "#007bff", "#ff9800"][i]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </GraphCard>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ================= RECENT ORDERS ================= */}
      <div className="container mt-4" style={{ paddingBottom: "5rem" }}>
        <h6 className="fw-bold mb-3">Recent Orders</h6>
        <div
          style={{
            maxHeight: 300,
            overflowY: "auto",
            paddingRight: 8,
          }}
        >
          {orders.slice(0, 10).map((o) => (
            <div
              key={o.order_id}
              className="mb-3 p-3 bg-white"
              style={{
                borderRadius: 16,
                boxShadow: "0 8px 18px rgba(0,0,0,.08)",
              }}
            >
              <div className="d-flex justify-content-between">
                <strong>#{o.order_no}</strong>
                <span className="text-success fw-bold">
                  <FaRupeeSign size={12} /> {o.total_commission}
                </span>
              </div>
              <small className="text-muted">
                {o.customer_name} • {o.order_date}
              </small>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

/* ================= COMPONENTS ================= */

const SummaryCard = ({ title, value, icon, color }) => (
  <div className="col-12 col-md-4">
    <div
      className="d-flex align-items-center gap-3"
      style={{
        background: "#fff",
        borderRadius: 18,
        padding: 16,
        boxShadow: "0 8px 20px rgba(0,0,0,.12)",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: color,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <div>
        <small className="text-muted">{title} Commission</small>
        <h5 className="fw-bold mb-0">
          <FaRupeeSign size={13} /> {value}
        </h5>
      </div>
    </div>
  </div>
);

const GraphCard = ({ title, children }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 18,
      padding: 16,
      height: "100%",
      boxShadow: "0 10px 24px rgba(0,0,0,.12)",
    }}
  >
    <h6 className="fw-bold mb-3">{title}</h6>
    {children}
  </div>
);

export default CommissionDashboard;
