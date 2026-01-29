
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, AlertTriangle, Plus, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { format, differenceInYears } from 'date-fns';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const steps = [
  { id: 1, title: 'Age Validation' },
  { id: 2, title: 'Profile Creation' },
  { id: 3, title: 'Personal Details' },
  { id: 4, title: 'Professional Details' },
  { id: 5, title: 'Family & Bio' },
];

const AgeValidationStep = ({ onDateSelect, date, age }: { onDateSelect: (date: Date | undefined) => void, date: Date | undefined, age: number | null }) => {
    const [day, setDay] = useState<string | undefined>(date ? String(date.getDate()) : undefined);
    const [month, setMonth] = useState<string | undefined>(date ? String(date.getMonth()) : undefined);
    const [year, setYear] = useState<string | undefined>(date ? String(date.getFullYear()) : undefined);

    const isUnderage = age !== null && age < 18;

    useEffect(() => {
        if (day && month && year) {
            const newDate = new Date(parseInt(year), parseInt(month), parseInt(day));
            if (newDate.getFullYear() === parseInt(year) && newDate.getMonth() === parseInt(month) && newDate.getDate() === parseInt(day)) {
                if (date?.getTime() !== newDate.getTime()) {
                    onDateSelect(newDate);
                }
            } else {
                if (date !== undefined) onDateSelect(undefined);
            }
        } else if (date !== undefined) {
            onDateSelect(undefined);
        }
    }, [day, month, year, onDateSelect, date]);

    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 80;
    const years = Array.from({ length: currentYear - startYear + 1 }, (_, i) => startYear + i).reverse();

    const months = Array.from({ length: 12 }, (_, i) => ({
        value: String(i),
        label: new Date(0, i).toLocaleString('default', { month: 'long' }),
    }));

    const daysInMonth = (year && month) ? new Date(parseInt(year), parseInt(month) + 1, 0).getDate() : 31;
    const days = Array.from({ length: daysInMonth }, (_, i) => String(i + 1));

    useEffect(() => {
        if (day && month && year) {
            const maxDays = new Date(parseInt(year), parseInt(month) + 1, 0).getDate();
            if (parseInt(day) > maxDays) {
                setDay(undefined);
            }
        }
    }, [month, year, day]);

    return (
        <div className="flex-1 flex flex-col justify-between items-center text-center w-full max-w-sm mx-auto">
            <div className="w-full">
                <div className="flex items-start gap-2 text-sm text-gray-300 bg-black/20 p-3 rounded-lg border border-white/10 mb-8">
                    <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                    <p>Your date of birth will be permanently saved and cannot be updated later. Please double-check before submitting.</p>
                </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-full">
                <p className="text-lg mb-2">Select Your Date of Birth</p>
                <div className="flex gap-2 w-full">
                    <Select value={day} onValueChange={setDay}>
                        <SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Day" /></SelectTrigger>
                        <SelectContent>
                            {days.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={month} onValueChange={setMonth}>
                        <SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Month" /></SelectTrigger>
                        <SelectContent>
                            {months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={year} onValueChange={setYear}>
                        <SelectTrigger className="bg-transparent border-gray-600"><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                {age !== null && (
                    <p className="text-lg mt-4">
                        You are <span className={cn("font-bold text-xl", isUnderage ? 'text-red-400' : 'text-blue-400')}>{age}</span> years old
                    </p>
                )}
                {isUnderage && (
                    <p className="text-red-400 text-sm mt-2">You must be at least 18 years old to continue.</p>
                )}
            </div>
            <div />
        </div>
    );
};

const MaleSymbol = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="10" cy="14" r="5" />
        <line x1="14" y1="10" x2="19" y2="5" />
        <polyline points="15 5 19 5 19 9" />
    </svg>
);
const FemaleSymbol = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="10" r="5" />
        <line x1="12" y1="15" x2="12" y2="21" />
        <line x1="9" y1="18" x2="15" y2="18" />
    </svg>
);

const ProfileCreationStep = () => {
    return (
         <div className="w-full max-w-sm mx-auto flex flex-col items-center flex-1">
            <div className="text-center w-full">
                <p className="text-red-500 text-xs mb-6 px-4">
                    *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
                </p>
                
                <div className="mb-8">
                    <input type="file" id="profile-pic" className="hidden" accept="image/*" />
                    <label htmlFor="profile-pic" className="w-32 h-32 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mx-auto cursor-pointer bg-black/20 hover:bg-black/30 hover:border-gray-500 transition-colors">
                        <Plus className="w-10 h-10 text-gray-400" />
                    </label>
                </div>
            </div>

            <div className="w-full space-y-4">
                <div className="grid gap-2">
                    <Input id="full-name" placeholder="Full Name" required className="bg-transparent border-gray-500 h-14 rounded-lg placeholder:text-gray-400 text-center" />
                </div>

                <div className="grid gap-2 text-center p-3 rounded-lg border border-gray-500 bg-transparent">
                    <Label className="text-gray-400 text-sm">Gender</Label>
                    <RadioGroup defaultValue="female" className="grid grid-cols-2 gap-2 mt-2">
                        <div>
                            <RadioGroupItem value="male" id="g-male" className="peer sr-only" />
                            <Label htmlFor="g-male" className="flex items-center justify-center gap-2 text-base bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <MaleSymbol className="w-5 h-5" />
                                Male
                            </Label>
                        </div>
                        <div>
                           <RadioGroupItem value="female" id="g-female" className="peer sr-only" />
                           <Label htmlFor="g-female" className="flex items-center justify-center gap-2 text-base bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <FemaleSymbol className="w-5 h-5" />
                                Female
                            </Label>
                        </div>
                    </RadioGroup>
                </div>

                 <div className="grid gap-2 text-center p-3 rounded-lg border border-gray-500 bg-transparent">
                    <Label className="text-gray-400 text-sm">Interested in</Label>
                    <RadioGroup defaultValue="male" className="grid grid-cols-2 gap-2 mt-2">
                         <div>
                            <RadioGroupItem value="male" id="i-male" className="peer sr-only" />
                            <Label htmlFor="i-male" className="flex items-center justify-center gap-2 text-base bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <User className="w-5 h-5" />
                                Male
                            </Label>
                        </div>
                        <div>
                           <RadioGroupItem value="female" id="i-female" className="peer sr-only" />
                           <Label htmlFor="i-female" className="flex items-center justify-center gap-2 text-base bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <User className="w-5 h-5" />
                                Female
                            </Label>
                        </div>
                    </RadioGroup>
                </div>
            </div>
            <div className="flex-1" />
        </div>
    )
}

const PersonalDetailsStep = () => (
    <div className="w-full max-w-sm mx-auto flex flex-col flex-1">
        <div className="text-center w-full">
             <p className="text-red-500 text-xs mb-8 px-4">
                *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
            </p>
        </div>
        <div className="space-y-5 w-full">
            <div className="flex items-center justify-between gap-4">
                <Label>Marital Status</Label>
                <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Never Married" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="never-married">Never Married</SelectItem>
                        <SelectItem value="divorced">Divorced</SelectItem>
                        <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between gap-4">
                <Label>Community</Label>
                <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Chakma" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="chakma">Chakma</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between gap-4">
                <Label>Clan (Goza)</Label>
                <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Select your clan" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="anghu">Anghu</SelectItem>
                        <SelectItem value="baburo">Baburo</SelectItem>
                        <SelectItem value="boga">Boga</SelectItem>
                        <SelectItem value="bongsha">Bongsha</SelectItem>
                        <SelectItem value="borbo">Borbo</SelectItem>
                        <SelectItem value="borcheg">Borcheg</SelectItem>
                        <SelectItem value="bungo">Bungo</SelectItem>
                        <SelectItem value="chekkaba">Chekkaba</SelectItem>
                        <SelectItem value="dhachchye">Dhachchye</SelectItem>
                        <SelectItem value="dhammei">Dhammei</SelectItem>
                        <SelectItem value="fema">Fema</SelectItem>
                        <SelectItem value="hambey">Hambey</SelectItem>
                        <SelectItem value="hedoga">Hedoga</SelectItem>
                        <SelectItem value="hengye">Hengye</SelectItem>
                        <SelectItem value="hoia">Hoia</SelectItem>
                        <SelectItem value="hudugo">Hudugo</SelectItem>
                        <SelectItem value="hurohuttey">Hurohuttey</SelectItem>
                        <SelectItem value="lakshar">Lakshar</SelectItem>
                        <SelectItem value="larma">Larma</SelectItem>
                        <SelectItem value="lebha">Lebha</SelectItem>
                        <SelectItem value="mhuleema">Mhuleema</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="pedangsiri">Pedangsiri</SelectItem>
                        <SelectItem value="pedugo">Pedugo</SelectItem>
                        <SelectItem value="phaksa">Phaksa</SelectItem>
                        <SelectItem value="pheedungsa">Pheedungsa</SelectItem>
                        <SelectItem value="pittingye">Pittingye</SelectItem>
                        <SelectItem value="pua">Pua</SelectItem>
                        <SelectItem value="pungo">Pungo</SelectItem>
                        <SelectItem value="rangya">Rangya</SelectItem>
                        <SelectItem value="sadong">Sadong</SelectItem>
                        <SelectItem value="sagei">Sagei</SelectItem>
                        <SelectItem value="teyeh">Teyeh</SelectItem>
                        <SelectItem value="tonnye">Tonnye</SelectItem>
                        <SelectItem value="uchchari">Uchchari</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex items-center justify-between gap-4">
                <Label>Religion</Label>
                <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Buddhist" /></SelectTrigger>
                    <SelectContent>
                         <SelectItem value="buddhist">Buddhist</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between gap-4">
                <Label>Height</Label>
                <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="165.1 cm/5 ft 5 in" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="150">150cm / 4'11"</SelectItem>
                        <SelectItem value="155">155cm / 5'1"</SelectItem>
                        <SelectItem value="160">160cm / 5'3"</SelectItem>
                        <SelectItem value="165">165cm / 5'5"</SelectItem>
                        <SelectItem value="170">170cm / 5'7"</SelectItem>
                        <SelectItem value="175">175cm / 5'9"</SelectItem>
                        <SelectItem value="180">180cm / 5'11"</SelectItem>
                        <SelectItem value="185">185cm / 6'1"</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between gap-4">
                <Label>Country</Label>
                 <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="India" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="india">India</SelectItem>
                        <SelectItem value="bangladesh">Bangladesh</SelectItem>
                         <SelectItem value="usa">USA</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between gap-4">
                <Label>Location</Label>
                 <Select>
                    <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="New Delhi" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="delhi">New Delhi</SelectItem>
                         <SelectItem value="mizoram">Mizoram</SelectItem>
                          <SelectItem value="tripura">Tripura</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
        <div className="flex-1" />
    </div>
);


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
            {currentStep === 2 && <ProfileCreationStep />}
            {currentStep === 3 && <PersonalDetailsStep />}
            
            <div className={cn("space-y-4 max-w-sm mx-auto w-full", currentStep > 3 ? 'block' : 'hidden')}>
                 {currentStep === 4 && (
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
                {currentStep === 5 && (
                    <div className="space-y-4">
                        <div className="grid gap-2"><Label>Family Type</Label><Input className="bg-transparent border-gray-600" placeholder="Nuclear" /></div>
                        <div className="grid gap-2"><Label>Family Values</Label><Input className="bg-transparent border-gray-600" placeholder="Moderate" /></div>
                        <div className="grid gap-2"><Label>Father's Occupation</Label><Input className="bg-transparent border-gray-600" /></div>
                        <div className="grid gap-2"><Label>Mother's Occupation</Label><Input className="bg-transparent border-gray-600" /></div>
                        <div className="grid gap-2"><Label>Number of Siblings</Label><Input className="bg-transparent border-gray-600" type="number" /></div>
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
                    step.id <= currentStep ? 'w-4 bg-[#EF4444]' : 'w-2 bg-gray-600',
                    currentStep === step.id ? 'w-4' : 'w-2'
                )}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

    