import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, BookOpen, Award, Download, Calendar } from 'lucide-react';

const Analytics = () => {
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState('6months');

  const engagementData = [
    { date: 'Jan', active: 1200, completed: 450, dropped: 50 },
    { date: 'Feb', active: 1450, completed: 520, dropped: 45 },
    { date: 'Mar', active: 1650, completed: 580, dropped: 40 },
    { date: 'Apr', active: 1890, completed: 650, dropped: 35 },
    { date: 'May', active: 2100, completed: 720, dropped: 30 },
    { date: 'Jun', active: 2350, completed: 800, dropped: 28 },
  ];

  const performanceData = [
    { course: 'AI Basics', enrollment: 234, completion: 92, avgScore: 87 },
    { course: 'Web Dev', enrollment: 456, completion: 85, avgScore: 90 },
    { course: 'Data Sci', enrollment: 189, completion: 78, avgScore: 85 },
    { course: 'Mobile', enrollment: 312, completion: 88, avgScore: 89 },
    { course: 'UI/UX', enrollment: 267, completion: 95, avgScore: 92 },
  ];

  const handleExportData = () => {
    const csvContent = [
      ['Date', 'Active', 'Completed', 'Dropped'],
      ...engagementData.map(d => [d.date, d.active, d.completed, d.dropped])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analytics-data.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    toast({
      title: 'Export Successful',
      description: 'Analytics data has been exported to CSV.',
    });
  };

  const handleDateRangeChange = (value: string) => {
    setDateRange(value);
    toast({
      title: 'Date Range Updated',
      description: `Showing data for ${value === '6months' ? 'last 6 months' : value === '1year' ? 'last year' : 'last 30 days'}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Analytics
            </h1>
            <p className="text-muted-foreground mt-1">Track performance and engagement metrics</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Select value={dateRange} onValueChange={handleDateRangeChange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
                <SelectItem value="1year">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleExportData} variant="outline" className="w-full sm:w-auto">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Engagement Rate</p>
                <p className="text-2xl font-bold">87%</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Learners</p>
                <p className="text-2xl font-bold">2,350</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Completion</p>
                <p className="text-2xl font-bold">84%</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Score</p>
                <p className="text-2xl font-bold">88%</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Learner Activity Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
                <XAxis dataKey="date" stroke="hsl(240, 10%, 10%)" />
                <YAxis stroke="hsl(240, 10%, 10%)" />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="active" stroke="hsl(334, 89%, 80%)" fill="hsl(334, 89%, 80%)" fillOpacity={0.6} />
                <Area type="monotone" dataKey="completed" stroke="hsl(275, 100%, 72%)" fill="hsl(275, 100%, 72%)" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Course Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
                <XAxis dataKey="course" stroke="hsl(240, 10%, 10%)" />
                <YAxis stroke="hsl(240, 10%, 10%)" />
                <Tooltip />
                <Legend />
                <Bar dataKey="enrollment" fill="hsl(334, 89%, 80%)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="completion" fill="hsl(275, 100%, 72%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Completion vs Drop-off Rate</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 6%, 90%)" />
                <XAxis dataKey="date" stroke="hsl(240, 10%, 10%)" />
                <YAxis stroke="hsl(240, 10%, 10%)" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="hsl(334, 89%, 80%)" strokeWidth={3} dot={{ fill: 'hsl(334, 89%, 80%)' }} />
                <Line type="monotone" dataKey="dropped" stroke="hsl(0, 84%, 60%)" strokeWidth={3} dot={{ fill: 'hsl(0, 84%, 60%)' }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
