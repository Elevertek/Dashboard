import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Plus, Route, BookOpen, Award } from 'lucide-react';

interface LearningPath {
  id: number;
  title: string;
  description: string;
  courses: number;
  duration: string;
  students: number;
  level: string;
}

const LearningPaths = () => {
  const { toast } = useToast();
  const [paths, setPaths] = useState<LearningPath[]>([
    {
      id: 1,
      title: 'Full Stack Developer',
      description: 'Master frontend and backend development',
      courses: 8,
      duration: '24 weeks',
      students: 342,
      level: 'Intermediate',
    },
    {
      id: 2,
      title: 'AI/ML Specialist',
      description: 'Learn AI and machine learning fundamentals',
      courses: 6,
      duration: '18 weeks',
      students: 234,
      level: 'Advanced',
    },
    {
      id: 3,
      title: 'Data Analyst',
      description: 'Become proficient in data analysis',
      courses: 5,
      duration: '15 weeks',
      students: 456,
      level: 'Beginner',
    },
  ]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    level: 'Beginner',
  });

  const handleCreatePath = () => {
    if (!formData.title || !formData.description) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields.',
        variant: 'destructive',
      });
      return;
    }

    const newPath: LearningPath = {
      id: Math.max(...paths.map(p => p.id)) + 1,
      title: formData.title,
      description: formData.description,
      level: formData.level,
      courses: 0,
      duration: 'TBD',
      students: 0,
    };

    setPaths([...paths, newPath]);
    setIsCreateModalOpen(false);
    setFormData({ title: '', description: '', level: 'Beginner' });
    toast({
      title: 'Learning Path Created',
      description: `${formData.title} has been created successfully.`,
    });
  };

  const handleViewDetails = (path: LearningPath) => {
    setSelectedPath(path);
    setIsDetailsModalOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Learning Paths
            </h1>
            <p className="text-muted-foreground mt-1">Structured learning journeys</p>
          </div>
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Path
          </Button>
        </div>

        <div className="grid gap-6">
          {paths.map((path) => (
            <Card key={path.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Route className="w-8 h-8 text-white" />
                </div>

                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{path.title}</h3>
                      <Badge>{path.level}</Badge>
                    </div>
                    <p className="text-muted-foreground">{path.description}</p>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      <span>{path.courses} courses</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{path.students} students enrolled</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit Path</Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleViewDetails(path)}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Path Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Learning Path</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Path Title</Label>
              <Input
                id="title"
                placeholder="e.g., Full Stack Developer"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the learning path..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="level">Level</Label>
              <select
                id="level"
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreatePath}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Create Path
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Learning Path Details</DialogTitle>
          </DialogHeader>
          {selectedPath && (
            <div className="space-y-6 py-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold">{selectedPath.title}</h3>
                  <Badge>{selectedPath.level}</Badge>
                </div>
                <p className="text-muted-foreground">{selectedPath.description}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Courses</p>
                  <p className="text-2xl font-bold">{selectedPath.courses}</p>
                </Card>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Duration</p>
                  <p className="text-2xl font-bold">{selectedPath.duration}</p>
                </Card>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Students</p>
                  <p className="text-2xl font-bold">{selectedPath.students}</p>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Path Structure</h4>
                <div className="space-y-2">
                  {['Introduction to Programming', 'Frontend Development', 'Backend Development', 'Database Management', 'DevOps Basics'].map((course, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                          {idx + 1}
                        </div>
                        <span className="font-medium">{course}</span>
                      </div>
                      <Badge variant="outline">8 weeks</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default LearningPaths;
