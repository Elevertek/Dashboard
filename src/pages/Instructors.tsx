import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { BookOpen, Users, Star, Award, Plus, Search } from 'lucide-react';

interface Instructor {
  id: number;
  name: string;
  specialty: string;
  courses: number;
  students: number;
  rating: number;
  totalRatings: number;
}

const Instructors = () => {
  const { toast } = useToast();
  const [instructors, setInstructors] = useState<Instructor[]>([
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Artificial Intelligence',
      courses: 8,
      students: 1234,
      rating: 4.8,
      totalRatings: 456,
    },
    {
      id: 2,
      name: 'Mike Chen',
      specialty: 'Web Development',
      courses: 12,
      students: 2156,
      rating: 4.9,
      totalRatings: 789,
    },
    {
      id: 3,
      name: 'Dr. Emily White',
      specialty: 'Data Science',
      courses: 6,
      students: 892,
      rating: 4.7,
      totalRatings: 234,
    },
    {
      id: 4,
      name: 'Alex Kumar',
      specialty: 'Mobile Development',
      courses: 10,
      students: 1567,
      rating: 4.9,
      totalRatings: 567,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
  });

  const filteredInstructors = instructors.filter(instructor =>
    instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    instructor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddInstructor = () => {
    if (!formData.name || !formData.specialty) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields.',
        variant: 'destructive',
      });
      return;
    }

    const newInstructor: Instructor = {
      id: Math.max(...instructors.map(i => i.id)) + 1,
      name: formData.name,
      specialty: formData.specialty,
      courses: 0,
      students: 0,
      rating: 0,
      totalRatings: 0,
    };

    setInstructors([...instructors, newInstructor]);
    setIsAddModalOpen(false);
    setFormData({ name: '', specialty: '' });
    toast({
      title: 'Instructor Added',
      description: `${formData.name} has been added successfully.`,
    });
  };

  const handleViewProfile = (instructor: Instructor) => {
    setSelectedInstructor(instructor);
    setIsProfileModalOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Instructors
            </h1>
            <p className="text-muted-foreground mt-1">Manage instructor profiles and performance</p>
          </div>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="w-full sm:w-auto"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Instructor
          </Button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search instructors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredInstructors.map((instructor) => (
            <Card key={instructor.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center text-center space-y-4">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white text-2xl">
                    {instructor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                <div>
                  <h3 className="font-semibold text-lg">{instructor.name}</h3>
                  <p className="text-sm text-muted-foreground">{instructor.specialty}</p>
                </div>

                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-medium">{instructor.rating}</span>
                  <span className="text-xs text-muted-foreground">({instructor.totalRatings})</span>
                </div>

                <div className="w-full space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <BookOpen className="w-4 h-4" />
                      <span>Courses</span>
                    </div>
                    <span className="font-medium">{instructor.courses}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>Students</span>
                    </div>
                    <span className="font-medium">{instructor.students.toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleViewProfile(instructor)}
                >
                  View Profile
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredInstructors.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No instructors found</h3>
            <p className="text-muted-foreground">Try adjusting your search or add a new instructor.</p>
          </div>
        )}
      </div>

      {/* Add Instructor Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Instructor</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter instructor name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty</Label>
              <Input
                id="specialty"
                placeholder="e.g., Web Development"
                value={formData.specialty}
                onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAddInstructor}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Add Instructor
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Instructor Profile Modal */}
      <Dialog open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Instructor Profile</DialogTitle>
          </DialogHeader>
          {selectedInstructor && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-gradient-to-r from-primary to-secondary text-white text-2xl">
                    {selectedInstructor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-2xl font-bold">{selectedInstructor.name}</h3>
                  <p className="text-muted-foreground">{selectedInstructor.specialty}</p>
                  <div className="flex items-center gap-1 text-yellow-500 mt-2">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">{selectedInstructor.rating}</span>
                    <span className="text-xs text-muted-foreground">({selectedInstructor.totalRatings} ratings)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <p className="text-sm text-muted-foreground">Total Courses</p>
                  </div>
                  <p className="text-2xl font-bold">{selectedInstructor.courses}</p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-primary" />
                    <p className="text-sm text-muted-foreground">Total Students</p>
                  </div>
                  <p className="text-2xl font-bold">{selectedInstructor.students.toLocaleString()}</p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-primary" />
                    <p className="text-sm text-muted-foreground">Avg Rating</p>
                  </div>
                  <p className="text-2xl font-bold">{selectedInstructor.rating}</p>
                </Card>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Teaching Courses</h4>
                <div className="space-y-2">
                  {['Introduction to AI', 'Advanced Machine Learning', 'Deep Learning Fundamentals'].map((course, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                      <span className="font-medium">{course}</span>
                      <span className="text-sm text-muted-foreground">{Math.floor(Math.random() * 200 + 50)} students</span>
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

export default Instructors;
