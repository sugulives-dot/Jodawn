
"use client"

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useState, useMemo, useEffect } from 'react';
import type { User } from '@/lib/types';
import Image from 'next/image';
import { BadgeCheck, Search, X } from 'lucide-react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import BottomNav from '@/components/shared/BottomNav';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getAgeColor } from '@/lib/utils';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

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
            <CardContent className="p-4 space-y-1">
                <h3 className="font-semibold truncate text-base">{user.name}</h3>
                <div className="flex items-baseline gap-2 truncate text-sm">
                    <span style={{ color: getAgeColor(user.age) }} className="font-bold">{user.age}</span>
                    <span className="text-muted-foreground">{user.clanGoza}</span>
                </div>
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

const initialFilters = {
    ageRange: [18, 60] as [number, number],
    heightRange: [140, 200] as [number, number],
    maritalStatus: 'any',
    religion: 'any',
    community: 'any',
    clan: 'any',
    country: 'any',
    location: 'any',
    qualification: 'any',
    employment: 'any',
    income: 'any',
};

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

export default function FindMatchPage() {
    const { user: authUser } = useUser();
    const firestore = useFirestore();
    
    const [searchQuery, setSearchQuery] = useState("");
    const [visibleProfilesCount, setVisibleProfilesCount] = useState(10);
    const [appliedFilters, setAppliedFilters] = useState(initialFilters);
    const [sheetFilters, setSheetFilters] = useState(initialFilters);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const currentUserDocRef = useMemoFirebase(
      () => (authUser ? doc(firestore, 'users', authUser.uid) : null),
      [firestore, authUser]
    );
    const { data: currentUser, loading: currentUserLoading } = useDoc<User>(currentUserDocRef);

    const usersCollectionRef = useMemoFirebase(() => (firestore ? collection(firestore, 'users') : null), [firestore]);
    const { data: allUsers, loading: allUsersLoading } = useCollection<User>(usersCollectionRef);
    
    const handleSheetOpenChange = (open: boolean) => {
        if (open) {
            setSheetFilters(appliedFilters);
        }
        setIsSheetOpen(open);
    }

    const handleFilterChange = (filterName: keyof typeof initialFilters, value: any) => {
        setSheetFilters(prev => ({...prev, [filterName]: value}));
    }

    const handleCountryChangeInSheet = (value: string) => {
        setSheetFilters(prev => ({...prev, country: value, location: 'any'}));
    };

    const handleApplyFilters = () => {
        setAppliedFilters(sheetFilters);
        setVisibleProfilesCount(10); // Reset visible count on new filter application
        setIsSheetOpen(false);
    }
    
    const handleResetFilters = () => {
        setSheetFilters(initialFilters);
    }

    const clanOptions = sheetFilters.community === 'tongchangya' ? tongchangyaGozas : chakmaGozas;
    const locationOptions = sheetFilters.country ? locationsByCountry[sheetFilters.country] : [];

    const filtersContent = (
        <Accordion type="multiple" defaultValue={['basic']} className="w-full">
            <AccordionItem value="basic" className="border-b px-6">
                <AccordionTrigger className="hover:no-underline text-lg font-semibold py-4">Basic Details</AccordionTrigger>
                <AccordionContent className="pt-2 space-y-6">
                    <div>
                        <Label className="text-base">Age Range: {sheetFilters.ageRange[0]} - {sheetFilters.ageRange[1]}</Label>
                        <Slider value={sheetFilters.ageRange} min={18} max={60} step={1} onValueChange={(value) => handleFilterChange('ageRange', value)} className="mt-2" />
                    </div>
                    <div>
                        <Label className="text-base">Height Range (cm): {sheetFilters.heightRange[0]} - {sheetFilters.heightRange[1]}</Label>
                        <Slider value={sheetFilters.heightRange} min={140} max={200} step={1} onValueChange={(value) => handleFilterChange('heightRange', value)} className="mt-2" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="marital-status" className="text-base">Marital Status</Label>
                        <Select value={sheetFilters.maritalStatus} onValueChange={(value) => handleFilterChange('maritalStatus', value)}>
                            <SelectTrigger id="marital-status"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {maritalStatuses.map(s => <SelectItem key={s} value={s.toLowerCase().replace(' ', '-')}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="religion" className="text-base">Religion</Label>
                        <Select value={sheetFilters.religion} onValueChange={(value) => handleFilterChange('religion', value)}>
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
                        <Select value={sheetFilters.community} onValueChange={(value) => handleFilterChange('community', value)}>
                            <SelectTrigger id="community"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {communities.map(c => <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="clan" className="text-base">Clan (Goza)</Label>
                        <Select value={sheetFilters.clan} onValueChange={(value) => handleFilterChange('clan', value)} disabled={!sheetFilters.community || sheetFilters.community === 'other' || sheetFilters.community === 'any'}>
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
                        <Select value={sheetFilters.country} onValueChange={handleCountryChangeInSheet}>
                            <SelectTrigger id="country"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {countries.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="state" className="text-base">State/Location</Label>
                        <Select value={sheetFilters.location} onValueChange={(value) => handleFilterChange('location', value)} disabled={!sheetFilters.country || sheetFilters.country === 'other' || sheetFilters.country === 'any'}>
                            <SelectTrigger id="state"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                 <SelectItem value="any">Any</SelectItem>
                                {locationOptions && locationOptions.length > 0 ? locationOptions.map(loc => (
                                   <SelectItem key={loc.toLowerCase().replace(/\s+/g, '-')} value={loc.toLowerCase().replace(/\s+/g, '-')}>{loc}</SelectItem>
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
                        <Select value={sheetFilters.qualification} onValueChange={(value) => handleFilterChange('qualification', value)}>
                            <SelectTrigger id="qualification"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {qualifications.map(q => <SelectItem key={q} value={q.toLowerCase().replace(/\s/g, '-')}>{q}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="employment" className="text-base">Employment Status</Label>
                        <Select value={sheetFilters.employment} onValueChange={(value) => handleFilterChange('employment', value)}>
                            <SelectTrigger id="employment"><SelectValue placeholder="Any" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="any">Any</SelectItem>
                                {employmentStatuses.map(s => <SelectItem key={s} value={s.toLowerCase().replace(/\s/g, '-')}>{s}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="income" className="text-base">Annual Income</Label>
                        <Select value={sheetFilters.income} onValueChange={(value) => handleFilterChange('income', value)}>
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

    const filteredProfiles = useMemo(() => {
        if (!allUsers || !currentUser) return [];

        return allUsers.filter(user => {
            if (user.uid === currentUser.uid) return false;

            const currentUserSeesProfile = currentUser.interestedIn === user.gender;
            const profileSeesCurrentUser = user.interestedIn === currentUser.gender;
            if (!currentUserSeesProfile || !profileSeesCurrentUser) {
                return false;
            }

            const searchMatch = !searchQuery || user.name.toLowerCase().includes(searchQuery.toLowerCase());
            const ageMatch = user.age >= appliedFilters.ageRange[0] && user.age <= appliedFilters.ageRange[1];
            const heightMatch = user.heightCm >= appliedFilters.heightRange[0] && user.heightCm <= appliedFilters.heightRange[1];
            const maritalStatusMatch = appliedFilters.maritalStatus === 'any' || user.maritalStatus.toLowerCase().replace(' ', '-') === appliedFilters.maritalStatus;
            const religionMatch = appliedFilters.religion === 'any' || user.religion.toLowerCase() === appliedFilters.religion;
            const communityMatch = appliedFilters.community === 'any' || user.community.toLowerCase() === appliedFilters.community;
            const clanMatch = appliedFilters.community === 'any' || appliedFilters.community === 'other' || appliedFilters.clan === 'any' || user.clanGoza.toLowerCase() === appliedFilters.clan;
            const countryMatch = appliedFilters.country === 'any' || user.locationCountry.toLowerCase().replace(/\s+/g, '-') === appliedFilters.country;
            const locationMatch = appliedFilters.country === 'any' || appliedFilters.country === 'other' || appliedFilters.location === 'any' || user.locationState.toLowerCase().replace(/\s+/g, '-') === appliedFilters.location;
            const qualificationMatch = appliedFilters.qualification === 'any' || user.highestQualification.toLowerCase().replace(/\s/g, '-') === appliedFilters.qualification;
            const employmentMatch = appliedFilters.employment === 'any' || user.employmentStatus.toLowerCase().replace(/\s/g, '-') === appliedFilters.employment;
            const incomeValue = incomes[parseInt(appliedFilters.income) - 1];
            const incomeMatch = appliedFilters.income === 'any' || (incomeValue && user.annualIncome === incomeValue);

            return searchMatch && ageMatch && heightMatch && maritalStatusMatch && religionMatch && communityMatch && clanMatch && countryMatch && locationMatch && qualificationMatch && employmentMatch && incomeMatch;
        })
    }, [searchQuery, appliedFilters, allUsers, currentUser]);
    
    const isLoading = allUsersLoading || currentUserLoading;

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
                        <Sheet open={isSheetOpen} onOpenChange={handleSheetOpenChange}>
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
                                    <Button variant="outline" className="w-full" onClick={handleResetFilters}>Reset</Button>
                                    <Button className="w-full" onClick={handleApplyFilters}>Apply Filters</Button>
                                </SheetFooter>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>

                <div className="pt-4">
                    <h2 className="text-2xl font-semibold mb-4 text-center">Search Results ({isLoading ? '...' : filteredProfiles.length})</h2>
                    {isLoading ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {Array.from({length: 6}).map((_, i) => <Skeleton key={i} className="h-64" />)}
                        </div>
                    ) : filteredProfiles.length > 0 ? (
                        <>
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
                        </>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-muted-foreground">No profiles match your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
        <BottomNav />
    </div>
    )
}
