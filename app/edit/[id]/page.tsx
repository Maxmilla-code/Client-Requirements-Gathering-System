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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { DatePicker } from "@/components/ui/date-picker";
import { getFormById, updateForm, RequirementForm } from "@/lib/storage";

export default function EditRequirementForm() {
  const router = useRouter();
  const params = useParams();
  const [form, setForm] = useState<RequirementForm | null>(null);

  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [scope, setScope] = useState("");
  const [features, setFeatures] = useState([""]);
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState<Date | undefined>();

  useEffect(() => {
    if (params.id) {
      const foundForm = getFormById(params.id as string);
      if (foundForm) {
        setForm(foundForm);
        setProjectName(foundForm.projectName);
        setDescription(foundForm.description);
        setScope(foundForm.scope);
        setFeatures(foundForm.features.length > 0 ? foundForm.features : [""]);
        setBudget(foundForm.budget);
        setDeadline(new Date(foundForm.deadline));
      }
    }
  }, [params.id]);

  const handleAddFeature = () => {
    setFeatures([...features, ""]);
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const handleSubmit = () => {
    if (!form || !projectName || !description || !scope || !budget || !deadline) {
      alert("Please fill out all fields.");
      return;
    }

    updateForm({
      ...form,
      projectName,
      description,
      scope,
      features: features.filter((f) => f.trim() !== ""),
      budget,
      deadline: deadline.toISOString(),
    });

    router.push("/dashboard");
  };

  if (!form) {
    return <div>Loading...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Requirement Form</CardTitle>
        <CardDescription>
          Update the form below to edit your project requirements.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="project-name">Project Name</Label>
          <Input
            id="project-name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="scope">Scope & Goals</Label>
          <Textarea
            id="scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label>Key Features</Label>
          {features.map((feature, index) => (
            <Input
              key={index}
              value={feature}
              onChange={(e) => handleFeatureChange(index, e.target.value)}
              className="mb-2"
              placeholder={`Feature ${index + 1}`}
            />
          ))}
          <Button variant="outline" size="sm" onClick={handleAddFeature}>
            Add Feature
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="budget">Estimated Budget</Label>
            <Select onValueChange={setBudget} value={budget}>
              <SelectTrigger id="budget">
                <SelectValue placeholder="Select a budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="< $5,000">&lt; $5,000</SelectItem>
                <SelectItem value="$5,000 - $10,000">$5,000 - $10,000</SelectItem>
                <SelectItem value="$10,000 - $25,000">$10,000 - $25,000</SelectItem>
                <SelectItem value="$25,000 - $50,000">$25,000 - $50,000</SelectItem>
                <SelectItem value="> $50,000">&gt; $50,000</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="deadline">Project Deadline</Label>
            <DatePicker date={deadline} setDate={setDeadline} />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => router.push("/dashboard")}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Update</Button>
        </div>
      </CardContent>
    </Card>
  );
}