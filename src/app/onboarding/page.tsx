"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, AlertTriangle, Plus, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { format, differenceInYears } from 'date-fns';
import { cn, optimizeImage } from '@/lib/utils';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';

const steps = [
  { id: 1, title: 'Age Validation' },
  { id: 2, title: 'Profile Creation' },
  { id: 3, title: 'Personal Details' },
  { id: 4, title: 'Professional Details' },
  { id: 5, title: 'Family Details' },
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
                <p className="text-base mb-2">Select Your Date of Birth</p>
                <div className="flex gap-2 w-full">
                    <Select value={day} onValueChange={setDay}>
                        <SelectTrigger className="bg-transparent border-gray-600 text-base"><SelectValue placeholder="Day" /></SelectTrigger>
                        <SelectContent>
                            {days.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={month} onValueChange={setMonth}>
                        <SelectTrigger className="bg-transparent border-gray-600 text-base"><SelectValue placeholder="Month" /></SelectTrigger>
                        <SelectContent>
                            {months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <Select value={year} onValueChange={setYear}>
                        <SelectTrigger className="bg-transparent border-gray-600 text-base"><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>

                {age !== null && (
                    <p className="text-base mt-4">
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

const ProfileCreationStep = ({ photo, setPhoto }: { photo: string | null; setPhoto: (photo: string | null) => void; }) => {
    const { toast } = useToast();

    const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) { // 10MB sanity check
                toast({
                    variant: "destructive",
                    title: "File too large",
                    description: "Please select an image smaller than 10MB.",
                });
                return;
            }
            try {
                const optimizedImage = await optimizeImage(file, 1);
                setPhoto(optimizedImage);
            } catch (error) {
                console.error(error);
                toast({
                    variant: "destructive",
                    title: "Image processing failed",
                    description: "Please try a different image.",
                });
            }
        }
        // Reset file input to allow re-uploading the same file if needed
        e.target.value = '';
    };

    return (
         <div className="w-full max-w-sm mx-auto flex flex-col items-center flex-1">
            <div className="text-center w-full">
                <p className="text-red-500 text-sm mb-6 px-4">
                    *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
                </p>
                
                <div className="mb-8">
                    <input type="file" id="profile-pic" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                    <label htmlFor="profile-pic" className="w-32 h-32 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center mx-auto cursor-pointer bg-black/20 hover:bg-black/30 hover:border-gray-500 transition-colors overflow-hidden">
                        {photo ? (
                            <div className="relative w-full h-full">
                                <Image src={photo} alt="Profile preview" layout="fill" objectFit="cover" />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-1 right-1 bg-black/50 text-white hover:bg-black/70 h-6 w-6 rounded-full"
                                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setPhoto(null); }}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ) : (
                            <Plus className="w-10 h-10 text-gray-400" />
                        )}
                    </label>
                </div>
            </div>

            <div className="w-full space-y-4">
                <div className="grid gap-2">
                    <Input id="full-name" placeholder="Full Name" required className="bg-transparent border-gray-500 h-14 rounded-lg placeholder:text-gray-400 text-center text-base" />
                </div>

                <div className="grid gap-2 text-center p-3 rounded-lg border border-gray-500 bg-transparent">
                    <Label className="text-gray-400 text-sm">Gender</Label>
                    <RadioGroup defaultValue="female" className="grid grid-cols-2 gap-2 mt-2">
                        <div>
                            <RadioGroupItem value="male" id="g-male" className="peer sr-only" />
                            <Label htmlFor="g-male" className="flex items-center justify-center gap-2 text-sm bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <MaleSymbol className="w-5 h-5" />
                                Male
                            </Label>
                        </div>
                        <div>
                           <RadioGroupItem value="female" id="g-female" className="peer sr-only" />
                           <Label htmlFor="g-female" className="flex items-center justify-center gap-2 text-sm bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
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
                            <Label htmlFor="i-male" className="flex items-center justify-center gap-2 text-sm bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
                                <User className="w-5 h-5" />
                                Male
                            </Label>
                        </div>
                        <div>
                           <RadioGroupItem value="female" id="i-female" className="peer sr-only" />
                           <Label htmlFor="i-female" className="flex items-center justify-center gap-2 text-sm bg-black/20 text-white rounded-md p-3 border-2 border-gray-600 peer-data-[state=checked]:border-red-500 peer-data-[state=checked]:bg-red-500/10 transition-colors cursor-pointer">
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

const PersonalDetailsStep = ({
  community,
  onCommunityChange,
  country,
  onCountryChange,
  location,
  onLocationChange,
}: {
  community: string;
  onCommunityChange: (value: string) => void;
  country: string;
  onCountryChange: (value: string) => void;
  location: string;
  onLocationChange: (value: string) => void;
}) => {
    const chakmaGozas = [
        "Anghu", "Baburo", "Boga", "Bongsha", "Borbo", "Borcheg", "Bungo", "Chekkaba",
        "Dhachchye", "Dhammei", "Fema", "Hambey", "Hedoga", "Hengye", "Hoia", "Hudugo",
        "Hurohuttey", "Lakshar", "Larma", "Lebha", "Mhuleema", "Pedangsiri", "Pedugo",
        "Phaksa", "Pheedungsa", "Pittingye", "Pua", "Pungo", "Rangya", "Sadong",
        "Sagei", "Teyeh", "Tonnye", "Uchchari", "Other"
    ];

    const tongchangyaGozas = [
        "Angya", "Daingnya", "Karwa", "Langbasa", "Melong", "Mongla", "Mua", "Other"
    ];

    const clanOptions = community === 'tongchangya' ? tongchangyaGozas : chakmaGozas;

    const heightOptions = [
      { value: '142', label: "4'8\" (142cm)" }, { value: '145', label: "4'9\" (145cm)" },
      { value: '147', label: "4'10\" (147cm)" }, { value: '150', label: "4'11\" (150cm)" },
      { value: '152', label: "5'0\" (152cm)" }, { value: '155', label: "5'1\" (155cm)" },
      { value: '157', label: "5'2\" (157cm)" }, { value: '160', label: "5'3\" (160cm)" },
      { value: '163', label: "5'4\" (163cm)" }, { value: '165', label: "5'5\" (165cm)" },
      { value: '168', label: "5'6\" (168cm)" }, { value: '170', label: "5'7\" (170cm)" },
      { value: '173', label: "5'8\" (173cm)" }, { value: '175', label: "5'9\" (175cm)" },
      { value: '178', label: "5'10\" (178cm)" }, { value: '180', label: "5'11\" (180cm)" },
      { value: '183', label: "6'0\" (183cm)" }, { value: '185', label: "6'1\" (185cm)" },
      { value: '188', label: "6'2\" (188cm)" }, { value: '191', label: "6'3\" (191cm)" },
    ];
    
    const countries = [
        {value: "india", label: "India"},
        {value: "bangladesh", label: "Bangladesh"},
        {value: "myanmar", label: "Myanmar"},
        {value: "japan", label: "Japan"},
        {value: "south-korea", label: "South Korea"},
        {value: "malaysia", label: "Malaysia"},
        {value: "uae", label: "United Arab Emirates"},
        {value: "usa", label: "USA"},
        {value: "canada", label: "Canada"},
        {value: "australia", label: "Australia"},
        {value: "uk", label: "United Kingdom"},
        {value: "other", label: "Other"}
    ];

    const locationsByCountry: Record<string, string[]> = {
        india: ["New Delhi", "Mizoram", "Tripura", "Arunachal Pradesh", "Assam", "West Bengal", "Other"],
        bangladesh: [
            "Bandarban", "Chittagong", "Cox's Bazar", "Dhaka", "Dighinala", 
            "Juraichhari", "Kaptai", "Khagrachari", "Rangamati", "Sylhet", "Other"
        ],
        myanmar: ["Rakhine State", "Yangon", "Other"],
        japan: ["Tokyo", "Other"],
        "south-korea": ["Seoul", "Other"],
        malaysia: ["Kuala Lumpur", "Other"],
        uae: ["Dubai", "Abu Dhabi", "Other"],
        usa: ["New York", "California", "Texas", "Florida", "Other"],
        canada: ["Toronto", "Vancouver", "Calgary", "Other"],
        australia: ["Sydney", "Melbourne", "Perth", "Other"],
        uk: ["London", "Manchester", "Birmingham", "Other"],
    };
    
    const locationOptions = country ? locationsByCountry[country] : [];

    return (
        <div className="w-full max-w-sm mx-auto flex flex-col flex-1">
            <div className="text-center w-full">
                <p className="text-red-500 text-sm mb-8 px-4">
                    *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
                </p>
            </div>
            <div className="space-y-5 w-full">
                <div className="flex items-center justify-between gap-4">
                    <Label>Marital Status</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Status" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="never-married">Never Married</SelectItem>
                            <SelectItem value="divorced">Divorced</SelectItem>
                            <SelectItem value="widowed">Widowed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Community</Label>
                    <Select value={community} onValueChange={onCommunityChange}>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Community" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="chakma">Chakma</SelectItem>
                            <SelectItem value="tongchangya">Tongchangya</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Clan (Goza)</Label>
                    <Select disabled={!community || community === 'other'}>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select your clan" /></SelectTrigger>
                        <SelectContent>
                            {clanOptions.map(goza => (
                               <SelectItem key={goza.toLowerCase()} value={goza.toLowerCase()}>{goza}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Religion</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Religion" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="atheist">Atheist</SelectItem>
                            <SelectItem value="buddhist">Buddhist</SelectItem>
                            <SelectItem value="christian">Christian</SelectItem>
                            <SelectItem value="hindu">Hindu</SelectItem>
                            <SelectItem value="muslim">Muslim</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Height</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Height" /></SelectTrigger>
                        <SelectContent>
                            {heightOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Country</Label>
                     <Select value={country} onValueChange={onCountryChange}>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Country" /></SelectTrigger>
                        <SelectContent>
                            {countries.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Location</Label>
                    <Select value={location} onValueChange={onLocationChange} disabled={!country || country === 'other'}>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select Location" /></SelectTrigger>
                        <SelectContent>
                            {locationOptions && locationOptions.length > 0 ? locationOptions.map(loc => (
                               <SelectItem key={loc.toLowerCase().replace(/\s+/g, '-')} value={loc.toLowerCase()}>{loc}</SelectItem>
                            )) : <SelectItem value="disabled" disabled>Select a country first</SelectItem>}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="flex-1" />
        </div>
    );
};

const ProfessionalDetailsStep = () => {
    const industrySectors = [
        "AI", "Advertising", "Agriculture", "Animation", "Architecture", "Automotive", "Aviation",
        "Banking", "Biotech", "Business", "Compliance", "Construction", "Consumer Goods",
        "Cultural Preservation", "Cybersecurity", "Design", "Digital Marketing", "E-commerce",
        "E-learning", "Education", "Energy", "Engineering", "Entertainment", "Environment",
        "Environmental Consulting", "Events", "Fashion", "Film", "Finance", "Fitness",
        "Food & Beverage", "HR", "Healthcare", "Hospitality", "Illustration", "Indigenous Affairs",
        "Insurance", "Interior Design", "Legal", "Logistics", "Luxury Goods", "Manufacturing",
        "Media", "Military", "Music", "Non-profit", "PR", "Pharmaceuticals", "Photography",
        "Politics", "Publishing", "Real Estate", "Research", "Retail", "Skilled Trades",
        "Social Media", "Social Services", "Software Development", "Spiritual Services", "Sports",
        "Startups", "Sustainable Energy", "Technology", "Telecom", "Tourism", "Traditional Medicine",
        "Transportation", "Tribal Welfare", "Wellness", "Wholesale", "Others"
    ];

    return (
        <div className="w-full max-w-sm mx-auto flex flex-col flex-1">
            <div className="text-center w-full">
                <p className="text-red-500 text-sm mb-8 px-4">
                    *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
                </p>
            </div>
            <div className="space-y-5 w-full">
                <div className="flex items-center justify-between gap-4">
                    <Label>Highest Qualification</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="below-class-x">Below Class X</SelectItem>
                            <SelectItem value="class-x">Class X</SelectItem>
                            <SelectItem value="class-xii">Class XII</SelectItem>
                            <SelectItem value="diploma">Diploma</SelectItem>
                            <SelectItem value="doctorate">Doctorate</SelectItem>
                            <SelectItem value="graduate">Graduate</SelectItem>
                            <SelectItem value="postgraduate">Postgraduate</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Employment Status</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                             <SelectItem value="agriculture">Agriculture</SelectItem>
                             <SelectItem value="business">Business</SelectItem>
                             <SelectItem value="government">Government</SelectItem>
                             <SelectItem value="ngo">NGO</SelectItem>
                             <SelectItem value="private">Private</SelectItem>
                             <SelectItem value="self-employed">Self-Employed</SelectItem>
                             <SelectItem value="unemployed">Unemployed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Industry/Sector</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            {industrySectors.map(sector => (
                                <SelectItem key={sector.toLowerCase().replace(/ & | /g, '-')} value={sector.toLowerCase().replace(/ & | /g, '-')}>
                                    {sector}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Annual Income</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">Below 5,00,000</SelectItem>
                            <SelectItem value="2">5,00,000 - 10,00,000</SelectItem>
                            <SelectItem value="3">10,00,000 - 25,00,000</SelectItem>
                            <SelectItem value="4">Above 25,00,000</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="flex-1" />
        </div>
    );
};

const FamilyDetailsStep = () => {
    const occupationOptions = [
        "Agriculture", "Business", "Government", "Homemaker", "NGO",
        "Passed Away", "Politics", "Private", "Retired", "Self-Employed"
    ];

    return (
        <div className="w-full max-w-sm mx-auto flex flex-col flex-1">
            <div className="text-center w-full">
                <p className="text-red-500 text-sm mb-8 px-4">
                    *Please fill in all the details accurately. Inaccurate data will lead to the disablement of your account without prior notice.
                </p>
            </div>
            <div className="space-y-5 w-full">
                <div className="flex items-center justify-between gap-4">
                    <Label>Family Type</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="extended">Extended</SelectItem>
                            <SelectItem value="nuclear">Nuclear</SelectItem>
                            <SelectItem value="sibling-headed">Sibling-Headed</SelectItem>
                            <SelectItem value="single-parent">Single Parent</SelectItem>
                            <SelectItem value="step-blended">Step-Blended</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Family Values</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="traditional">Traditional</SelectItem>
                            <SelectItem value="moderate">Moderate</SelectItem>
                            <SelectItem value="liberal">Liberal</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Father's Occupation</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            {occupationOptions.map(option => (
                                <SelectItem key={option} value={option.toLowerCase().replace(/\s+/g, '-')}>{option}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Mother's Occupation</Label>
                    <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%] text-base"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            {occupationOptions.map(option => (
                                <SelectItem key={option} value={option.toLowerCase().replace(/\s+/g, '-')}>{option}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <Label>Number of Siblings</Label>
                     <Select>
                        <SelectTrigger className="bg-transparent border-gray-500 w-[60%]"><SelectValue placeholder="Select..." /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="0">None</SelectItem>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5+">5+</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="flex-1" />
        </div>
    );
};

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  const [date, setDate] = useState<Date | undefined>();
  const [age, setAge] = useState<number | null>(null);
  const [community, setCommunity] = useState('chakma');
  const [country, setCountry] = useState('');
  const [location, setLocation] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);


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
  
  const handleCountryChange = (value: string) => {
    setCountry(value);
    setLocation(''); // Reset location on country change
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
            {currentStep === 2 && <ProfileCreationStep photo={photo} setPhoto={setPhoto} />}
            {currentStep === 3 && <PersonalDetailsStep community={community} onCommunityChange={setCommunity} country={country} onCountryChange={handleCountryChange} location={location} onLocationChange={setLocation} />}
            {currentStep === 4 && <ProfessionalDetailsStep />}
            {currentStep === 5 && <FamilyDetailsStep />}
        </div>

        <div className="w-full max-w-sm flex flex-col items-center mt-8 mx-auto z-10 pb-4">
          <Button
            className="w-full h-12 rounded-full bg-[#EF4444] hover:bg-red-600 text-base font-semibold shadow-lg disabled:bg-gray-500 disabled:opacity-70"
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
