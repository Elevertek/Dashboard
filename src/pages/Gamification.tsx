import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Award, Zap, Target, Star } from 'lucide-react';

const Gamification = () => {
  const leaderboard = [
    { rank: 1, name: 'David Wilson', xp: 15420, badges: 28, streak: 45 },
    { rank: 2, name: 'Emma Johnson', xp: 14230, badges: 25, streak: 38 },
    { rank: 3, name: 'John Smith', xp: 12890, badges: 22, streak: 32 },
    { rank: 4, name: 'Sarah Davis', xp: 11450, badges: 20, streak: 28 },
    { rank: 5, name: 'Michael Brown', xp: 10230, badges: 18, streak: 25 },
  ];

  const badges = [
    { name: 'Quick Learner', description: 'Complete a course in under 2 weeks', earned: 234 },
    { name: 'Perfect Score', description: 'Score 100% on a quiz', earned: 189 },
    { name: 'Marathon Runner', description: '30-day learning streak', earned: 156 },
    { name: 'Knowledge Master', description: 'Complete 10 courses', earned: 89 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Gamification
          </h1>
          <p className="text-muted-foreground mt-1">Engage learners with rewards and achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total XP</p>
                <p className="text-2xl font-bold">1.2M</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Badges Earned</p>
                <p className="text-2xl font-bold">2,543</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Streaks</p>
                <p className="text-2xl font-bold">892</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Achievements</p>
                <p className="text-2xl font-bold">156</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Leaderboard
            </h3>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div key={user.rank} className="flex items-center gap-4 p-3 bg-accent/50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    user.rank === 1 ? 'bg-yellow-500 text-white' :
                    user.rank === 2 ? 'bg-gray-400 text-white' :
                    user.rank === 3 ? 'bg-orange-500 text-white' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {user.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{user.name}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span>{user.xp.toLocaleString()} XP</span>
                      <span>•</span>
                      <span>{user.badges} badges</span>
                      <span>•</span>
                      <span>{user.streak} day streak</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              Available Badges
            </h3>
            <div className="space-y-3">
              {badges.map((badge, index) => (
                <div key={index} className="p-4 bg-accent/50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Star className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h4 className="font-medium mb-1">{badge.name}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{badge.description}</p>
                      <Badge variant="outline">{badge.earned} students earned</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Gamification;
