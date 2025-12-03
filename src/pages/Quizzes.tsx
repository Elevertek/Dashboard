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
import { Plus, FileText, CheckCircle, Clock, Sparkles, BarChart3 } from 'lucide-react';

interface Quiz {
  id: number;
  title: string;
  course: string;
  questions: number;
  duration: number;
  attempts: number;
  avgScore: number;
  status: 'Active' | 'Draft';
}

const Quizzes = () => {
  const { toast } = useToast();
  const [quizzes, setQuizzes] = useState<Quiz[]>([
    {
      id: 1,
      title: 'AI Fundamentals Quiz',
      course: 'Introduction to AI',
      questions: 20,
      duration: 30,
      attempts: 234,
      avgScore: 87,
      status: 'Active',
    },
    {
      id: 2,
      title: 'JavaScript Basics Test',
      course: 'Web Development Bootcamp',
      questions: 15,
      duration: 25,
      attempts: 456,
      avgScore: 92,
      status: 'Active',
    },
    {
      id: 3,
      title: 'Data Analysis Assignment',
      course: 'Data Science Fundamentals',
      questions: 10,
      duration: 45,
      attempts: 189,
      avgScore: 78,
      status: 'Draft',
    },
  ]);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAIGenerateModalOpen, setIsAIGenerateModalOpen] = useState(false);
  const [isResultsModalOpen, setIsResultsModalOpen] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    course: '',
    questions: '',
    duration: '',
  });

  const handleCreateQuiz = () => {
    if (!formData.title || !formData.course || !formData.questions || !formData.duration) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields.',
        variant: 'destructive',
      });
      return;
    }

    const newQuiz: Quiz = {
      id: Math.max(...quizzes.map(q => q.id)) + 1,
      title: formData.title,
      course: formData.course,
      questions: parseInt(formData.questions),
      duration: parseInt(formData.duration),
      attempts: 0,
      avgScore: 0,
      status: 'Draft',
    };

    setQuizzes([...quizzes, newQuiz]);
    setIsCreateModalOpen(false);
    setFormData({ title: '', course: '', questions: '', duration: '' });
    toast({
      title: 'Quiz Created',
      description: `${formData.title} has been created successfully.`,
    });
  };

  const handleAIGenerate = async () => {
    toast({
      title: 'Generating Quiz',
      description: 'AI is creating your quiz...',
    });

    // Mock AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));

    const aiQuiz: Quiz = {
      id: Math.max(...quizzes.map(q => q.id)) + 1,
      title: 'AI-Generated Quiz',
      course: 'Introduction to AI',
      questions: 15,
      duration: 20,
      attempts: 0,
      avgScore: 0,
      status: 'Draft',
    };

    setQuizzes([...quizzes, aiQuiz]);
    setIsAIGenerateModalOpen(false);
    toast({
      title: 'Quiz Generated',
      description: 'Your AI-generated quiz is ready!',
    });
  };

  const handleViewResults = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setIsResultsModalOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Quizzes & Assignments
            </h1>
            <p className="text-muted-foreground mt-1">Create and manage assessments</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsAIGenerateModalOpen(true)}
              className="w-full sm:w-auto"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              AI Generate Quiz
            </Button>
            <Button
              onClick={() => setIsCreateModalOpen(true)}
              className="w-full sm:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Quiz
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          {quizzes.map((quiz) => (
            <Card key={quiz.id} className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex gap-4 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1 space-y-3 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-base sm:text-lg truncate">{quiz.title}</h3>
                        <Badge className={quiz.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}>
                          {quiz.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{quiz.course}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Questions</p>
                        <p className="font-medium text-sm">{quiz.questions}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <p className="font-medium text-sm">{quiz.duration} min</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Attempts</p>
                        <p className="font-medium text-sm">{quiz.attempts}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Avg Score</p>
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <p className="font-medium">{quiz.avgScore}%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="sm" className="w-full sm:w-auto">Edit</Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewResults(quiz)}
                    className="w-full sm:w-auto"
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Results
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Create Quiz Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Quiz</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Quiz Title</Label>
              <Input
                id="title"
                placeholder="Enter quiz title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">Course</Label>
              <Input
                id="course"
                placeholder="Enter course name"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="questions">Number of Questions</Label>
                <Input
                  id="questions"
                  type="number"
                  placeholder="e.g., 10"
                  value={formData.questions}
                  onChange={(e) => setFormData({ ...formData, questions: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="e.g., 30"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreateQuiz}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Create Quiz
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AI Generate Modal */}
      <Dialog open={isAIGenerateModalOpen} onOpenChange={setIsAIGenerateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AI Generate Quiz</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Machine Learning Basics"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe what the quiz should cover..."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAIGenerateModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAIGenerate}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate with AI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Results Modal */}
      <Dialog open={isResultsModalOpen} onOpenChange={setIsResultsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Quiz Results</DialogTitle>
          </DialogHeader>
          {selectedQuiz && (
            <div className="space-y-6 py-4">
              <div>
                <h3 className="text-xl font-bold mb-2">{selectedQuiz.title}</h3>
                <p className="text-muted-foreground">{selectedQuiz.course}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Attempts</p>
                  <p className="text-2xl font-bold">{selectedQuiz.attempts}</p>
                </Card>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Average Score</p>
                  <p className="text-2xl font-bold">{selectedQuiz.avgScore}%</p>
                </Card>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Pass Rate</p>
                  <p className="text-2xl font-bold">78%</p>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Top Performers</h4>
                <div className="space-y-2">
                  {['John Smith - 98%', 'Emma Johnson - 96%', 'David Wilson - 95%'].map((student, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                      <span className="font-medium">{student}</span>
                      <Badge variant="outline">Excellent</Badge>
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

export default Quizzes;
