import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Upload, FileText, Wand2, BookOpen, CheckCircle, X } from 'lucide-react';

const AIBuilder = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [generatedCourse, setGeneratedCourse] = useState<any>(null);
  const [showPreview, setShowPreview] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please upload a file smaller than 50MB.',
          variant: 'destructive',
        });
        return;
      }
      setUploadedFile(file);
      toast({
        title: 'File uploaded',
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        toast({
          title: 'File too large',
          description: 'Please upload a file smaller than 50MB.',
          variant: 'destructive',
        });
        return;
      }
      setUploadedFile(file);
      toast({
        title: 'File uploaded',
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const handleGenerate = async () => {
    if (!courseTitle || !courseDescription) {
      toast({
        title: 'Missing information',
        description: 'Please provide both title and description.',
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);

    // Mock AI generation
    await new Promise(resolve => setTimeout(resolve, 3000));

    const mockCourse = {
      title: courseTitle,
      description: courseDescription,
      modules: [
        {
          title: 'Introduction',
          lessons: ['Overview', 'Getting Started', 'Prerequisites'],
        },
        {
          title: 'Core Concepts',
          lessons: ['Fundamentals', 'Advanced Topics', 'Best Practices'],
        },
        {
          title: 'Practical Applications',
          lessons: ['Project 1', 'Project 2', 'Final Assessment'],
        },
      ],
      quizzes: 6,
      estimatedDuration: '8 weeks',
    };

    setGeneratedCourse(mockCourse);
    setShowPreview(true);
    setIsGenerating(false);

    toast({
      title: 'Course Generated!',
      description: 'Your AI-generated course is ready to review.',
    });
  };

  const handleSaveCourse = () => {
    toast({
      title: 'Course Saved',
      description: 'Your course has been saved to drafts.',
    });
    setShowPreview(false);
    setCourseTitle('');
    setCourseDescription('');
    setUploadedFile(null);
    setGeneratedCourse(null);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AI Course Builder
          </h1>
          <p className="text-muted-foreground mt-1">
            Upload your content and let AI generate a complete course
          </p>
        </div>

        <div className="grid gap-6">
          <Card className="p-6">
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">Upload Your Materials</h3>
                  <p className="text-sm text-muted-foreground">
                    PDF, Word docs, or text files
                  </p>
                </div>
              </div>

              <div
                className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer relative"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {uploadedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="w-8 h-8 text-primary" />
                    <div>
                      <p className="font-medium">{uploadedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedFile(null);
                      }}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-sm font-medium mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PDF, DOCX, TXT (max 50MB)
                    </p>
                  </>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Course Title</Label>
                  <Input
                    id="title"
                    placeholder="Enter course title..."
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Course Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what this course should cover..."
                    rows={4}
                    value={courseDescription}
                    onChange={(e) => setCourseDescription(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Will Generate</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete course structure automatically
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-accent/50 rounded-lg">
                  <FileText className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-medium mb-1">Course Modules</h4>
                  <p className="text-sm text-muted-foreground">
                    Organized learning sections
                  </p>
                </div>

                <div className="p-4 bg-accent/50 rounded-lg">
                  <BookOpen className="w-8 h-8 text-secondary mb-2" />
                  <h4 className="font-medium mb-1">Lesson Content</h4>
                  <p className="text-sm text-muted-foreground">
                    Detailed lesson materials
                  </p>
                </div>

                <div className="p-4 bg-accent/50 rounded-lg">
                  <Sparkles className="w-8 h-8 text-primary mb-2" />
                  <h4 className="font-medium mb-1">Quizzes</h4>
                  <p className="text-sm text-muted-foreground">
                    Auto-generated assessments
                  </p>
                </div>

                <div className="p-4 bg-accent/50 rounded-lg">
                  <FileText className="w-8 h-8 text-secondary mb-2" />
                  <h4 className="font-medium mb-1">Summaries</h4>
                  <p className="text-sm text-muted-foreground">
                    Key takeaways for each lesson
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !courseTitle || !courseDescription}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                Generating Course...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 mr-2" />
                Generate Course with AI
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Course Preview Modal */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Generated Course Preview</DialogTitle>
          </DialogHeader>
          {generatedCourse && (
            <div className="space-y-6 py-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{generatedCourse.title}</h3>
                <p className="text-muted-foreground">{generatedCourse.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Modules</p>
                  <p className="text-2xl font-bold">{generatedCourse.modules.length}</p>
                </Card>
                <Card className="p-4">
                  <p className="text-sm text-muted-foreground mb-1">Quizzes</p>
                  <p className="text-2xl font-bold">{generatedCourse.quizzes}</p>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Course Structure</h4>
                <div className="space-y-3">
                  {generatedCourse.modules.map((module: any, idx: number) => (
                    <Card key={idx} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <h5 className="font-semibold mb-2">{module.title}</h5>
                          <div className="space-y-1">
                            {module.lessons.map((lesson: string, lessonIdx: number) => (
                              <div key={lessonIdx} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                {lesson}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              Regenerate
            </Button>
            <Button onClick={handleSaveCourse} className="bg-gradient-to-r from-primary to-secondary">
              Save Course
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default AIBuilder;
