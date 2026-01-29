"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar as CalendarIcon, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format, differenceInYears } from 'date-fns';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const steps = [
  { id: 1, title: 'Age Validation' },
  { id: 2, title: 'Personal Details' },
  { id: 3, title: 'Professional Life' },
  { id: 4, title: 'Family Background' },
  { id: 5, title: 'About You & Photos' },
];

const AgeValidationStep = ({ onDateSelect, date, age }: { onDateSelect: (date: Date | undefined) => void, date: Date | undefined, age: number | null }) => {
    const [open, setOpen] = useState(false);
    const isUnderage = age !== null && age < 18;

    const handleSelect = (selectedDate: Date | undefined) => {
        onDateSelect(selectedDate);
        if (selectedDate) {
            setOpen(false);
        }
    }

    return (
        <div className="flex-1 flex flex-col justify-between items-center text-center w-full max-w-sm mx-auto">
            <div className="w-full">
                <div className="flex items-start gap-2 text-sm text-gray-300 bg-black/20 p-3 rounded-lg border border-white/10 mb-8">
                    <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                    <p>Your date of birth will be permanently saved and cannot be updated later. Please double-check before submitting.</p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-4">
                <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant={"default"}
                            className={cn(
                                "w-64 justify-center text-center text-lg h-14 rounded-lg bg-[#EF4444] hover:bg-red-600 shadow-lg",
                                !date && "text-gray-200"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-5 w-5" />
                            {date ? format(date, "dd / MM / yyyy") : <span>Date of Birth</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-card border-border" align="center">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={handleSelect}
                            initialFocus
                            captionLayout="dropdown-buttons"
                            fromYear={new Date().getFullYear() - 80}
                            toYear={new Date().getFullYear()}
                        />
                    </PopoverContent>
                </Popover>

                {age !== null && (
                    <p className="text-lg mt-4">
                        You are <span className={cn("font-bold text-xl", isUnderage ? 'text-red-400' : 'text-blue-400')}>{age}</span> years old
                    </p>
                )}
                 {isUnderage && (
                    <p className="text-red-400 text-sm mt-2">You must be at least 18 years old to continue.</p>
                )}
            </div>
            
            <div/>
        </div>
    );
};


export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  const [date, setDate] = useState<Date | undefined>();
  const [age, setAge] = useState<number | null>(null);


  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDate(selectedDate);
      const calculatedAge = differenceInYears(new Date(), selectedDate);
      setAge(calculatedAge);
    } else {
        setDate(undefined);
        setAge(null);
    }
  };

  const isUnderage = age !== null && age < 18;

  const handleNext = () => {
    if (currentStep === 1 && (!age || isUnderage)) {
        return;
    }
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      router.push('/home');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
        router.back();
    }
  };

  const bgImage = PlaceHolderImages.find(img => img.id === 'user-3');

  return (
    <div className="relative flex flex-col min-h-screen bg-[#1A1A1A] text-white font-sans">
        {bgImage && (
            <Image
                src={bgImage.imageUrl}
                alt="Background"
                layout="fill"
                objectFit="cover"
                className="opacity-10"
                data-ai-hint="couple portrait"
            />
        )}
        <div className="absolute inset-0 bg-black/50" />

      <header className="flex items-center p-4 z-10 bg-[#EF4444] sticky top-0">
        <Button variant="ghost" size="icon" onClick={handleBack} className="hover:bg-white/10 text-white">
          <ArrowLeft />
        </Button>
        <h1 className="text-xl font-bold text-center flex-1 text-white">{steps[currentStep - 1].title}</h1>
        <div className="w-10" />
      </header>
      
      <div className="flex-1 flex flex-col justify-between p-6 z-10">
        <div className="w-full h-full flex flex-col">
            {currentStep === 1 && <AgeValidationStep onDateSelect={handleDateSelect} date={date} age={age} />}
            
            <div className={cn("space-y-4 max-w-2xl mx-auto w-full", currentStep > 1 ? 'block' : 'hidden')}>
                 {currentStep === 2 && (
                    <div className="space-y-4">
                        <div className="grid gap-2"><Label>Gender</Label><Select><SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Select gender" /></SelectTrigger><SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent></Select></div>
                        <div className="grid gap-2"><Label>I am interested in</Label><Select><SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Select preference" /></SelectTrigger><SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent></Select></div>
                        <div className="grid gap-2"><Label>Marital Status</Label><Input className="bg-transparent border-gray-600" placeholder="Never Married" /></div>
                        <div className="grid gap-2"><Label>Clan / Goza</Label><Input className="bg-transparent border-gray-600" placeholder="e.g. Borbo" /></div>
                        <div className="grid gap-2"><Label>Height (in cm)</Label><Input className="bg-transparent border-gray-600" type="number" placeholder="e.g. 175" /></div>
                        <div className="grid gap-2"><Label>Country</Label><Input className="bg-transparent border-gray-600" placeholder="India" /></div>
                        <div className="grid gap-2"><Label>State</Label><Input className="bg-transparent border-gray-600" placeholder="Mizoram" /></div>
                    </div>
                )}
                {currentStep === 3 && (
                    <div className="space-y-4">
                        <div className="grid gap-2"><Label>Highest Qualification</Label><Input className="bg-transparent border-gray-600" placeholder="Graduate" /></div>
                        <div className="grid gap-2"><Label>Employment Status</Label><Input className="bg-transparent border-gray-600" placeholder="Private Sector" /></div>
                        <div className="grid gap-2">
                            <Label>Annual Income</Label>
                            <Select>
                                <SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Select income range" /></SelectTrigger>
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
                        <div className="grid gap-2"><Label>Family Type</Label><Input className="bg-transparent border-gray-600" placeholder="Nuclear" /></div>
                        <div className="grid gap-2"><Label>Family Values</Label><Input className="bg-transparent border-gray-600" placeholder="Moderate" /></div>
                        <div className="grid gap-2"><Label>Father's Occupation</Label><Input className="bg-transparent border-gray-600" /></div>
                        <div className="grid gap-2"><Label>Mother's Occupation</Label><Input className="bg-transparent border-gray-600" /></div>
                        <div className="grid gap-2"><Label>Number of Siblings</Label><Input className="bg-transparent border-gray-600" type="number" /></div>
                    </div>
                )}
                {currentStep === 5 && (
                    <div className="space-y-4">
                        <div className="grid gap-2"><Label>Bio / About Me</Label><Textarea className="bg-transparent border-gray-600" placeholder="Tell us something about yourself..." /></div>
                        <div className="grid gap-2"><Label>Interests</Label><Input className="bg-transparent border-gray-600" placeholder="e.g. Reading, Traveling, Music (comma separated)" /></div>
                        <div className="grid gap-2"><Label>Upload Photos</Label><Input className="bg-transparent border-gray-600 text-gray-400 file:text-gray-400" type="file" multiple /></div>
                    </div>
                )}
            </div>
        </div>

        <div className="w-full max-w-sm flex flex-col items-center mt-8 mx-auto z-10 pb-4">
          <Button
            className="w-full h-12 rounded-full bg-[#EF4444] hover:bg-red-600 text-lg font-semibold shadow-lg disabled:bg-gray-500 disabled:opacity-70"
            onClick={handleNext}
            disabled={currentStep === 1 && (!age || isUnderage)}
          >
            {currentStep === steps.length ? 'Finish' : `Next (${currentStep}/${steps.length})`}
          </Button>
          <div className="flex gap-2 mt-4">
            {steps.map(step => (
                <div key={step.id} className={cn(
                    'h-1.5 rounded-full transition-all',
                    currentStep === step.id ? 'w-4 bg-[#EF4444]' : 'w-2 bg-gray-600'
                )}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
