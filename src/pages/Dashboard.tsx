import React from "react";
import { motion } from "motion/react";
import { 
  TrendingUp, 
  Droplets, 
  Flame, 
  Target, 
  Plus, 
  ChevronRight,
  Apple,
  Coffee,
  Sun,
  Moon,
  Zap,
  Trophy,
  Activity
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { cn } from "../lib/utils";

const data = [
  { name: "Mon", calories: 1800, goal: 2000 },
  { name: "Tue", calories: 2100, goal: 2000 },
  { name: "Wed", calories: 1950, goal: 2000 },
  { name: "Thu", calories: 2300, goal: 2000 },
  { name: "Fri", calories: 2000, goal: 2000 },
  { name: "Sat", calories: 2400, goal: 2000 },
  { name: "Sun", calories: 1700, goal: 2000 },
];

const StatCard = ({ title, value, unit, icon: Icon, color, bg }: any) => (
  <div className="frosted-card p-6 flex items-center gap-4 hover:scale-[1.02]">
    <div className={`w-14 h-14 rounded-2xl ${bg} flex items-center justify-center shadow-inner`}>
      <Icon className={`w-7 h-7 ${color}`} />
    </div>
    <div>
      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">{title}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-display font-bold text-slate-800">{value}</span>
        <span className="text-sm text-slate-400 font-medium">{unit}</span>
      </div>
    </div>
  </div>
);

// Streak Component
const StreakDisplay = ({ days }: { days: number }) => (
  <div className="relative group cursor-pointer inline-block">
    <div className="absolute inset-0 bg-orange-400 blur-xl opacity-30 group-hover:opacity-50 transition-opacity rounded-full" />
    <div className="relative flex items-center gap-4 bg-white/60 backdrop-blur-md border border-white px-6 py-3 rounded-[2rem] shadow-xl shadow-orange-950/5">
      <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center animate-bounce-slow">
        <Zap className="w-7 h-7 text-orange-500 fill-orange-500" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Current Streak</p>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-display font-bold text-slate-800">{days}</span>
          <span className="text-sm text-orange-500 font-bold uppercase tracking-tight">Days</span>
        </div>
      </div>
    </div>
  </div>
);

const MilestoneItem = ({ milestone, current, label, icon: Icon, color }: any) => {
  const isReached = current >= milestone;
  return (
    <div className={cn("p-4 rounded-3xl border flex flex-col items-center gap-2 transition-all", 
      isReached ? "bg-white border-white shadow-lg scale-105" : "bg-white/40 border-dashed border-slate-200 opacity-60")}>
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", isReached ? color : "bg-slate-100 text-slate-300")}>
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
      {isReached && <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-white"><Trophy className="w-3 h-3 text-white" /></div>}
    </div>
  );
};

export default function Dashboard() {
  const [streakDays, setStreakDays] = useState(14);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 pb-16 max-w-7xl mx-auto relative z-10"
    >
      <header className="mb-10 flex flex-col md:flex-row md:items-start justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">Good morning, Elena</h1>
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </div>
          <p className="text-slate-500 font-medium">Your nutrition plan is optimized for <span className="text-emerald-600">high energy</span> today.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-6">
          <StreakDisplay days={streakDays} />
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-emerald-900 text-white px-6 py-4 rounded-2xl font-bold text-sm shadow-xl shadow-emerald-900/10 active:scale-95 transition-all hover:bg-emerald-800 uppercase tracking-widest">
              <Plus className="w-4 h-4" /> Log Intake
            </button>
          </div>
        </div>
      </header>

      {/* Gamification Strip */}
      <div className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        <MilestoneItem milestone={7} current={streakDays} label="7 Day Goal" icon={Activity} color="bg-emerald-100 text-emerald-600" />
        <MilestoneItem milestone={14} current={streakDays} label="Fortnight" icon={Trophy} color="bg-orange-100 text-orange-600" />
        <MilestoneItem milestone={30} current={streakDays} label="Monthly" icon={Target} color="bg-blue-100 text-blue-600" />
        <div className="frosted-card p-4 border-dashed border-slate-200 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-emerald-500 transition-colors">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Upcoming Reward</p>
          <p className="text-xs font-bold text-slate-800">Premium AI Insights</p>
          <p className="text-[9px] text-emerald-600 font-bold uppercase mt-1">16 Days Remaining</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Daily Calories" value="1,842" unit="/ 2200" icon={Flame} color="text-orange-600" bg="bg-orange-100/50" />
        <StatCard title="Water Intake" value="2.4" unit="Liters" icon={Droplets} color="text-blue-600" bg="bg-blue-100/50" />
        <StatCard title="Protein" value="142" unit="g" icon={Target} color="text-rose-600" bg="bg-rose-100/50" />
        <div className="bg-emerald-600 p-6 rounded-[2rem] shadow-xl shadow-emerald-600/30 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8 group-hover:scale-125 transition-transform" />
          <p className="text-emerald-100 text-[10px] font-bold uppercase tracking-widest mb-1">Health Score</p>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-display font-bold">94</span>
            <span className="text-sm text-emerald-100/80 font-medium">Excellent</span>
          </div>
          <p className="text-[10px] text-emerald-100/80 leading-relaxed font-medium uppercase tracking-tight">Top 5% of users today</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 frosted-card p-8 group">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-bold text-xl text-slate-800 tracking-tight">Weight Trends</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-slate-100 rounded-xl text-[10px] font-bold text-slate-600 uppercase tracking-widest hover:bg-white transition-colors border border-transparent hover:border-slate-200">Weekly</button>
              <button className="px-4 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">Monthly</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#64748b', fontWeight: 700 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#64748b', fontWeight: 700 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.4)', stroke: '#fff', strokeWidth: 1 }} 
                  contentStyle={{ borderRadius: '24px', border: '1px solid rgba(255,255,255,0.8)', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="calories" radius={[12, 12, 12, 12]} barSize={44}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.calories > entry.goal ? 'rgba(5, 150, 105, 0.8)' : 'rgba(5, 150, 105, 0.4)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Schedule */}
        <div className="frosted-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-bold text-xl text-slate-800 tracking-tight">Smart Timeline</h3>
            <button className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-400 hover:text-emerald-600 transition-colors shadow-sm">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-6 flex-1">
            {[
              { time: "08:30 AM", meal: "Greek Yogurt Parfait", icon: "🥣", color: "bg-emerald-50", kcal: 340, desc: "Blueberries, Almonds, Chia", done: true },
              { time: "12:45 PM", meal: "Quinoa & Salmon", icon: "🥗", color: "bg-emerald-50", kcal: 520, desc: "Asparagus, Avocado", done: false },
              { time: "04:00 PM", meal: "Green Apple", icon: "🍎", color: "bg-slate-50", kcal: 180, desc: "Peanut Butter", done: false }
            ].map((item, i) => (
              <div key={i} className={cn("flex items-center gap-6 p-4 rounded-3xl transition-all border", item.done ? "bg-white/40 border-white/60" : "bg-white/80 border-white shadow-sm")}>
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-2xl shadow-inner`}>
                  {item.done ? <div className="w-3 h-3 bg-emerald-500 rounded-full" /> : item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.time}</span>
                  </div>
                  <p className="font-bold text-slate-800 truncate">{item.meal}</p>
                  <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-tight">{item.kcal} kcal</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 rounded-2xl bg-white/60 border border-white text-slate-600 font-bold text-sm hover:bg-emerald-50 hover:text-emerald-700 transition-all flex items-center justify-center gap-2 shadow-sm backdrop-blur-sm">
            Complete Schedule <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* AI Suggestion Box */}
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="mt-8 p-8 bg-emerald-800 backdrop-blur-xl border border-emerald-700/50 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-2xl shadow-emerald-900/10"
      >
        <div className="z-10 bg-emerald-400/20 p-5 rounded-3xl backdrop-blur-sm">
          <Apple className="w-10 h-10 text-emerald-300" />
        </div>
        <div className="z-10 flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <span className="text-emerald-300 text-[10px] font-bold uppercase tracking-[0.2em]">AI Insight</span>
          </div>
          <p className="text-white font-display font-medium text-lg leading-snug">
            "Based on your heart rate trend, I suggest increasing Magnesium-rich foods today to optimize your recovery score."
          </p>
        </div>
        <button className="z-10 whitespace-nowrap bg-emerald-400 text-emerald-950 px-8 py-4 rounded-2xl font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-emerald-400/20">
          Chat with Coach
        </button>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400/10 rounded-full blur-[60px] -ml-24 -mb-24" />
      </motion.div>
    </motion.div>
  );
}
