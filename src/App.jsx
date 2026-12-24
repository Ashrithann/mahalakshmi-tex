import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import {
  LayoutDashboard, Package, ShoppingBag, Factory, Receipt, PlusCircle,
  Download, LogOut, ShieldCheck, User, AlertTriangle, Search, Trash2,
  RotateCcw, TrendingUp, IndianRupee, Layers, CheckCircle2, Menu, X,
  ArrowUpRight, ArrowDownRight, Edit3, Plus, Minus, Calendar, Building2
} from 'lucide-react';

// =============================================================================
// INITIAL PRE-LOADED DATA (From R. Mahalakshmi Textiles 2025-26 Excel Registers)
// =============================================================================

const INITIAL_SUMMARY_DATA = [
  { month: 'APR', noolQty: 80, noolCost: 123480, dyeingQty: 40, dyeingCost: 13524, pasaiQty: 40, pasaiCost: 1800, pavuQty: 6, pavuCost: 55440, pakkaQty: 0, pakkaCost: 0, consumables: 25000, salary: 25000, outsideSareeQty: 306 },
  { month: 'MAY', noolQty: 20, noolCost: 30870, dyeingQty: 60, dyeingCost: 20160, pasaiQty: 60, pasaiCost: 2700, pavuQty: 12, pavuCost: 110880, pakkaQty: 10, pakkaCost: 16500, consumables: 25000, salary: 25000, outsideSareeQty: 470 },
  { month: 'JUNE', noolQty: 40, noolCost: 61740, dyeingQty: 0, dyeingCost: 0, pasaiQty: 0, pasaiCost: 0, pavuQty: 9, pavuCost: 83160, pakkaQty: 12, pakkaCost: 19800, consumables: 25000, salary: 25000, outsideSareeQty: 226 },
  { month: 'JULY', noolQty: 80, noolCost: 126420, dyeingQty: 80, dyeingCost: 28056, pasaiQty: 80, pasaiCost: 3600, pavuQty: 12, pavuCost: 110880, pakkaQty: 17, pakkaCost: 28050, consumables: 25000, salary: 25000, outsideSareeQty: 179 },
  { month: 'AUG', noolQty: 60, noolCost: 93786, dyeingQty: 100, dyeingCost: 34000, pasaiQty: 100, pasaiCost: 4500, pavuQty: 12, pavuCost: 110880, pakkaQty: 0, pakkaCost: 0, consumables: 25000, salary: 25000, outsideSareeQty: 134 },
  { month: 'SEP', noolQty: 140, noolCost: 213150, dyeingQty: 40, dyeingCost: 13598, pasaiQty: 100, pasaiCost: 4500, pavuQty: 12, pavuCost: 108900, pakkaQty: 10, pakkaCost: 16500, consumables: 25000, salary: 25000, outsideSareeQty: 126 }
];

const INITIAL_RAW_PURCHASES = [
  { id: 'rm-1', date: '2025-04-04', month: 'APR', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '27', colour: 'L.YELLOW (GREEN)', qty: 1, cost: 9240, enteredBy: 'Admin' },
  { id: 'rm-2', date: '2025-04-11', month: 'APR', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '70', colour: 'MUSTATE', qty: 3, cost: 27720, enteredBy: 'Admin' },
  { id: 'rm-3', date: '2025-04-23', month: 'APR', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '129', colour: 'KILI PACHAI', qty: 1, cost: 9240, enteredBy: 'Admin' },
  { id: 'rm-4', date: '2025-04-26', month: 'APR', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '153', colour: 'TASAR (RED)', qty: 1, cost: 9240, enteredBy: 'Admin' },
  { id: 'rm-5', date: '2025-04-04', month: 'APR', type: 'POLY YARN', party: 'VT COTTEX', billNo: '4', colour: '-', qty: 40, cost: 61740, enteredBy: 'Admin' },
  { id: 'rm-6', date: '2025-04-29', month: 'APR', type: 'POLY YARN', party: 'VT COTTEX', billNo: '10', colour: '-', qty: 40, cost: 61740, enteredBy: 'Admin' },
  { id: 'rm-7', date: '2025-04-10', month: 'APR', type: 'DYEING', party: 'SHRI VARADHARAJAA TEX', billNo: '1617', colour: '-', qty: 40, cost: 13524, enteredBy: 'Admin' },
  { id: 'rm-8', date: '2025-04-05', month: 'APR', type: 'PRINT', party: 'KANDASAMY', billNo: 'WO', colour: '-', qty: 675, cost: 6075, enteredBy: 'Admin' },
  { id: 'rm-9', date: '2025-04-21', month: 'APR', type: 'PRINT', party: 'KANDASAMY', billNo: 'WO', colour: '-', qty: 150, cost: 1200, enteredBy: 'Admin' },
  { id: 'rm-10', date: '2025-04-23', month: 'APR', type: 'PRINT', party: 'KANDASAMY', billNo: 'WO', colour: '-', qty: 378, cost: 3402, enteredBy: 'Admin' },
  { id: 'rm-11', date: '2025-04-30', month: 'APR', type: 'FOLDING', party: '2 PERSONS', billNo: 'WO', colour: '-', qty: 1350, cost: 3119, enteredBy: 'Admin' },
  { id: 'rm-12', date: '2025-04-30', month: 'APR', type: 'PASAI', party: 'PASAI', billNo: 'WO', colour: '-', qty: 40, cost: 1800, enteredBy: 'Admin' },
  { id: 'rm-13', date: '2025-05-03', month: 'MAY', type: 'PAVUU', party: 'SALEM VIJAYAKUMAR INTERNATIONAL', billNo: '119', colour: 'CHUTNEY', qty: 3, cost: 27720, enteredBy: 'Admin' },
  { id: 'rm-14', date: '2025-05-07', month: 'MAY', type: 'PAVUU', party: 'SALEM VIJAYAKUMAR INTERNATIONAL', billNo: '143', colour: 'VIOLET', qty: 2, cost: 18480, enteredBy: 'Admin' },
  { id: 'rm-15', date: '2025-05-20', month: 'MAY', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '290', colour: 'RANI ROSE', qty: 2, cost: 18480, enteredBy: 'Admin' },
  { id: 'rm-16', date: '2025-05-22', month: 'MAY', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '307', colour: 'LEAF GREEN', qty: 1, cost: 9240, enteredBy: 'Admin' },
  { id: 'rm-17', date: '2025-05-25', month: 'MAY', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '323', colour: 'REXSONA', qty: 2, cost: 18480, enteredBy: 'Admin' },
  { id: 'rm-18', date: '2025-05-31', month: 'MAY', type: 'PAVUU', party: 'SALEM VIJAYAKUMAR INTERNATIONAL', billNo: '243', colour: 'R BLUE', qty: 1, cost: 9240, enteredBy: 'Admin' },
  { id: 'rm-19', date: '2025-05-31', month: 'MAY', type: 'PAVUU', party: 'SALEM MANICKEM ENTERPRISES', billNo: '381', colour: 'K BLUE (RED)', qty: 1, cost: 9240, enteredBy: 'Admin' }
];

const INITIAL_SAREE_SALES = [
  { id: 'ss-1', date: '2025-04-01', month: 'APR', billNo: '1', gstType: 'W/O', customer: 'S.M.T FABRICS', location: 'MADURAI', qty: 60, amount: 17400, enteredBy: 'Admin' },
  { id: 'ss-2', date: '2025-04-01', month: 'APR', billNo: '301', gstType: 'GST', customer: 'SRI BALAGANESA TEXTILES', location: 'DHARMAPURI', qty: 100, amount: 30976, enteredBy: 'Admin' },
  { id: 'ss-3', date: '2025-04-01', month: 'APR', billNo: '302', gstType: 'GST', customer: 'SRI ARUMUGAM TEXTILES', location: 'DHARMAPURI', qty: 100, amount: 31500, enteredBy: 'Admin' },
  { id: 'ss-4', date: '2025-04-01', month: 'APR', billNo: '303', gstType: 'GST', customer: 'MAHESH TEXTILES', location: 'APK', qty: 210, amount: 59535, enteredBy: 'Admin' },
  { id: 'ss-5', date: '2025-04-02', month: 'APR', billNo: '304', gstType: 'GST', customer: 'LAKSHMI JAVULI STORES', location: 'APK', qty: 55, amount: 16170, enteredBy: 'Admin' },
  { id: 'ss-6', date: '2025-04-04', month: 'APR', billNo: '305', gstType: 'GST', customer: 'SRI BHAVANI HANDLOOM STORES', location: 'SALEM', qty: 100, amount: 31500, enteredBy: 'Admin' },
  { id: 'ss-7', date: '2025-04-04', month: 'APR', billNo: '306', gstType: 'GST', customer: 'SRI DURGA TEXTILES', location: 'DHARMAPURI', qty: 100, amount: 31500, enteredBy: 'Admin' },
  { id: 'ss-8', date: '2025-04-05', month: 'APR', billNo: '2', gstType: 'W/O', customer: 'KAMARAJ, SOUTH STREET', location: 'APK', qty: 50, amount: 13250, enteredBy: 'Admin' },
  { id: 'ss-9', date: '2025-04-07', month: 'APR', billNo: '3', gstType: 'W/O', customer: 'ARUMUGAPERUMAL', location: 'MDU', qty: 110, amount: 31900, enteredBy: 'Admin' },
  { id: 'ss-10', date: '2025-04-07', month: 'APR', billNo: '307', gstType: 'GST', customer: 'SRI GANESH TEXTILES', location: 'OOTY', qty: 50, amount: 16012, enteredBy: 'Admin' },
  { id: 'ss-11', date: '2025-04-10', month: 'APR', billNo: '4', gstType: 'W/O', customer: 'KALYANA SAREES', location: 'APK', qty: 25, amount: 7000, enteredBy: 'Admin' },
  { id: 'ss-12', date: '2025-04-10', month: 'APR', billNo: '308', gstType: 'GST', customer: 'PS SILK', location: 'KRISHNAGIRI', qty: 100, amount: 32025, enteredBy: 'Admin' },
  { id: 'ss-13', date: '2025-04-12', month: 'APR', billNo: '5', gstType: 'W/O', customer: 'PONNAMMBALA TEX', location: 'APK', qty: 100, amount: 30500, enteredBy: 'Admin' },
  { id: 'ss-14', date: '2025-04-14', month: 'APR', billNo: '6', gstType: 'W/O', customer: 'MURUGANANTHAM', location: 'PERAIYUR', qty: 65, amount: 17325, enteredBy: 'Admin' },
  { id: 'ss-15', date: '2025-04-14', month: 'APR', billNo: '7', gstType: 'W/O', customer: 'S.M.T FABRICS', location: 'MADURAI', qty: 70, amount: 20300, enteredBy: 'Admin' },
  { id: 'ss-16', date: '2025-04-17', month: 'APR', billNo: '309', gstType: 'GST', customer: 'AMMAPET HANDLOOM HOUSE', location: 'NAMMAKKAL', qty: 100, amount: 31500, enteredBy: 'Admin' },
  { id: 'ss-17', date: '2025-04-18', month: 'APR', billNo: '8', gstType: 'W/O', customer: 'ARUMUGAPERUMAL', location: 'MADURAI', qty: 100, amount: 29000, enteredBy: 'Admin' },
  { id: 'ss-18', date: '2025-04-25', month: 'APR', billNo: '310', gstType: 'GST', customer: 'MAHESH TEXTILES', location: 'APK', qty: 250, amount: 70876, enteredBy: 'Admin' }
];

const INITIAL_SAREE_PURCHASES = [
  { id: 'sp-1', date: '2025-04-01', month: 'APR', billNo: '1', type: 'INHOUSE MFG (IN)', rate: 100, qty: 270, cost: 27000, enteredBy: 'Admin' },
  { id: 'sp-2', date: '2025-04-01', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 59, cost: 14750, enteredBy: 'Admin' },
  { id: 'sp-3', date: '2025-04-04', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 66, cost: 16500, enteredBy: 'Admin' },
  { id: 'sp-4', date: '2025-04-08', month: 'APR', billNo: '2', type: 'INHOUSE MFG (IN)', rate: 100, qty: 344, cost: 34400, enteredBy: 'Admin' },
  { id: 'sp-5', date: '2025-04-09', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 76, cost: 19000, enteredBy: 'Admin' },
  { id: 'sp-6', date: '2025-04-12', month: 'APR', billNo: '3', type: 'INHOUSE MFG (IN)', rate: 100, qty: 38, cost: 3800, enteredBy: 'Admin' },
  { id: 'sp-7', date: '2025-04-15', month: 'APR', billNo: '4', type: 'INHOUSE MFG (IN)', rate: 100, qty: 164, cost: 16400, enteredBy: 'Admin' },
  { id: 'sp-8', date: '2025-04-15', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 11, cost: 2750, enteredBy: 'Admin' },
  { id: 'sp-9', date: '2025-04-15', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 22, cost: 5500, enteredBy: 'Admin' },
  { id: 'sp-10', date: '2025-04-19', month: 'APR', billNo: '5', type: 'INHOUSE MFG (IN)', rate: 100, qty: 106, cost: 10600, enteredBy: 'Admin' },
  { id: 'sp-11', date: '2025-04-22', month: 'APR', billNo: '-', type: 'INHOUSE MFG (IN)', rate: 100, qty: 276, cost: 27600, enteredBy: 'Admin' },
  { id: 'sp-12', date: '2025-04-26', month: 'APR', billNo: '-', type: 'INHOUSE MFG (IN)', rate: 100, qty: 107, cost: 10700, enteredBy: 'Admin' },
  { id: 'sp-13', date: '2025-04-26', month: 'APR', billNo: '-', type: 'OUTSOURCE (OUT)', rate: 250, qty: 72, cost: 18000, enteredBy: 'Admin' },
  { id: 'sp-14', date: '2025-04-29', month: 'APR', billNo: '-', type: 'INHOUSE MFG (IN)', rate: 100, qty: 284, cost: 28400, enteredBy: 'Admin' }
];

const INITIAL_NOOL_STOCK = [
  { id: 'ns-1', colour: 'BLACK', open: 4, inQty: 10, outQty: 3 },
  { id: 'ns-2', colour: 'RANI ROSE', open: 4, inQty: 8, outQty: 1 },
  { id: 'ns-3', colour: 'LEMON', open: 3, inQty: 12, outQty: 5 },
  { id: 'ns-4', colour: 'PATCHAI COPPI', open: 2, inQty: 7, outQty: 0 },
  { id: 'ns-5', colour: 'RED', open: 3, inQty: 20, outQty: 14 },
  { id: 'ns-6', colour: 'SUMATHI GREEN', open: 11, inQty: 0, outQty: 2 },
  { id: 'ns-7', colour: 'K BLUE', open: 10.4, inQty: 0, outQty: 2 },
  { id: 'ns-8', colour: 'KILI PACHAI', open: 10, inQty: 0, outQty: 2 },
  { id: 'ns-9', colour: 'FANTA', open: 5, inQty: 8, outQty: 5 },
  { id: 'ns-10', colour: 'B GREEN', open: 7.4, inQty: 0, outQty: 0 },
  { id: 'ns-11', colour: 'MUSTATE', open: 8, inQty: 0, outQty: 1 },
  { id: 'ns-12', colour: 'VIOLET', open: 6, inQty: 0, outQty: 0 },
  { id: 'ns-13', colour: 'PC BLUE', open: 0, inQty: 10, outQty: 4 },
  { id: 'ns-14', colour: 'LAVENDAR', open: 0, inQty: 6, outQty: 0 },
  { id: 'ns-15', colour: 'GOLD', open: 3, inQty: 20, outQty: 17 },
  { id: 'ns-16', colour: 'CHUTNEY', open: 0, inQty: 6, outQty: 0 },
  { id: 'ns-17', colour: 'TASAR', open: 5, inQty: 0, outQty: 0 },
  { id: 'ns-18', colour: 'LEAF GREEN', open: 10, inQty: 0, outQty: 5 },
  { id: 'ns-19', colour: 'BABY', open: 4, inQty: 0, outQty: 0 }
];

const INITIAL_EXPENSES = [
  { id: 'ex-1', date: '2025-04-30', month: 'APR', category: 'CONSUMABLES', description: 'Monthly Loom Consumables & Oil', billNo: '-', amount: 25000, enteredBy: 'Admin' },
  { id: 'ex-2', date: '2025-04-30', month: 'APR', category: 'SALARY', description: 'Monthly Staff & Weaver Salary', billNo: '-', amount: 25000, enteredBy: 'Admin' }
];

// =============================================================================
// UTILITIES & HELPERS
// =============================================================================

const formatINR = (num) => {
  if (num === null || num === undefined || isNaN(num)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(num);
};

const formatQty = (num) => {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return Number.isInteger(num) ? num.toString() : num.toFixed(1);
};

const getMonthAbbr = (dateStr) => {
  if (!dateStr) return 'DEC';
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUNE', 'JULY', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const d = new Date(dateStr);
  return isNaN(d.getTime()) ? 'DEC' : months[d.getMonth()];
};

const downloadCSV = (filename, headers, rows) => {
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
  ].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Local storage helper
const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// =============================================================================
// LOGIN COMPONENT
// =============================================================================

function LoginScreen({ onLogin }) {
  const [role, setRole] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (role === 'admin' && (password === 'admin123' || password === '')) {
      onLogin('admin');
    } else if (role === 'staff' && (password === 'staff123' || password === '')) {
      onLogin('staff');
    } else {
      setError(`Invalid password. Use "${role === 'admin' ? 'admin123' : 'staff123'}" for demo access.`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-950 via-slate-900 to-indigo-950 flex items-center justify-center p-4">
      {/* Decorative subtle loom pattern overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="relative w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white/95 backdrop-blur rounded-3xl shadow-2xl overflow-hidden border border-amber-400/30">
        {/* Left Brand Panel */}
        <div className="bg-gradient-to-br from-rose-900 to-indigo-950 text-white p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-semibold tracking-wider uppercase mb-6">
              <Layers className="w-3.5 h-3.5" />
              Business & Stock Manager
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              R. Mahalakshmi <span className="text-amber-300">Textiles</span>
            </h1>
            <p className="mt-3 text-rose-100/80 text-sm leading-relaxed">
              Digital register for saree sales, raw materials (Pavu, Nool, Pakka, Dyeing, Pasai), colour-wise yarn stock, and monthly profit analytics.
            </p>
          </div>

          <div className="mt-10 space-y-3 text-xs text-rose-100/75 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
              <span><strong>Admin Portal:</strong> Profit/Loss summary, dashboards & full audit</span>
            </div>
            <div className="flex items-center gap-2.5">
              <User className="w-4 h-4 text-amber-300 shrink-0" />
              <span><strong>Staff Portal:</strong> Quick mobile-first daily entry register</span>
            </div>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-slate-900">Sign In</h2>
          <p className="text-sm text-slate-500 mt-1">Select your role to access the workspace.</p>

          {/* Role Toggle Cards */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button
              type="button"
              onClick={() => { setRole('admin'); setPassword('admin123'); setError(''); }}
              className={`p-4 rounded-2xl border-2 text-left transition-all ${
                role === 'admin'
                  ? 'border-rose-800 bg-rose-50/70 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <ShieldCheck className={`w-6 h-6 mb-2 ${role === 'admin' ? 'text-rose-800' : 'text-slate-400'}`} />
              <div className="font-bold text-slate-900 text-sm">Admin / Owner</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Full Dashboard</div>
            </button>

            <button
              type="button"
              onClick={() => { setRole('staff'); setPassword('staff123'); setError(''); }}
              className={`p-4 rounded-2xl border-2 text-left transition-all ${
                role === 'staff'
                  ? 'border-indigo-700 bg-indigo-50/70 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <User className={`w-6 h-6 mb-2 ${role === 'staff' ? 'text-indigo-700' : 'text-slate-400'}`} />
              <div className="font-bold text-slate-900 text-sm">Shop Staff</div>
              <div className="text-[11px] text-slate-500 mt-0.5">Entry-Only Hub</div>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Demo PIN / Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={role === 'admin' ? 'admin123' : 'staff123'}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-800/30 focus:border-rose-800 text-sm"
              />
              {error && <p className="text-xs text-rose-600 mt-1.5 font-medium">{error}</p>}
            </div>

            <button
              type="submit"
              className={`w-full py-3 px-4 rounded-xl font-semibold text-white shadow-md transition-all cursor-pointer ${
                role === 'admin'
                  ? 'bg-rose-900 hover:bg-rose-800'
                  : 'bg-indigo-700 hover:bg-indigo-600'
              }`}
            >
              Sign in as {role === 'admin' ? 'Admin / Owner' : 'Shop Staff'}
            </button>
          </form>

          {/* One-Click Demo Buttons */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold text-center mb-2.5">
              Instant Demo Access
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onLogin('admin')}
                className="flex-1 py-2 px-3 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold transition-colors"
              >
                Login as Admin
              </button>
              <button
                type="button"
                onClick={() => onLogin('staff')}
                className="flex-1 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-semibold transition-colors"
              >
                Login as Staff
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// REUSABLE DATA ENTRY FORMS (Shared by Staff Portal & Admin "Add Entry")
// =============================================================================

function DataEntryHub({
  enteredBy,
  onAddSale,
  onAddRawMaterial,
  onAddSareePurchase,
  onAddExpense,
  recentEntries
}) {
  const today = new Date().toISOString().split('T')[0];
  const [formTab, setFormTab] = useState('sale');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  // Sale Form State
  const [sale, setSale] = useState({
    date: today, billNo: '', gstType: 'GST', customer: '', location: '', qty: '', amount: ''
  });

  // Raw Material Form State
  const [raw, setRaw] = useState({
    date: today, type: 'PAVUU', party: '', billNo: '', colour: '', qty: '', cost: ''
  });

  // Saree Purchase Form State
  const [sareePur, setSareePur] = useState({
    date: today, billNo: '', type: 'INHOUSE MFG (IN)', rate: '100', qty: '', cost: ''
  });

  // Expense Form State
  const [exp, setExp] = useState({
    date: today, category: 'CONSUMABLES', description: '', billNo: '', amount: ''
  });

  const submitSale = (e) => {
    e.preventDefault();
    if (!sale.customer || !sale.qty || !sale.amount) return;
    onAddSale({
      id: `ss-${Date.now()}`,
      date: sale.date,
      month: getMonthAbbr(sale.date),
      billNo: sale.billNo || '-',
      gstType: sale.gstType,
      customer: sale.customer.toUpperCase(),
      location: (sale.location || '-').toUpperCase(),
      qty: Number(sale.qty),
      amount: Number(sale.amount),
      enteredBy
    });
    setSale({ date: today, billNo: '', gstType: 'GST', customer: '', location: '', qty: '', amount: '' });
    showToast('Saree sale recorded successfully!');
  };

  const submitRaw = (e) => {
    e.preventDefault();
    if (!raw.party || !raw.qty || !raw.cost) return;
    onAddRawMaterial({
      id: `rm-${Date.now()}`,
      date: raw.date,
      month: getMonthAbbr(raw.date),
      type: raw.type,
      party: raw.party.toUpperCase(),
      billNo: raw.billNo || 'WO',
      colour: (raw.colour || '-').toUpperCase(),
      qty: Number(raw.qty),
      cost: Number(raw.cost),
      enteredBy
    });
    setRaw({ date: today, type: 'PAVUU', party: '', billNo: '', colour: '', qty: '', cost: '' });
    showToast('Raw material purchase recorded!');
  };

  const submitSareePur = (e) => {
    e.preventDefault();
    if (!sareePur.qty) return;
    const rate = Number(sareePur.rate) || 0;
    const qty = Number(sareePur.qty) || 0;
    const cost = Number(sareePur.cost) || rate * qty;
    onAddSareePurchase({
      id: `sp-${Date.now()}`,
      date: sareePur.date,
      month: getMonthAbbr(sareePur.date),
      billNo: sareePur.billNo || '-',
      type: sareePur.type,
      rate,
      qty,
      cost,
      enteredBy
    });
    setSareePur({ date: today, billNo: '', type: 'INHOUSE MFG (IN)', rate: '100', qty: '', cost: '' });
    showToast('Saree purchase/production entry saved!');
  };

  const submitExpense = (e) => {
    e.preventDefault();
    if (!exp.description || !exp.amount) return;
    onAddExpense({
      id: `ex-${Date.now()}`,
      date: exp.date,
      month: getMonthAbbr(exp.date),
      category: exp.category,
      description: exp.description,
      billNo: exp.billNo || '-',
      amount: Number(exp.amount),
      enteredBy
    });
    setExp({ date: today, category: 'CONSUMABLES', description: '', billNo: '', amount: '' });
    showToast('Expense entry saved!');
  };

  const tabs = [
    { id: 'sale', label: '+ Saree Sale', icon: ShoppingBag, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { id: 'raw', label: '+ Raw Material', icon: Package, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
    { id: 'saree', label: '+ Saree Purchase', icon: Factory, color: 'text-amber-700 bg-amber-50 border-amber-200' },
    { id: 'expense', label: '+ Expense', icon: Receipt, color: 'text-rose-700 bg-rose-50 border-rose-200' }
  ];

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-900 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-medium animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          {toast}
        </div>
      )}

      {/* Entry Type Switcher */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {tabs.map(t => {
          const Icon = t.icon;
          const active = formTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setFormTab(t.id)}
              className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 text-sm font-bold transition-all ${
                active
                  ? 'border-rose-900 bg-rose-900 text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-6">
        {formTab === 'sale' && (
          <form onSubmit={submitSale} className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-700" /> New Saree Sale Entry
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Date</label>
                <input type="date" required value={sale.date} onChange={e => setSale({ ...sale, date: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Bill No</label>
                <input type="text" placeholder="e.g. 311" value={sale.billNo} onChange={e => setSale({ ...sale, billNo: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Bill Type</label>
                <select value={sale.gstType} onChange={e => setSale({ ...sale, gstType: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none">
                  <option value="GST">GST</option>
                  <option value="W/O">W/O (Without GST)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Customer Name *</label>
                <input type="text" required placeholder="e.g. MAHESH TEXTILES" value={sale.customer} onChange={e => setSale({ ...sale, customer: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Location</label>
                <input type="text" placeholder="e.g. MADURAI / APK" value={sale.location} onChange={e => setSale({ ...sale, location: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Qty (Nos) *</label>
                  <input type="number" required min="1" placeholder="100" value={sale.qty} onChange={e => setSale({ ...sale, qty: e.target.value })}
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Amount (₹) *</label>
                  <input type="number" required min="1" placeholder="31500" value={sale.amount} onChange={e => setSale({ ...sale, amount: e.target.value })}
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm shadow-sm transition-colors">
              Save Saree Sale
            </button>
          </form>
        )}

        {formTab === 'raw' && (
          <form onSubmit={submitRaw} className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-700" /> New Raw Material Purchase
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Date</label>
                <input type="date" required value={raw.date} onChange={e => setRaw({ ...raw, date: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Category / Type</label>
                <select value={raw.type} onChange={e => setRaw({ ...raw, type: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none">
                  <option value="PAVUU">PAVUU</option>
                  <option value="POLY YARN">POLY YARN (NOOL)</option>
                  <option value="PAKKA">PAKKA</option>
                  <option value="DYEING">DYEING</option>
                  <option value="PRINT">PRINT</option>
                  <option value="FOLDING">FOLDING</option>
                  <option value="PASAI">PASAI</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Party / Supplier *</label>
                <input type="text" required placeholder="e.g. SALEM MANICKEM ENTERPRISES" value={raw.party} onChange={e => setRaw({ ...raw, party: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Bill No</label>
                <input type="text" placeholder="e.g. 27 or WO" value={raw.billNo} onChange={e => setRaw({ ...raw, billNo: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Colour</label>
                <input type="text" placeholder="e.g. RANI ROSE / -" value={raw.colour} onChange={e => setRaw({ ...raw, colour: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Qty *</label>
                  <input type="number" required step="0.1" min="0.1" placeholder="10" value={raw.qty} onChange={e => setRaw({ ...raw, qty: e.target.value })}
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 uppercase">Total Cost (₹) *</label>
                  <input type="number" required min="1" placeholder="9240" value={raw.cost} onChange={e => setRaw({ ...raw, cost: e.target.value })}
                    className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-rose-800/20 focus:border-rose-800 outline-none" />
                </div>
              </div>
            </div>
            <button type="submit" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm shadow-sm transition-colors">
              Save Raw Material Entry
            </button>
          </form>
        )}

        {formTab === 'saree' && (
          <form onSubmit={submitSareePur} className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Factory className="w-5 h-5 text-amber-700" /> Saree Purchase / In-House Mfg
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Date</label>
                <input type="date" required value={sareePur.date} onChange={e => setSareePur({ ...sareePur, date: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Bill No</label>
                <input type="text" placeholder="e.g. 5 or -" value={sareePur.billNo} onChange={e => setSareePur({ ...sareePur, billNo: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Source Type</label>
                <select value={sareePur.type} onChange={e => {
                  const t = e.target.value;
                  setSareePur({ ...sareePur, type: t, rate: t.includes('INHOUSE') ? '100' : '250' });
                }}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none">
                  <option value="INHOUSE MFG (IN)">INHOUSE MFG (IN)</option>
                  <option value="OUTSOURCE (OUT)">OUTSOURCE (OUT)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Rate per Saree (₹)</label>
                <input type="number" value={sareePur.rate} onChange={e => setSareePur({ ...sareePur, rate: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Qty (Nos) *</label>
                <input type="number" required min="1" placeholder="100" value={sareePur.qty} onChange={e => setSareePur({ ...sareePur, qty: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Total Cost (auto if blank)</label>
                <input type="number" placeholder={String((Number(sareePur.rate) || 0) * (Number(sareePur.qty) || 0))} value={sareePur.cost} onChange={e => setSareePur({ ...sareePur, cost: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shadow-sm transition-colors">
              Save Saree Purchase
            </button>
          </form>
        )}

        {formTab === 'expense' && (
          <form onSubmit={submitExpense} className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-rose-700" /> Record Other Expense
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Date</label>
                <input type="date" required value={exp.date} onChange={e => setExp({ ...exp, date: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Category</label>
                <select value={exp.category} onChange={e => setExp({ ...exp, category: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white outline-none">
                  <option value="CONSUMABLES">CONSUMABLES</option>
                  <option value="SALARY">SALARY</option>
                  <option value="TRANSPORT">TRANSPORT / FREIGHT</option>
                  <option value="MAINTENANCE">LOOM MAINTENANCE</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Description *</label>
                <input type="text" required placeholder="e.g. Weaver wages / diesel" value={exp.description} onChange={e => setExp({ ...exp, description: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600 uppercase">Amount (₹) *</label>
                <input type="number" required min="1" placeholder="2500" value={exp.amount} onChange={e => setExp({ ...exp, amount: e.target.value })}
                  className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-semibold text-sm shadow-sm transition-colors">
              Save Expense
            </button>
          </form>
        )}
      </div>

      {/* Recent Submissions (Staff-safe view: NO profit/cost summary totals) */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">
          Recent Submissions ({recentEntries.length})
        </h4>
        {recentEntries.length === 0 ? (
          <p className="text-sm text-slate-400 py-4 text-center">No entries submitted in this session yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentEntries.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-700 mr-2">
                    {item.kind}
                  </span>
                  <span className="font-semibold text-slate-800">{item.label}</span>
                  <span className="text-xs text-slate-400 ml-2">{item.date}</span>
                </div>
                <span className="text-xs font-medium text-slate-500">Qty: {item.qty ?? '-'}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// =============================================================================
// MAIN APP COMPONENT
// =============================================================================

export default function App() {
  const [role, setRole] = useState(() => loadState('mt_role', null));
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Persisted Data States
  const [rawPurchases, setRawPurchases] = useState(() => loadState('mt_raw', INITIAL_RAW_PURCHASES));
  const [sareeSales, setSareeSales] = useState(() => loadState('mt_sales', INITIAL_SAREE_SALES));
  const [sareePurchases, setSareePurchases] = useState(() => loadState('mt_saree_pur', INITIAL_SAREE_PURCHASES));
  const [noolStock, setNoolStock] = useState(() => loadState('mt_nool', INITIAL_NOOL_STOCK));
  const [expenses, setExpenses] = useState(() => loadState('mt_exp', INITIAL_EXPENSES));
  const [staffSessionEntries, setStaffSessionEntries] = useState([]);

  // Filter States
  const [stockSearch, setStockSearch] = useState('');
  const [salesMonthFilter, setSalesMonthFilter] = useState('ALL');
  const [salesGstFilter, setSalesGstFilter] = useState('ALL');
  const [salesSearch, setSalesSearch] = useState('');
  const [rawMonthFilter, setRawMonthFilter] = useState('ALL');
  const [rawTypeFilter, setRawTypeFilter] = useState('ALL');
  const [sareePurTypeFilter, setSareePurTypeFilter] = useState('ALL');

  // Persist changes to localStorage
  useEffect(() => { localStorage.setItem('mt_role', JSON.stringify(role)); }, [role]);
  useEffect(() => { localStorage.setItem('mt_raw', JSON.stringify(rawPurchases)); }, [rawPurchases]);
  useEffect(() => { localStorage.setItem('mt_sales', JSON.stringify(sareeSales)); }, [sareeSales]);
  useEffect(() => { localStorage.setItem('mt_saree_pur', JSON.stringify(sareePurchases)); }, [sareePurchases]);
  useEffect(() => { localStorage.setItem('mt_nool', JSON.stringify(noolStock)); }, [noolStock]);
  useEffect(() => { localStorage.setItem('mt_exp', JSON.stringify(expenses)); }, [expenses]);

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setActiveTab(selectedRole === 'admin' ? 'overview' : 'entry');
  };

  const handleLogout = () => {
    setRole(null);
    setMobileMenuOpen(false);
  };

  const handleResetDemo = () => {
    setRawPurchases(INITIAL_RAW_PURCHASES);
    setSareeSales(INITIAL_SAREE_SALES);
    setSareePurchases(INITIAL_SAREE_PURCHASES);
    setNoolStock(INITIAL_NOOL_STOCK);
    setExpenses(INITIAL_EXPENSES);
    setStaffSessionEntries([]);
  };

  // Entry Handlers
  const addSale = (entry) => {
    setSareeSales(prev => [entry, ...prev]);
    setStaffSessionEntries(prev => [{ id: entry.id, kind: 'SALE', label: `${entry.customer} (${entry.gstType})`, date: entry.date, qty: entry.qty }, ...prev]);
  };
  const addRawMaterial = (entry) => {
    setRawPurchases(prev => [entry, ...prev]);
    setStaffSessionEntries(prev => [{ id: entry.id, kind: 'RAW', label: `${entry.type} - ${entry.party}`, date: entry.date, qty: entry.qty }, ...prev]);
  };
  const addSareePurchase = (entry) => {
    setSareePurchases(prev => [entry, ...prev]);
    setStaffSessionEntries(prev => [{ id: entry.id, kind: 'SAREE', label: entry.type, date: entry.date, qty: entry.qty }, ...prev]);
  };
  const addExpense = (entry) => {
    setExpenses(prev => [entry, ...prev]);
    setStaffSessionEntries(prev => [{ id: entry.id, kind: 'EXP', label: `${entry.category} - ${entry.description}`, date: entry.date, qty: '-' }, ...prev]);
  };

  const adjustNoolStock = (id, delta) => {
    setNoolStock(prev => prev.map(item => {
      if (item.id !== id) return item;
      return delta > 0
        ? { ...item, inQty: +(item.inQty + delta).toFixed(1) }
        : { ...item, outQty: Math.max(0, +(item.outQty + Math.abs(delta)).toFixed(1)) };
    }));
  };

  // Derived KPI Metrics
  const kpis = useMemo(() => {
    const totalSalesAmount = sareeSales.reduce((s, r) => s + r.amount, 0);
    const totalSareesSold = sareeSales.reduce((s, r) => s + r.qty, 0);
    const totalRawCost = rawPurchases.reduce((s, r) => s + r.cost, 0);
    const totalSareePurCost = sareePurchases.reduce((s, r) => s + r.cost, 0);
    const totalExpenses = expenses.reduce((s, r) => s + r.amount, 0);
    const totalNoolRemaining = noolStock.reduce((s, r) => s + (r.open + r.inQty - r.outQty), 0);
    const lowStockColours = noolStock.filter(r => (r.open + r.inQty - r.outQty) < 6);
    const netProfit = totalSalesAmount - (totalRawCost + totalSareePurCost + totalExpenses);
    return {
      totalSalesAmount, totalSareesSold, totalRawCost, totalSareePurCost,
      totalExpenses, totalNoolRemaining, lowStockColours, netProfit
    };
  }, [sareeSales, rawPurchases, sareePurchases, expenses, noolStock]);

  // Filtered Lists
  const filteredStock = useMemo(() => {
    return noolStock.filter(i => i.colour.toLowerCase().includes(stockSearch.toLowerCase()));
  }, [noolStock, stockSearch]);

  const filteredSales = useMemo(() => {
    return sareeSales.filter(r => {
      if (salesMonthFilter !== 'ALL' && r.month !== salesMonthFilter) return false;
      if (salesGstFilter !== 'ALL' && r.gstType !== salesGstFilter) return false;
      if (salesSearch && !`${r.customer} ${r.location} ${r.billNo}`.toLowerCase().includes(salesSearch.toLowerCase())) return false;
      return true;
    });
  }, [sareeSales, salesMonthFilter, salesGstFilter, salesSearch]);

  const filteredRaw = useMemo(() => {
    return rawPurchases.filter(r => {
      if (rawMonthFilter !== 'ALL' && r.month !== rawMonthFilter) return false;
      if (rawTypeFilter !== 'ALL' && r.type !== rawTypeFilter) return false;
      return true;
    });
  }, [rawPurchases, rawMonthFilter, rawTypeFilter]);

  const filteredSareePur = useMemo(() => {
    return sareePurchases.filter(r => {
      if (sareePurTypeFilter !== 'ALL' && !r.type.includes(sareePurTypeFilter)) return false;
      return true;
    });
  }, [sareePurchases, sareePurTypeFilter]);

  // Pie Chart Data for Cost vs Sales Breakdown
  const costBreakdownData = [
    { name: 'Raw Material', value: kpis.totalRawCost, color: '#4338ca' },
    { name: 'Saree Purchase', value: kpis.totalSareePurCost, color: '#d97706' },
    { name: 'Expenses', value: kpis.totalExpenses, color: '#be123c' }
  ];

  // If not logged in, render Login Screen
  if (!role) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  const adminNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'stock', label: 'Nool Stock', icon: Layers },
    { id: 'sales', label: 'Saree Sales', icon: ShoppingBag },
    { id: 'raw', label: 'Raw Materials', icon: Package },
    { id: 'saree', label: 'Saree Purchase', icon: Factory },
    { id: 'entry', label: 'Add Entry', icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-gradient-to-r from-rose-950 via-rose-900 to-indigo-950 text-white shadow-lg border-b border-amber-400/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {role === 'admin' && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-white/10"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
            <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center">
              <Layers className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg leading-tight tracking-tight">
                R. Mahalakshmi <span className="text-amber-300">Textiles</span>
              </h1>
              <p className="text-[11px] text-rose-100/75 hidden sm:block">
                {role === 'admin' ? 'Admin / Owner Analytics Dashboard' : 'Shop Floor Staff — Daily Entry Portal'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
              role === 'admin'
                ? 'bg-amber-400/20 text-amber-200 border-amber-300/40'
                : 'bg-indigo-400/20 text-indigo-100 border-indigo-300/40'
            }`}>
              {role === 'admin' ? 'Admin' : 'Staff'}
            </span>
            {role === 'admin' && (
              <button
                onClick={handleResetDemo}
                title="Reset Demo Data"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            )}
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout / Switch Role</span>
            </button>
          </div>
        </div>

        {/* Admin Sub-Nav Tabs (Desktop) */}
        {role === 'admin' && (
          <nav className="hidden lg:block bg-black/15 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 flex items-center gap-1">
              {adminNav.map(tab => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                      active
                        ? 'border-amber-300 text-amber-200 bg-white/5'
                        : 'border-transparent text-rose-100/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* Mobile Nav Drawer for Admin */}
        {role === 'admin' && mobileMenuOpen && (
          <div className="lg:hidden bg-rose-950 border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-2">
            {adminNav.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                    activeTab === tab.id ? 'bg-amber-400/20 text-amber-200' : 'text-rose-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* STAFF VIEW: Entry-Only Portal */}
        {role === 'staff' ? (
          <div className="max-w-4xl mx-auto space-y-5">
            <div className="bg-indigo-900 text-white rounded-2xl p-5 flex items-center justify-between shadow-sm">
              <div>
                <h2 className="text-xl font-bold">Daily Entry Hub</h2>
                <p className="text-indigo-200 text-xs mt-1">
                  Entries are tagged automatically as <strong>Staff</strong> for {new Date().toLocaleDateString('en-IN')}.
                </p>
              </div>
              <Calendar className="w-8 h-8 text-indigo-300 hidden sm:block" />
            </div>

            <DataEntryHub
              enteredBy="Staff"
              onAddSale={addSale}
              onAddRawMaterial={addRawMaterial}
              onAddSareePurchase={addSareePurchase}
              onAddExpense={addExpense}
              recentEntries={staffSessionEntries}
            />
          </div>
        ) : (
          /* ADMIN VIEW */
          <div className="space-y-6">
            {/* TAB 1: OVERVIEW & PROFIT SUMMARY */}
            {activeTab === 'overview' && (
              <>
                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Saree Sales</span>
                      <span className="p-2 rounded-xl bg-emerald-50 text-emerald-700"><ShoppingBag className="w-4 h-4" /></span>
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{formatINR(kpis.totalSalesAmount)}</div>
                    <div className="text-xs text-slate-500 mt-1">{kpis.totalSareesSold} sarees sold across {sareeSales.length} bills</div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Raw Material Cost</span>
                      <span className="p-2 rounded-xl bg-indigo-50 text-indigo-700"><Package className="w-4 h-4" /></span>
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{formatINR(kpis.totalRawCost)}</div>
                    <div className="text-xs text-slate-500 mt-1">{rawPurchases.length} entries (Pavu, Yarn, Dyeing, Print)</div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Saree Purchase Cost</span>
                      <span className="p-2 rounded-xl bg-amber-50 text-amber-700"><Factory className="w-4 h-4" /></span>
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{formatINR(kpis.totalSareePurCost)}</div>
                    <div className="text-xs text-slate-500 mt-1">In-House Mfg & Outsource combined</div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Other Expenses</span>
                      <span className="p-2 rounded-xl bg-rose-50 text-rose-700"><Receipt className="w-4 h-4" /></span>
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{formatINR(kpis.totalExpenses)}</div>
                    <div className="text-xs text-slate-500 mt-1">Consumables, Salaries & Misc</div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Current Nool Stock</span>
                      <span className="p-2 rounded-xl bg-cyan-50 text-cyan-700"><Layers className="w-4 h-4" /></span>
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-2">{formatQty(kpis.totalNoolRemaining)} units</div>
                    <div className="text-xs text-amber-700 font-medium mt-1">
                      {kpis.lowStockColours.length} colours below threshold (&lt; 6)
                    </div>
                  </div>

                  <div className={`rounded-2xl p-5 border shadow-sm ${kpis.netProfit >= 0 ? 'bg-emerald-900 text-white border-emerald-800' : 'bg-rose-900 text-white border-rose-800'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider opacity-80">Estimated Net Profit</span>
                      <TrendingUp className="w-4 h-4 text-amber-300" />
                    </div>
                    <div className="text-2xl font-bold mt-2">{formatINR(kpis.netProfit)}</div>
                    <div className="text-xs opacity-80 mt-1">Sales minus recorded ledger costs</div>
                  </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Monthly Raw Material Spend Chart */}
                  <div className="lg:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                    <h3 className="text-base font-bold text-slate-900 mb-1">Monthly Raw Material Spend (Apr–Sep 2025-26)</h3>
                    <p className="text-xs text-slate-500 mb-4">From MAHALAKSHMI - SHOP - 16OCT25.xlsx SUMMARY</p>
                    <div className="h-72 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={INITIAL_SUMMARY_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                          <Tooltip formatter={(value) => formatINR(value)} />
                          <Legend wrapperStyle={{ fontSize: 12 }} />
                          <Bar dataKey="noolCost" name="Nool (Yarn)" stackId="a" fill="#4338ca" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="pavuCost" name="Pavu" stackId="a" fill="#881337" />
                          <Bar dataKey="dyeingCost" name="Dyeing" stackId="a" fill="#d97706" />
                          <Bar dataKey="pakkaCost" name="Pakka" stackId="a" fill="#0d9488" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Cost Breakdown Pie */}
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col">
                    <h3 className="text-base font-bold text-slate-900 mb-1">Cost Distribution</h3>
                    <p className="text-xs text-slate-500 mb-2">Current ledger share</p>
                    <div className="h-56 w-full flex-1">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={costBreakdownData}
                            cx="50%" cy="50%"
                            innerRadius={50} outerRadius={80}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {costBreakdownData.map((entry, idx) => (
                              <Cell key={idx} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => formatINR(value)} />
                          <Legend wrapperStyle={{ fontSize: 12 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Low Stock Alert Strip */}
                {kpis.lowStockColours.length > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-3">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      Low-Stock Nool Colour Alerts (Remaining &lt; 6 units)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {kpis.lowStockColours.map(c => (
                        <span key={c.id} className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-semibold text-amber-900">
                          {c.colour}: <strong>{formatQty(c.open + c.inQty - c.outQty)}</strong> left
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: NOOL STOCK */}
            {activeTab === 'stock' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Nool Stock Holding by Colour</h2>
                    <p className="text-xs text-slate-500">Baseline from NOOL STOCK (2) as of 19/08/2025</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search colour..."
                        value={stockSearch}
                        onChange={e => setStockSearch(e.target.value)}
                        className="pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-rose-800"
                      />
                    </div>
                    <button
                      onClick={() => downloadCSV(
                        'nool_stock.csv',
                        ['Colour', 'Open', 'In', 'Total', 'Out', 'Remaining'],
                        noolStock.map(i => [i.colour, i.open, i.inQty, i.open + i.inQty, i.outQty, (i.open + i.inQty - i.outQty).toFixed(1)])
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
                    >
                      <Download className="w-4 h-4" /> CSV
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-5 py-3">Colour</th>
                        <th className="px-4 py-3 text-right">Open</th>
                        <th className="px-4 py-3 text-right">In</th>
                        <th className="px-4 py-3 text-right">Total</th>
                        <th className="px-4 py-3 text-right">Out</th>
                        <th className="px-4 py-3 text-right">Remaining</th>
                        <th className="px-5 py-3 text-center">Quick Adjust</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStock.map(item => {
                        const total = item.open + item.inQty;
                        const rem = total - item.outQty;
                        const badgeClass = rem >= 8
                          ? 'bg-emerald-100 text-emerald-800'
                          : rem >= 6
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800';
                        return (
                          <tr key={item.id} className="hover:bg-slate-50/70">
                            <td className="px-5 py-3 font-bold text-slate-900">{item.colour}</td>
                            <td className="px-4 py-3 text-right text-slate-600">{formatQty(item.open)}</td>
                            <td className="px-4 py-3 text-right text-emerald-700 font-medium">{formatQty(item.inQty)}</td>
                            <td className="px-4 py-3 text-right font-semibold">{formatQty(total)}</td>
                            <td className="px-4 py-3 text-right text-rose-700">{formatQty(item.outQty)}</td>
                            <td className="px-4 py-3 text-right">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${badgeClass}`}>
                                {formatQty(rem)}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  onClick={() => adjustNoolStock(item.id, -1)}
                                  className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                                  title="Use 1 unit (Out)"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => adjustNoolStock(item.id, 1)}
                                  className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                                  title="Add 1 unit (In)"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 3: SAREE SALES REGISTER */}
            {activeTab === 'sales' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Saree Sales Register</h2>
                    <p className="text-xs text-slate-500">
                      Showing {filteredSales.length} bills · Total: <strong>{formatINR(filteredSales.reduce((s, r) => s + r.amount, 0))}</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      placeholder="Customer / Location..."
                      value={salesSearch}
                      onChange={e => setSalesSearch(e.target.value)}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none"
                    />
                    <select value={salesMonthFilter} onChange={e => setSalesMonthFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                      <option value="ALL">All Months</option>
                      <option value="APR">APR</option>
                      <option value="MAY">MAY</option>
                      <option value="JUNE">JUNE</option>
                      <option value="JULY">JULY</option>
                      <option value="AUG">AUG</option>
                      <option value="SEP">SEP</option>
                      <option value="DEC">DEC</option>
                    </select>
                    <select value={salesGstFilter} onChange={e => setSalesGstFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                      <option value="ALL">All Bills</option>
                      <option value="GST">GST</option>
                      <option value="W/O">W/O</option>
                    </select>
                    <button
                      onClick={() => downloadCSV(
                        'saree_sales.csv',
                        ['Date', 'Month', 'Bill No', 'GST Type', 'Customer', 'Location', 'Qty', 'Amount'],
                        filteredSales.map(r => [r.date, r.month, r.billNo, r.gstType, r.customer, r.location, r.qty, r.amount])
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
                    >
                      <Download className="w-4 h-4" /> CSV
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Bill</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Customer</th>
                        <th className="px-4 py-3">Location</th>
                        <th className="px-4 py-3 text-right">Qty</th>
                        <th className="px-4 py-3 text-right">Amount</th>
                        <th className="px-4 py-3 text-center">Del</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSales.map(r => (
                        <tr key={r.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 whitespace-nowrap text-slate-600">{r.date}</td>
                          <td className="px-4 py-3 font-medium">{r.billNo}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${r.gstType === 'GST' ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-700'}`}>
                              {r.gstType}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-900">{r.customer}</td>
                          <td className="px-4 py-3 text-slate-600">{r.location}</td>
                          <td className="px-4 py-3 text-right">{r.qty}</td>
                          <td className="px-4 py-3 text-right font-bold text-emerald-700">{formatINR(r.amount)}</td>
                          <td className="px-4 py-3 text-center">
                            <button onClick={() => setSareeSales(prev => prev.filter(x => x.id !== r.id))} className="text-slate-400 hover:text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: RAW MATERIAL PURCHASES */}
            {activeTab === 'raw' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Raw Material Purchases</h2>
                    <p className="text-xs text-slate-500">
                      Showing {filteredRaw.length} entries · Total: <strong>{formatINR(filteredRaw.reduce((s, r) => s + r.cost, 0))}</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={rawMonthFilter} onChange={e => setRawMonthFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                      <option value="ALL">All Months</option>
                      <option value="APR">APR</option>
                      <option value="MAY">MAY</option>
                      <option value="DEC">DEC</option>
                    </select>
                    <select value={rawTypeFilter} onChange={e => setRawTypeFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                      <option value="ALL">All Types</option>
                      <option value="PAVUU">PAVUU</option>
                      <option value="POLY YARN">POLY YARN</option>
                      <option value="DYEING">DYEING</option>
                      <option value="PRINT">PRINT</option>
                      <option value="FOLDING">FOLDING</option>
                      <option value="PASAI">PASAI</option>
                    </select>
                    <button
                      onClick={() => downloadCSV(
                        'raw_materials.csv',
                        ['Date', 'Month', 'Type', 'Party', 'Bill No', 'Colour', 'Qty', 'Cost'],
                        filteredRaw.map(r => [r.date, r.month, r.type, r.party, r.billNo, r.colour, r.qty, r.cost])
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
                    >
                      <Download className="w-4 h-4" /> CSV
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3">Party</th>
                        <th className="px-4 py-3">Bill</th>
                        <th className="px-4 py-3">Colour</th>
                        <th className="px-4 py-3 text-right">Qty</th>
                        <th className="px-4 py-3 text-right">Cost</th>
                        <th className="px-4 py-3 text-center">Del</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRaw.map(r => (
                        <tr key={r.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 whitespace-nowrap text-slate-600">{r.date}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 text-indigo-800">{r.type}</span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-slate-900">{r.party}</td>
                          <td className="px-4 py-3 text-slate-600">{r.billNo}</td>
                          <td className="px-4 py-3 text-slate-600">{r.colour}</td>
                          <td className="px-4 py-3 text-right">{r.qty}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900">{formatINR(r.cost)}</td>
                          <td className="px-4 py-3 text-center">
                            <button onClick={() => setRawPurchases(prev => prev.filter(x => x.id !== r.id))} className="text-slate-400 hover:text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 5: SAREE PURCHASE / PRODUCTION */}
            {activeTab === 'saree' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Saree Purchase & In-House Production</h2>
                    <p className="text-xs text-slate-500">
                      Showing {filteredSareePur.length} entries · Total: <strong>{formatINR(filteredSareePur.reduce((s, r) => s + r.cost, 0))}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select value={sareePurTypeFilter} onChange={e => setSareePurTypeFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white">
                      <option value="ALL">All Sources</option>
                      <option value="INHOUSE">INHOUSE MFG (IN)</option>
                      <option value="OUTSOURCE">OUTSOURCE (OUT)</option>
                    </select>
                    <button
                      onClick={() => downloadCSV(
                        'saree_purchases.csv',
                        ['Date', 'Month', 'Bill No', 'Type', 'Rate', 'Qty', 'Cost'],
                        filteredSareePur.map(r => [r.date, r.month, r.billNo, r.type, r.rate, r.qty, r.cost])
                      )}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
                    >
                      <Download className="w-4 h-4" /> CSV
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Bill</th>
                        <th className="px-4 py-3">Source Type</th>
                        <th className="px-4 py-3 text-right">Rate</th>
                        <th className="px-4 py-3 text-right">Qty</th>
                        <th className="px-4 py-3 text-right">Total Cost</th>
                        <th className="px-4 py-3 text-center">Del</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSareePur.map(r => (
                        <tr key={r.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 whitespace-nowrap text-slate-600">{r.date}</td>
                          <td className="px-4 py-3">{r.billNo}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${r.type.includes('INHOUSE') ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {r.type}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-slate-600">{formatINR(r.rate)}</td>
                          <td className="px-4 py-3 text-right font-semibold">{r.qty}</td>
                          <td className="px-4 py-3 text-right font-bold text-slate-900">{formatINR(r.cost)}</td>
                          <td className="px-4 py-3 text-center">
                            <button onClick={() => setSareePurchases(prev => prev.filter(x => x.id !== r.id))} className="text-slate-400 hover:text-rose-600">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 6: ADMIN ADD ENTRY */}
            {activeTab === 'entry' && (
              <div className="max-w-4xl mx-auto">
                <DataEntryHub
                  enteredBy="Admin"
                  onAddSale={addSale}
                  onAddRawMaterial={addRawMaterial}
                  onAddSareePurchase={addSareePurchase}
                  onAddExpense={addExpense}
                  recentEntries={staffSessionEntries}
                />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}