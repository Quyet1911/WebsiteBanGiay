import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./DashBoard.css";
import Stats from '@components/admin/Stats/Stats.jsx';
import Orders from '@components/admin/Orders/orders';
import { FaUsers, FaMoneyBillAlt, FaBoxArchive, AiOutlineProduct } from '../../../icons';

import { useUserCount } from '@hooks/admin/dashboard/useUserCount';
import { useTotalQuantitySold } from '@hooks/admin/dashboard/useTotalQuantitySold.js';
import { useTotalRevenue } from '@hooks/admin/dashboard/useTotalRevenue.js';
import { useTotalCompleteOrders } from '@hooks/admin/dashboard/useTotalCompleteOrders.js';
import { useTotalOrders } from '@hooks/admin/analyst/useStatisticOrders';



function DashBoard() {

  const {
    count: totalUsers,
    loading: userCountLoading,
    error: userCountError
  } = useUserCount();

  const {
    totalOrders,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    loading: statisticOrdersLoading,
    error: statisticOrdersError,
    refetch: refetchStatisticOrders,
  } = useTotalOrders();

  const {
    totalRevenue,
    loading: totalRevenueLoading,
    error: totalRevenueError
  } = useTotalRevenue();

  const {
    totalCompleteOrders,
    loading: totalCompleteOrdersLoading,
    error: totalCompleteOrdersError
  } = useTotalCompleteOrders();


  return (
    <>
      <div className="dashboard-layout">
        <main className="main-content w-100">

          {userCountError && (
            <div className="content-section" style={{ color: '#c07a00' }}>{userCountError}</div>
          )}

          <h1 className="dashboard-title">Dashboard</h1>

          <section className="stats-grid">
            <Stats
              title="Tổng người dùng"
              icon={<FaUsers />}
              value={totalUsers}
              color="purple"
              loading={userCountLoading}
            />

            <Stats
              title="Tổng đơn hàng"
              icon={<FaBoxArchive />}
              value={totalCompleteOrders}
              color="yellow"
              loading={totalCompleteOrdersLoading}
            />

            <Stats
              title="Tổng doanh thu"
              icon={<FaMoneyBillAlt />}
              value={totalRevenue}
              color="green"
              loading={totalRevenueLoading}
            />

            <Stats
              title="Tổng đơn bị hủy"
              icon={<AiOutlineProduct />}
              value={cancelledOrders}
              color="orange"
              loading={statisticOrdersLoading}
            />
          </section>

          {/* <section className="content-section">
            <h2>Biểu đồ doanh thu</h2>
            <div className="chart-placeholder">
              {loading ? (
                'Đang tải biểu đồ...'
              ) : (
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart
                    data={[
                      { month: 'Th1', sold: 40, revenue: 10000000 },
                      { month: 'Th2', sold: 32, revenue: 12000000 },
                      { month: 'Th3', sold: 48, revenue: 18000000 },
                      { month: 'Th4', sold: 55, revenue: 20000000 },
                      { month: 'Th5', sold: 60, revenue: 21000000 },
                      { month: 'Th6', sold: 52, revenue: 19000000 },
                      { month: 'Th7', sold: 70, revenue: 23000000 },
                      { month: 'Th8', sold: 68, revenue: 25000000 },
                      { month: 'Th9', sold: 74, revenue: 27000000 },
                      { month: 'Th10', sold: 90, revenue: 30000000 },
                      { month: 'Th11', sold: 85, revenue: 28000000 },
                      { month: 'Th12', sold: 100, revenue: 35000000 },
                    ]}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                    <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                    <Tooltip
                      formatter={(value, name) =>
                        name === 'revenue'
                          ? formatCurrency(value)
                          : `${value}`
                      }
                    />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="sold"
                      stroke="#8884d8"
                      activeDot={{ r: 6 }}
                      name="Tổng đơn đã bán"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="revenue"
                      stroke="#82ca9d"
                      name="Tổng doanh thu (VNĐ)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </section>


          <section className="content-section">
            <h2>Danh sách đơn hàng</h2>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Location</th>
                  <th>Date - Time</th>
                  <th>Piece</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={6} style={{ color: '#737791' }}>Đang tải đơn hàng...</td>
                  </tr>
                )}
                {!loading && orders.length === 0 && (
                  <tr>
                    <td>---</td>
                    <td>---</td>
                    <td>---</td>
                    <td>---</td>
                    <td>---</td>
                    <td>---</td>
                  </tr>
                )}
                {!loading && orders.map((o) => (
                  <Orders/>
                ))}
              </tbody>
            </table>
          </section> */}
        </main>
      </div>
    </>
  );
}

export default DashBoard;