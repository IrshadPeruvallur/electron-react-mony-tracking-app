import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Activity,
  Bell,
  Settings,
  Search,
  Menu,
  X,
  User,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { logoutUser } from "../store/slices/authSlice";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive,
  icon,
}) => {
  return (
    <div className="backdrop-blur-xl bg-white/5 rounded-2xl border border-violet-500/20 p-6 hover:border-violet-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/20">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-violet-500/20 border border-violet-500/30">
          {icon}
        </div>
        <div
          className={`flex items-center gap-1 ${
            isPositive ? "text-green-400" : "text-red-400"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight size={16} />
          ) : (
            <ArrowDownRight size={16} />
          )}
          <span className="text-sm font-medium">{change}</span>
        </div>
      </div>
      <h3 className="text-gray-400 text-sm mb-2">{title}</h3>
      <p className="text-white text-2xl font-bold">{value}</p>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const stats = [
    {
      title: "Total Balance",
      value: "$45,231.89",
      change: "+20.1%",
      isPositive: true,
      icon: <Wallet size={24} className="text-violet-400" />,
    },
    {
      title: "Income",
      value: "$12,426.00",
      change: "+15.3%",
      isPositive: true,
      icon: <TrendingUp size={24} className="text-green-400" />,
    },
    {
      title: "Expenses",
      value: "$8,945.30",
      change: "-8.2%",
      isPositive: false,
      icon: <TrendingDown size={24} className="text-red-400" />,
    },
    {
      title: "Investments",
      value: "$24,860.59",
      change: "+12.5%",
      isPositive: true,
      icon: <BarChart3 size={24} className="text-purple-400" />,
    },
  ];

  const recentTransactions = [
    {
      id: 1,
      name: "Netflix Subscription",
      amount: "-$15.99",
      date: "Today",
      category: "Entertainment",
    },
    {
      id: 2,
      name: "Salary Deposit",
      amount: "+$5,400.00",
      date: "Nov 15",
      category: "Income",
    },
    {
      id: 3,
      name: "Grocery Store",
      amount: "-$127.50",
      date: "Nov 14",
      category: "Shopping",
    },
    {
      id: 4,
      name: "Electric Bill",
      amount: "-$89.20",
      date: "Nov 13",
      category: "Utilities",
    },
    {
      id: 5,
      name: "Freelance Project",
      amount: "+$1,200.00",
      date: "Nov 12",
      category: "Income",
    },
  ];
const dispatch = useAppDispatch();
  const navigate = useNavigate();
  useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };
  return (
    <div className="min-h-screen w-full bg-black relative overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full backdrop-blur-2xl bg-white/5 border-r border-violet-500/20 transition-all duration-300 z-50 ${
          isSidebarOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            {isSidebarOpen && (
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-violet-500/20">
                  <DollarSign size={24} className="text-violet-400" />
                </div>
                <span className="text-white font-bold text-xl">FinanceApp</span>
              </div>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg hover:bg-violet-500/20 transition-colors"
            >
              {isSidebarOpen ? (
                <X size={20} className="text-gray-400" />
              ) : (
                <Menu size={20} className="text-gray-400" />
              )}
            </button>
          </div>

          <nav className="space-y-2">
            {[
              {
                icon: <BarChart3 size={20} />,
                label: "Dashboard",
                active: true,
              },
              { icon: <Wallet size={20} />, label: "Accounts", active: false },
              { icon: <CreditCard size={20} />, label: "Cards", active: false },
              {
                icon: <Activity size={20} />,
                label: "Transactions",
                active: false,
              },
              {
                icon: <PieChart size={20} />,
                label: "Analytics",
                active: false,
              },
              {
                icon: <Settings size={20} />,
                label: "Settings",
                active: false,
              },
            ].map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  item.active
                    ? "bg-violet-500/20 text-violet-400 border border-violet-500/30"
                    : "text-gray-400 hover:bg-violet-500/10 hover:text-violet-300"
                }`}
              >
                {item.icon}
                {isSidebarOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-6 left-0 right-0 px-6">
          <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300">
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={`transition-all duration-300 ${
          isSidebarOpen ? "ml-64" : "ml-20"
        }`}
      >
        {/* Header */}
        <header className="relative z-10 backdrop-blur-xl bg-white/5 border-b border-violet-500/20 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-white text-2xl font-bold">Dashboard</h1>
              <p className="text-gray-400 text-sm">Welcome back, John!</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 bg-black/50 border border-violet-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all w-64"
                />
              </div>

              <button className="relative p-2 rounded-xl bg-violet-500/20 border border-violet-500/30 hover:bg-violet-500/30 transition-colors">
                <Bell size={20} className="text-violet-400" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </button>

              <button className="p-2 rounded-xl bg-violet-500/20 border border-violet-500/30 hover:bg-violet-500/30 transition-colors">
                <User size={20} className="text-violet-400" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="relative z-10 p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard key={index} {...stat} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Transactions */}
            <div className="lg:col-span-2 backdrop-blur-xl bg-white/5 rounded-2xl border border-violet-500/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white text-xl font-bold">
                  Recent Transactions
                </h2>
                <button className="text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-black/30 hover:bg-black/50 transition-colors border border-violet-500/10 hover:border-violet-500/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                        <Activity size={20} className="text-violet-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          {transaction.name}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {transaction.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          transaction.amount.startsWith("+")
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {transaction.amount}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="backdrop-blur-xl bg-white/5 rounded-2xl border border-violet-500/20 p-6">
              <h2 className="text-white text-xl font-bold mb-6">
                Quick Actions
              </h2>

              <div className="space-y-3">
                {[
                  {
                    icon: <ArrowUpRight size={20} />,
                    label: "Send Money",
                    color: "violet",
                  },
                  {
                    icon: <ArrowDownRight size={20} />,
                    label: "Request Money",
                    color: "purple",
                  },
                  {
                    icon: <CreditCard size={20} />,
                    label: "Add Card",
                    color: "indigo",
                  },
                  {
                    icon: <PieChart size={20} />,
                    label: "View Reports",
                    color: "pink",
                  },
                ].map((action, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 p-4 rounded-xl bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/20 hover:border-violet-500/40 transition-all duration-300 group"
                  >
                    <div className="p-2 rounded-lg bg-violet-500/20 group-hover:bg-violet-500/30 transition-colors">
                      <span className="text-violet-400">{action.icon}</span>
                    </div>
                    <span className="text-white font-medium">
                      {action.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Spending Chart Placeholder */}
              <div className="mt-6 p-6 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/30">
                <h3 className="text-white font-medium mb-2">
                  Monthly Spending
                </h3>
                <p className="text-3xl font-bold text-white mb-1">$8,945</p>
                <p className="text-green-400 text-sm flex items-center gap-1">
                  <TrendingDown size={14} />
                  8.2% less than last month
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
