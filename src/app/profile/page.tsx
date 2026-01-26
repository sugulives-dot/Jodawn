import AppShell from '@/components/shared/AppShell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit, LogOut, BadgeCheck } from 'lucide-react';
import { currentUser } from '@/lib/data';
import Link from 'next/link';
import { CircularProgress } from '@/components/ui/circular-progress';
import { User } from '@/lib/types';

const DetailItem = ({ label, value }: { label: string, value: string | number }) => (
  <div className="flex justify-between py-3 text-sm">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right">{value}</span>
  </div>
);

const calculateProfileCompletion = (user: User): number => {
    let score = 0;
    const totalPoints = 20;

    if (user.name) score++;
    if (user.age) score++;
    if (user.dob) score++;
    if (user.gender) score++;
    if (user.interestedIn) score++;
    if (user.photos && user.photos.length > 1) score++;
    if (user.maritalStatus) score++;
    if (user.clanGoza) score++;
    if (user.heightCm) score++;
    if (user.locationCountry) score++;
    if (user.locationState) score++;
    if (user.highestQualification) score++;
    if (user.employmentStatus) score++;
    if (user.annualIncome) score++;
    if (user.familyType) score++;
    if (user.familyValues) score++;
    if (user.fatherOccupation) score++;
    if (user.motherOccupation) score++;
    if (user.bio && user.bio.length > 50) score++;
    if (user.interests && user.interests.length > 0) score++;

    return Math.round((score / totalPoints) * 100);
}

export default function ProfilePage() {
  const user = currentUser;
  const profileCompletion = calculateProfileCompletion(user);

  return (
    <AppShell>
      <div className="px-4 space-y-6">
        <div className="flex flex-col items-center space-y-4 pt-4">
          <CircularProgress 
            progress={profileCompletion} 
            size={112} 
            strokeWidth={8}
            trackClassName="text-red-400"
            progressClassName="text-red-800"
          >
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </CircularProgress>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-bold">{user.name}, {user.age}</h1>
              {user.isPhotoVerified && <BadgeCheck className="w-6 h-6 text-blue-500" />}
            </div>
            <p className="text-muted-foreground">{user.locationState}, {user.locationCountry}</p>
            {profileCompletion < 100 && (
              <p className="text-sm font-medium text-primary mt-1">{profileCompletion}% Profile Complete</p>
            )}
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>About Me</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{user.bio}</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Interests</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="divide-y p-0 px-6 pb-4">
            <DetailItem label="Height" value={`${user.heightCm} cm`} />
            <DetailItem label="Marital Status" value={user.maritalStatus} />
            <DetailItem label="Clan (Goza)" value={user.clanGoza} />
            <DetailItem label="Qualification" value={user.highestQualification} />
            <DetailItem label="Employment" value={user.employmentStatus} />
            <DetailItem label="Annual Income" value={user.annualIncome} />
          </CardContent>
        </Card>
        
        <div className="space-y-2">
            <Button variant="outline" className="w-full"><Edit className="mr-2 h-4 w-4"/> Edit Profile</Button>
            <Button asChild variant="destructive" className="w-full">
                <Link href="/"><LogOut className="mr-2 h-4 w-4"/> Log Out</Link>
            </Button>
        </div>

      </div>
    </AppShell>
  );
}
