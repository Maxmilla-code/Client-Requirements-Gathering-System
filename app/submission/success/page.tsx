"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import jsPDF from "jspdf";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { getForms, RequirementForm } from "@/lib/storage";

export default function SubmissionSuccess() {
  const [lastForm, setLastForm] = useState<RequirementForm | null>(null);

  useEffect(() => {
    const forms = getForms();
    if (forms.length > 0) {
      setLastForm(forms[forms.length - 1]);
    }
  }, []);

  const handleDownloadPdf = () => {
    if (!lastForm) return;

    const doc = new jsPDF();
    doc.text("Requirement Form Submission", 20, 20);
    doc.text(`Project Name: ${lastForm.projectName}`, 20, 30);
    doc.text(`Description: ${lastForm.description}`, 20, 40);
    doc.text(`Scope & Goals: ${lastForm.scope}`, 20, 50);
    doc.text("Features:", 20, 60);
    lastForm.features.forEach((feature, index) => {
      doc.text(`- ${feature}`, 30, 70 + index * 10);
    });
    doc.text(`Budget: ${lastForm.budget}`, 20, 100);
    doc.text(`Deadline: ${new Date(lastForm.deadline).toLocaleDateString()}`, 20, 110);
    doc.save(`${lastForm.projectName}-requirements.pdf`);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-green-500" />
          <CardTitle className="mt-4">Submission Successful</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p>Your requirement form has been saved successfully.</p>
          <div className="flex justify-center gap-2">
            <Link href="/dashboard">
              <Button variant="outline">Back to Dashboard</Button>
            </Link>
            {lastForm && (
              <Link href={`/submission/${lastForm.id}`}>
                <Button>View Summary</Button>
              </Link>
            )}
          </div>
          {lastForm && (
            <Button variant="secondary" onClick={handleDownloadPdf}>
                Download PDF
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}