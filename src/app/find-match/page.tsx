

"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import { profiles } from '@/lib/data';
import type { User } from '@/lib/types';
import Image from 'next/image';
import { BadgeCheck, Search, X } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import BottomNav from '@/components/shared/BottomNav';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';

const SearchResultCard = ({ user }: { user: User }) => (
    <Link href={`/profile/${user.uid}`}>
        <Card className="overflow-hidden h-full shadow-md hover:shadow-lg transition-shadow">
            <div className="relative h-48 w-full">
                <Image src={user.photos[0]} alt={user.name} fill objectFit="cover" data-ai-hint="person portrait"/>
                {user.isPhotoVerified && 
                  <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1">
                      <BadgeCheck className="w-4 h-4 text-white" />
                  </div>
                }
            </div>
            <CardContent className="p-4">
                <h3 className="font-semibold truncate text-base">{user.name}, {user.age}</h3>
                <p className="text-sm text-muted-foreground truncate">{user.clanGoza}</p>
                <p className="text-sm text-muted-foreground truncate">{user.locationState}, {user.locationCountry}</p>
            </CardContent>
        </Card>
    </Link>
)

const FilterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </svg>
);


export default function FindMatchPage() {
    const [ageRange, setAgeRange] = useState([25, 40]);
    const [heightRange, setHeightRange] = useState([150, 180]);
    const [community, setCommunity] = useState('');
    const [country, setCountry] = useState('');
    const [location, setLocation] = useState('');
    const [searchQuery, setSearchQuery] = useState("");
    const [visibleProfilesCount, setVisibleProfilesCount] = useState(10);


    // Data for dropdowns, similar to onboarding
    const maritalStatuses = ["Never Married", "Divorced", "Widowed"];
    const religions = ["Atheist", "Buddhist", "Christian", "Hindu", "Muslim", "Other"];
    const communities = ["Chakma", "Tongchangya", "Other"];
    const qualifications = ["Below Class X", "Class X", "Class XII", "Diploma", "Graduate", "Postgraduate", "Doctorate"];
    const employmentStatuses = ["Private", "Government", "Self-employed", "Businessman", "Agriculture", "NGO", "Unemployed"];
    const incomes = ["Below 5,00,000", "5,00,000 - 10,00,000", "10,00,000 - 25,00,000", "Above 25,00,000"];

    const chakmaGozas = [
        "Anghu", "Baburo", "Boga", "Bongsha", "Borbo", "Borcheg", "Bungo", "Chekkaba",
        "Dhachchye", "Dhammei", "Fema", "Hambey", "Hedoga", "Hengye", "Hoia", "Hudugo",
        "Hurohuttey", "Lakshar", "Larma", "Lebha", "Mhuleema", "Pedangsiri", "Pedugo",
        "Phaksa", "Pheedungsa", "Pittingye", "Pua", "Pungo", "Rangya", "Sadong",
        "Sagei", "Teyeh", "Tonnye", "Uchchari", "Other"
    ];
    const tongchangyaGozas = ["Angya", "Daingnya", "Karwa", "Langbasa", "Melong", "Mongla", "Mua", "Other"];
    const clanOptions = community === 'tongchangya' ? tongchangyaGozas : chakmaGozas;
    
    const countries = [
        {value: "india", label: "India"},
        {value: "bangladesh", label: "Bangladesh"},
        {value: "myanmar", label: "Myanmar"},
        {value: "japan", label: "Japan"},
        {value: "south-korea", label: "South Korea"},
        {value: "malaysia", label: "Malaysia"},
        {value: "uae", label: "United Arab Emirates"},
        {value: "usa", label: "USA"},
        {value: "canada", "label": "Canada"},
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

    const handleCountryChange = (value: string) => {
        setCountry(value);
        setLocation(''); // Reset location on country change
    };

    const filtersContent = (
        <Accordion type="multiple" defaultValue={['basic']} className="w-full">
            <AccordionItem value="basic" className="border-b px-6">
                <AccordionTrigger className="hover:no-underline text-lg font-semibold py-4">Basic Details</AccordionTrigger>
                <AccordionContent className="pt-2 space-y-6">
                    <div>
                        <Label className="text-base">Age Range: {ageRange[0]} - {ageRange[1]}</Label>
                        <Slider defaultValue={ageRange} min={18} max={60} step={1} onValueChange={setAgeRange} className="mt-2" />
                    </div>
                    <div>
                        <Label className="text-base">Height Range (cm): {heightRange[0]} - {heightRange[1]}</Label>
                        <Slider defaultValue={heightRange} min={140} max={200} step={1} onValueChange={setHeightRange} className="mt-2" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="marital-status" className="text-base">Marital Status</Label>
                        <Select>
                            <SelectTrigger id="marital-status"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {maritalStatuses.map(s => <SelectItem key={s} value={s.toLowerCase().replace(' ', '-')}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="religion" className="text-base">Religion</Label>
                        <Select>
                            <SelectTrigger id="religion"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {religions.map(r => <SelectItem key={r} value={r.toLowerCase()}>{r}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="community" className="border-b px-6">
                <AccordionTrigger className="hover:no-underline text-lg font-semibold py-4">Community Details</AccordionTrigger>
                <AccordionContent className="pt-2 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="community" className="text-base">Community</Label>
                        <Select value={community} onValueChange={setCommunity}>
                            <SelectTrigger id="community"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {communities.map(c => <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="clan" className="text-base">Clan (Goza)</Label>
                        <Select disabled={!community || community === 'other'}>
                            <SelectTrigger id="clan"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {clanOptions.map(goza => <SelectItem key={goza.toLowerCase()} value={goza.toLowerCase()}>{goza}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="location" className="border-b px-6">
                <AccordionTrigger className="hover:no-underline text-lg font-semibold py-4">Location</AccordionTrigger>
                <AccordionContent className="pt-2 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="country" className="text-base">Country</Label>
                        <Select value={country} onValueChange={handleCountryChange}>
                            <SelectTrigger id="country"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {countries.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="state" className="text-base">State/Location</Label>
                        <Select value={location} onValueChange={setLocation} disabled={!country || country === 'other'}>
                            <SelectTrigger id="state"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                 <SelectItem value="any">Any</SelectItem>
                                {locationOptions && locationOptions.length > 0 ? locationOptions.map(loc => (
                                   <SelectItem key={loc.toLowerCase().replace(/\s+/g, '-')} value={loc.toLowerCase()}>{loc}</SelectItem>
                                )) : <SelectItem value="disabled" disabled>Select a country first</SelectItem>}
                            </SelectContent>
                        </Select>
                    </div>
                </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="professional" className="border-b-0 px-6">
                <AccordionTrigger className="hover:no-underline text-lg font-semibold py-4">Professional Details</AccordionTrigger>
                <AccordionContent className="pt-2 space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="qualification" className="text-base">Highest Qualification</Label>
                        <Select>
                            <SelectTrigger id="qualification"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {qualifications.map(q => <SelectItem key={q} value={q.toLowerCase().replace(/\s/g, '-')}>{q}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="employment" className="text-base">Employment Status</Label>
                        <Select>
                            <SelectTrigger id="employment"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {employmentStatuses.map(s => <SelectItem key={s} value={s.toLowerCase().replace(/\s/g, '-')}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="income" className="text-base">Annual Income</Label>
                        <Select>
                            <SelectTrigger id="income"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {incomes.map((i, idx) => <SelectItem key={i} value={String(idx+1)}>{i}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );

    const filteredProfiles = profiles.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div className="min-h-screen bg-transparent">
        <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">Find a Match</h1>
            <div className="w-10"></div>
        </header>
        <main className="pb-16 pt-4">
            <div className="px-4 space-y-6">
                
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input 
                        placeholder="Browse through potential matches"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-card pl-10 pr-20 h-12 rounded-lg"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                        {searchQuery && (
                            <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setSearchQuery('')}>
                                <X className="h-5 w-5 text-muted-foreground" />
                            </Button>
                        )}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-9 w-9">
                                    <FilterIcon className="h-6 w-6 text-[#EF4444]" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="p-0 flex flex-col">
                                <SheetHeader className="p-6 border-b">
                                    <SheetTitle>Filters</SheetTitle>
                                </SheetHeader>
                                <ScrollArea className="flex-1">
                                    <div className="py-6">{filtersContent}</div>
                                </ScrollArea>
                                <SheetFooter className="p-6 border-t bg-card">
                                    <Button variant="outline" className="w-full">Reset</Button>
                                    <Button className="w-full">Apply Filters</Button>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

                <div className="pt-4">
                    <h2 className="text-2xl font-semibold mb-4 text-center">Search Results</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {filteredProfiles.slice(0, visibleProfilesCount).map(user => (
                            <SearchResultCard key={user.uid} user={user} />
                        ))}
                    </div>
                     {visibleProfilesCount < filteredProfiles.length && (
                        <div className="text-center mt-6">
                            <Button onClick={() => setVisibleProfilesCount(prev => prev + 10)}>See More</Button>
                        </div>
                    )}
                </div>
            </div>
        </main>
        <BottomNav />
    </div>
    )
}
