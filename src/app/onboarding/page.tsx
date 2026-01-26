"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useRouter } from 'next/navigation';

const steps = [
  { id: 1, title: 'Personal Details' },
  { id: 2, title: 'Basic Info' },
  { id: 3, title: 'Professional Life' },
  { id: 4, title: 'Family Background' },
  { id: 5, title: 'About You' },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/home');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="flex items-center justify-center min-h-screen bg-transparent p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="items-center">
          <Progress value={progress} className="mb-4 h-2 w-full" />
          <p className="text-sm text-muted-foreground">Step {currentStep} of {steps.length}</p>
          <CardTitle className="text-2xl font-headline">{steps[currentStep-1].title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" />
                </div>
                <div className="grid gap-2">
                  <Label>Gender</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>I am interested in</Label>
                   <Select>
                    <SelectTrigger><SelectValue placeholder="Select preference" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
             {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid gap-2"><Label>Marital Status</Label><Input placeholder="Never Married" /></div>
                <div className="grid gap-2"><Label>Clan / Goza</Label><Input placeholder="e.g. Borbo" /></div>
                <div className="grid gap-2"><Label>Height (in cm)</Label><Input type="number" placeholder="e.g. 175" /></div>
                <div className="grid gap-2"><Label>Country</Label><Input placeholder="India" /></div>
                <div className="grid gap-2"><Label>State</Label><Input placeholder="Mizoram" /></div>
              </div>
            )}
            {currentStep === 3 && (
                <div className="space-y-4">
                    <div className="grid gap-2"><Label>Highest Qualification</Label><Input placeholder="Graduate" /></div>
                    <div className="grid gap-2"><Label>Employment Status</Label><Input placeholder="Private Sector" /></div>
                    <div className="grid gap-2">
                        <Label>Annual Income</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Select income range" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="1">Below 5,00,000</SelectItem>
                                <SelectItem value="2">5,00,000 - 10,00,000</SelectItem>
                                <SelectItem value="3">10,00,000 - 25,00,000</SelectItem>
                                <SelectItem value="4">Above 25,00,000</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            )}
            {currentStep === 4 && (
                <div className="space-y-4">
                    <div className="grid gap-2"><Label>Family Type</Label><Input placeholder="Nuclear" /></div>
                    <div className="grid gap-2"><Label>Family Values</Label><Input placeholder="Moderate" /></div>
                    <div className="grid gap-2"><Label>Father's Occupation</Label><Input /></div>
                    <div className="grid gap-2"><Label>Mother's Occupation</Label><Input /></div>
                    <div className="grid gap-2"><Label>Number of Siblings</Label><Input type="number" /></div>
                </div>
            )}
            {currentStep === 5 && (
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label>Bio / About Me</Label>
                        <Textarea placeholder="Tell us something about yourself..." />
                    </div>
                     <div className="grid gap-2">
                        <Label>Interests</Label>
                        <Input placeholder="e.g. Reading, Traveling, Music (comma separated)" />
                    </div>
                    <div className="grid gap-2">
                        <Label>Upload Photos</Label>
                        <Input type="file" multiple />
                    </div>
                </div>
            )}
          </div>
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
              Back
            </Button>
            <Button onClick={handleNext}>
              {currentStep === steps.length ? 'Finish & Find Matches' : 'Next'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
