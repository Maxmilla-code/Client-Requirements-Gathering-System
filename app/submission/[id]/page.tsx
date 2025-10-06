"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFormById, RequirementForm } from "@/lib/storage";

export default function SubmissionDetail() {
  const params = useParams();
  const router = useRouter();
  const [form, setForm] = useState<RequirementForm | null>(null);

  useEffect(() => {
    if (params.id) {
      const foundForm = getFormById(params.id as string);
      if (foundForm) {
        setForm(foundForm);
      }
    }
  }, [params.id]);

  if (!form) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle>Form Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p>The requirement form you are looking for does not exist.</p>
            <Button onClick={() => router.push("/dashboard")} className="mt-4">
              Back to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{form.projectName}</CardTitle>
          <CardDescription>
            Submitted on {new Date(form.createdAt).toLocaleDateString()}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg">Description</h3>
            <p className="text-muted-foreground">{form.description}</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Scope & Goals</h3>
            <p className="text-muted-foreground">{form.scope}</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Key Features</h3>
            <ul className="list-disc list-inside text-muted-foreground">
              {form.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-lg">Estimated Budget</h3>
              <p className="text-muted-foreground">{form.budget}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Project Deadline</h3>
              <p className="text-muted-foreground">
                {new Date(form.deadline).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => router.push("/dashboard")}
            >
              Back to Dashboard
            </Button>
            <Button onClick={() => router.push(`/edit/${form.id}`)}>
              Edit Submission
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}