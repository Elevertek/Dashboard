import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Award, Download, Eye } from 'lucide-react';

interface Certificate {
  id: number;
  course: string;
  student: string;
  issueDate: string;
  certificateId: string;
}

const Certificates = () => {
  const { toast } = useToast();
  const [certificates] = useState<Certificate[]>([
    {
      id: 1,
      course: 'Introduction to AI',
      student: 'John Smith',
      issueDate: 'June 15, 2024',
      certificateId: 'CERT-AI-2024-001',
    },
    {
      id: 2,
      course: 'Web Development Bootcamp',
      student: 'Emma Johnson',
      issueDate: 'June 10, 2024',
      certificateId: 'CERT-WD-2024-045',
    },
    {
      id: 3,
      course: 'Data Science Fundamentals',
      student: 'Michael Brown',
      issueDate: 'June 5, 2024',
      certificateId: 'CERT-DS-2024-023',
    },
  ]);

  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const handlePreview = (cert: Certificate) => {
    setSelectedCertificate(cert);
    setIsPreviewModalOpen(true);
  };

  const handleDownload = (cert: Certificate) => {
    toast({
      title: 'Download Started',
      description: `Certificate for ${cert.student} is being downloaded.`,
    });
  };

  const handleConfigureTemplate = () => {
    toast({
      title: 'Template Configuration',
      description: 'Certificate template configuration opened.',
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Certificates
            </h1>
            <p className="text-muted-foreground mt-1">Manage course completion certificates</p>
          </div>
          <Button
            onClick={handleConfigureTemplate}
            className="w-full sm:w-auto"
          >
            Configure Template
          </Button>
        </div>

        <div className="grid gap-6">
          {certificates.map((cert) => (
            <Card key={cert.id} className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>

                <div className="flex-1 space-y-3 min-w-0">
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold truncate">{cert.course}</h3>
                    <p className="text-sm text-muted-foreground truncate">Awarded to: {cert.student}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Issue Date</p>
                      <p className="font-medium">{cert.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Certificate ID</p>
                      <p className="font-medium truncate">{cert.certificateId}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreview(cert)}
                    className="w-full sm:w-auto"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleDownload(cert)}
                    className="w-full sm:w-auto"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      <Dialog open={isPreviewModalOpen} onOpenChange={setIsPreviewModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Certificate Preview</DialogTitle>
          </DialogHeader>
          {selectedCertificate && (
            <div className="py-4">
              <div className="border-4 border-gradient-to-r from-primary to-secondary rounded-lg p-12 bg-gradient-to-br from-background to-accent/20">
                <div className="text-center space-y-6">
                  <div className="flex justify-center">
                    <Award className="w-20 h-20 text-primary" />
                  </div>
                  <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Certificate of Completion
                  </h2>
                  <div className="space-y-2">
                    <p className="text-lg text-muted-foreground">This is to certify that</p>
                    <p className="text-3xl font-bold">{selectedCertificate.student}</p>
                    <p className="text-lg text-muted-foreground">has successfully completed</p>
                    <p className="text-2xl font-semibold">{selectedCertificate.course}</p>
                  </div>
                  <div className="pt-8 space-y-2">
                    <p className="text-sm text-muted-foreground">Issued on {selectedCertificate.issueDate}</p>
                    <p className="text-xs text-muted-foreground">Certificate ID: {selectedCertificate.certificateId}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Certificates;
