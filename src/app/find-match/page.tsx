"use client"

import AppShell from '@/components/shared/AppShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import { profiles } from '@/lib/data';
import type { User } from '@/lib/types';
import Image from 'next/image';
import { BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';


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
                <p className="text-sm text-muted-foreground truncate">{user.highestQualification}</p>
                <p className="text-sm text-muted-foreground truncate">{user.locationState}, {user.locationCountry}</p>
            </CardContent>
        </Card>
    </Link>
)

export default function FindMatchPage() {
    const [ageRange, setAgeRange] = useState([25, 40]);
    const [heightRange, setHeightRange] = useState([150, 180]);

    return (
        <AppShell>
            <div className="px-4 space-y-6">
                <h1 className="text-3xl font-bold font-headline text-center">Find Your Match</h1>
                <Card className="shadow-md">
                    <CardContent className="p-6 space-y-6">
                        <div>
                            <Label>Age Range: {ageRange[0]} - {ageRange[1]}</Label>
                            <Slider
                                defaultValue={ageRange}
                                min={18}
                                max={60}
                                step={1}
                                onValueChange={setAgeRange}
                            />
                        </div>
                        <div>
                            <Label>Height Range (cm): {heightRange[0]} - {heightRange[1]}</Label>
                            <Slider
                                defaultValue={heightRange}
                                min={140}
                                max={200}
                                step={1}
                                onValueChange={setHeightRange}
                            />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="clan">Clan (Goza)</Label>
                                <Select>
                                    <SelectTrigger id="clan">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="borbo">Borbo</SelectItem>
                                        <SelectItem value="bongsha">Bongsha</SelectItem>
                                        <SelectItem value="larma">Larma</SelectItem>
                                        <SelectItem value="goza">Goza</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="qualification">Qualification</Label>
                                <Select>
                                    <SelectTrigger id="qualification">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="graduate">Graduate</SelectItem>
                                        <SelectItem value="post-graduate">Post Graduate</SelectItem>
                                        <SelectItem value="doctorate">Doctorate</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="marital-status">Marital Status</Label>
                                <Select>
                                    <SelectTrigger id="marital-status">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="never-married">Never Married</SelectItem>
                                        <SelectItem value="divorced">Divorced</SelectItem>
                                        <SelectItem value="widowed">Widowed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="religion">Religion</Label>
                                <Select>
                                    <SelectTrigger id="religion">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="buddhist">Buddhist</SelectItem>
                                        <SelectItem value="other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="employment">Employment Status</Label>
                                <Select>
                                    <SelectTrigger id="employment">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="private">Private Sector</SelectItem>
                                        <SelectItem value="government">Government</SelectItem>
                                        <SelectItem value="self-employed">Self-employed</SelectItem>
                                        <SelectItem value="businessman">Businessman</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="income">Annual Income</Label>
                                <Select>
                                    <SelectTrigger id="income">
                                        <SelectValue placeholder="Any" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="any">Any</SelectItem>
                                        <SelectItem value="1">Below 5,00,000</SelectItem>
                                        <SelectItem value="2">5,00,000 - 10,00,000</SelectItem>
                                        <SelectItem value="3">10,00,000 - 25,00,000</SelectItem>
                                        <SelectItem value="4">Above 25,00,000</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="country">Country</Label>
                                <Input id="country" placeholder="Any" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="state">State</Label>
                                <Input id="state" placeholder="Any" />
                            </div>
                        </div>
                        <Button className="w-full">Search</Button>
                    </CardContent>
                </Card>

                <div>
                    <h2 className="text-2xl font-semibold mb-4 text-center">Search Results</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {profiles.map(user => (
                            <SearchResultCard key={user.uid} user={user} />
                        ))}
                    </div>
                </div>
            </div>
        </AppShell>
    )
}
