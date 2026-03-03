import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, BanknotesIcon } from '@heroicons/react/24/outline';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [report, setReport] = useState([]);
  const [loading, setLoading] = useState(true);

  // Quick Stats
  const [stats, setStats] = useState({ income: 0, expense: 0, balance: 0 });
  const BUDGET_LIMIT = 5000; // Hardcoded budget for demo

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await api.get('/expenses/report/monthly');
        const data = res.data;
        setReport(data);

        // Calculate total stats for the year from the report
        let totalInc = 0;
        let totalExp = 0;
        data.forEach(m => {
          totalInc += m.income;
          totalExp += m.expense;
        });
        setStats({ income: totalInc, expense: totalExp, balance: totalInc - totalExp });
      } catch (error) {
        console.error('Error fetching report', error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Income',
        data: report.map(d => d.income),
        backgroundColor: 'rgba(34, 197, 94, 0.8)', // green-500
      },
      {
        label: 'Expenses',
        data: report.map(d => d.expense),
        backgroundColor: 'rgba(239, 68, 68, 0.8)', // red-500
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Monthly Income & Expenses' }
    }
  };

  if (loading) return <div className="p-8 dark:text-white">Loading Dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold dark:text-white">Financial Dashboard</h1>
      </div>

      {stats.expense > BUDGET_LIMIT && (
        <div className="rounded-md bg-red-50 p-4 border border-red-200 dark:bg-red-900/30 dark:border-red-800">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800 dark:text-red-300">Budget Alert</h3>
              <div className="mt-2 text-sm text-red-700 dark:text-red-400">
                <p>Warning: Your total monthly expenses (${stats.expense.toLocaleString()}) have exceeded your budget limit of $5,000.</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ArrowTrendingUpIcon className="h-6 w-6 text-green-500" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Total Income</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">${stats.income.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ArrowTrendingDownIcon className="h-6 w-6 text-red-500" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Total Expenses</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">${stats.expense.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg bg-white dark:bg-gray-800 shadow">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <BanknotesIcon className="h-6 w-6 text-primary-500" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Net Balance</dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">${stats.balance.toLocaleString()}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-96 rounded-lg bg-white p-6 shadow dark:bg-gray-800">
        <Bar options={chartOptions} data={chartData} />
      </div>
    </div>
  );
};

export default Dashboard;
