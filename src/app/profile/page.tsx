import AppShell from '@/components/shared/AppShell';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit, LogOut, BadgeCheck } from 'lucide-react';
import { currentUser } from '@/lib/data';
import Link from 'next/link';
import { format } from 'date-fns';
import { CircularProgress } from '@/components/ui/circular-progress';

const DetailItem = ({ label, value }: { label: string, value: string | number | undefined }) => (
  <div className="flex justify-between py-2 text-sm border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right truncate">{value}</span>
  </div>
);

export default function ProfilePage() {
  const user = currentUser;
  const profileCompletion = 80;

  return (
    <AppShell>
      <div className="px-4 space-y-6">
        <h1 className="text-3xl font-bold font-headline text-center">My Profile</h1>

        <div className="flex flex-col items-center space-y-4">
            <CircularProgress
              progress={profileCompletion}
              size={112}
              strokeWidth={6}
              trackClassName="text-red-400/30"
              progressClassName="text-red-800"
              className="bg-black/20 rounded-full"
            >
              <Avatar className="h-24 w-24 border-4 border-gray-800/50">
                <AvatarImage src={user.photos[0]} alt={user.name} data-ai-hint="person photo" />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </CircularProgress>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-bold">{user.name}, {user.age}</h1>
              {user.isPhotoVerified && <BadgeCheck className="w-6 h-6 text-blue-500" />}
            </div>
            <p className="text-muted-foreground mb-2">{user.locationState}, {user.locationCountry}</p>
            {user.isPhotoVerified ? (
              <p className="text-sm font-medium text-blue-500">Profile Verified</p>
            ) : (
              <Button variant="outline" size="sm">
                Verify Profile
              </Button>
            )}
          </div>
        </div>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Personal Details</CardTitle>
          </CardHeader>
          <CardContent className="p-0 px-6 pb-4">
            <DetailItem label="Date of Birth" value={format(user.dob, 'MMM dd, yyyy')} />
            <DetailItem label="Gender" value={user.gender} />
            <DetailItem label="Interested In" value={user.interestedIn} />
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Basic Info</CardTitle>
          </CardHeader>
          <CardContent className="p-0 px-6 pb-4">
            <DetailItem label="Marital Status" value={user.maritalStatus} />
            <DetailItem label="Community" value={user.community} />
            <DetailItem label="Clan (Goza)" value={user.clanGoza} />
            <DetailItem label="Religion" value={user.religion} />
            <DetailItem label="Height" value={`${user.heightCm} cm`} />
            <DetailItem label="Location" value={`${user.locationState}, ${user.locationCountry}`} />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Professional Info</CardTitle>
          </CardHeader>
          <CardContent className="p-0 px-6 pb-4">
            <DetailItem label="Highest Qualification" value={user.highestQualification} />
            <DetailItem label="Profession" value={user.employmentStatus} />
            <DetailItem label="Annual Income" value={user.annualIncome} />
          </CardContent>
        </Card>
        
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Family Info</CardTitle>
          </CardHeader>
          <CardContent className="p-0 px-6 pb-4">
            <DetailItem label="Family Type" value={user.familyType} />
            <DetailItem label="Family Values" value={user.familyValues} />
            <DetailItem label="Father's Occupation" value={user.fatherOccupation} />
            <DetailItem label="Mother's Occupation" value={user.motherOccupation} />
            <DetailItem label="Siblings" value={user.siblingsCount} />
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>About Me</CardTitle>
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{user.bio}</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Interests/Hobbies</CardTitle>
            <Button variant="ghost" size="icon">
              <Edit className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <Badge key={interest} variant="secondary">{interest}</Badge>
            ))}
          </CardContent>
        </Card>
        
        <div className="space-y-2">
            <Button variant="outline" className="w-full">Reset Profile</Button>
            <Button asChild variant="destructive" className="w-full">
                <Link href="/"><LogOut className="mr-2 h-4 w-4"/> Log Out</Link>
            </Button>
        </div>

      </div>
    </AppShell>
  );
}
