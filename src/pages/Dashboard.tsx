import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { Users, BookOpen, GraduationCap, TrendingUp, Activity, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const stats: Array<{ title: string; value: string; change: string; icon: any; trend: 'up' | 'down' }> = [
    { title: 'Total Students', value: '2,543', change: '+12%', icon: Users, trend: 'up' as const },
    { title: 'Total Courses', value: '128', change: '+8%', icon: BookOpen, trend: 'up' as const },
    { title: 'Total Instructors', value: '45', change: '+5%', icon: GraduationCap, trend: 'up' as const },
    { title: 'Completion Rate', value: '87%', change: '+3%', icon: TrendingUp, trend: 'up' as const },
    { title: 'Active Learners', value: '1,892', change: '+15%', icon: Activity, trend: 'up' as const },
    { title: 'Active Sessions', value: '342', change: '-2%', icon: Clock, trend: 'down' as const },
  ];

  const engagementData = [
    { month: 'Jan', engagement: 65 },
    { month: 'Feb', engagement: 72 },
    { month: 'Mar', engagement: 68 },
    { month: 'Apr', engagement: 85 },
    { month: 'May', engagement: 92 },
    { month: 'Jun', engagement: 88 },
  ];

  const performanceData = [
    { course: 'AI Basics', completion: 92 },
    { course: 'Web Dev', completion: 85 },
    { course: 'Data Science', completion: 78 },
    { course: 'Mobile Dev', completion: 88 },
    { course: 'UI/UX', completion: 95 },
  ];

  const distributionData = [
    { name: 'Active', value: 1892, color: 'hsl(334, 89%, 80%)' },
    { name: 'Completed', value: 543, color: 'hsl(275, 100%, 72%)' },
    { name: 'Inactive', value: 108, color: 'hsl(240, 5%, 65%)' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="animate-fade-in">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Welcome back! Here's what's happening with your platform today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <StatsCard {...stat} />
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Engagement Chart */}
          <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary animate-pulse" />
              Learning Engagement
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
                <XAxis dataKey="month" stroke="hsl(240, 10%, 10%)" />
                <YAxis stroke="hsl(240, 10%, 10%)" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '2px solid hsl(334, 89%, 80%)' }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="engagement"
                  stroke="hsl(334, 89%, 80%)"
                  strokeWidth={3}
                  dot={{ fill: 'hsl(334, 89%, 80%)', r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Performance Chart */}
          <Card className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-secondary/20 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-secondary to-primary animate-pulse" style={{ animationDelay: '0.5s' }} />
              Course Performance
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
                <XAxis dataKey="course" stroke="hsl(240, 10%, 10%)" />
                <YAxis stroke="hsl(240, 10%, 10%)" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '2px solid hsl(275, 100%, 72%)' }} />
                <Legend />
                <Bar
                  dataKey="completion"
                  fill="url(#colorGradient)"
                  radius={[8, 8, 0, 0]}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(275, 100%, 72%)" />
                    <stop offset="100%" stopColor="hsl(334, 89%, 80%)" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Distribution Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Learner Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* AI Suggestions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">AI-Generated Suggestions</h3>
            <div className="space-y-4">
              <div className="p-4 bg-accent/50 rounded-lg">
                <p className="text-sm font-medium">High Drop-off Alert</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Data Science course showing 15% drop-off. Consider adding more interactive content.
                </p>
              </div>
              <div className="p-4 bg-accent/50 rounded-lg">
                <p className="text-sm font-medium">Trending Topic</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Students are highly engaged with AI modules. Create more AI-related courses.
                </p>
              </div>
              <div className="p-4 bg-accent/50 rounded-lg">
                <p className="text-sm font-medium">Performance Insight</p>
                <p className="text-sm text-muted-foreground mt-1">
                  UI/UX course has 95% completion. This structure can be replicated.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </DashboardLayout>
  );
};

export default Dashboard;
