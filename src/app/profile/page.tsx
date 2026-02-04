"use client";

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit, LogOut, BadgeCheck, Plus, Trash2, Upload, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { CircularProgress } from '@/components/ui/circular-progress';
import { Input } from '@/components/ui/input';
import * as React from 'react';
import type { User } from '@/lib/types';
import Image from 'next/image';
import BottomNav from '@/components/shared/BottomNav';
import { useToast } from '@/hooks/use-toast';
import { cn, optimizeImage, toProperCase, dataURItoBlob } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { moderateImage } from '@/ai/flows/image-moderation-flow';
import { useUser, useDoc, useFirestore, useStorage, useMemoFirebase } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { doc } from 'firebase/firestore';
import { updateUserProfile } from '@/firebase/firestore/user';
import { uploadProfilePhoto, deleteProfilePhoto } from '@/firebase/storage';

const DetailItem = ({ label, value }: { label: string, value: string | number | undefined }) => (
  <div className="flex justify-between py-2 text-sm border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground">{label}</span>
    <span className="font-medium text-right truncate">{value ? toProperCase(String(value)) : ''}</span>
  </div>
);

const ProfileSkeleton = () => (
    <div className="px-4 space-y-6">
        <div className="flex flex-col items-center space-y-4">
            <Skeleton className="h-28 w-28 rounded-full" />
            <div className="text-center space-y-2">
                <Skeleton className="h-7 w-40" />
                <Skeleton className="h-5 w-32" />
            </div>
        </div>
        <Card>
            <CardHeader><Skeleton className="h-6 w-32" /></CardHeader>
            <CardContent><Skeleton className="h-10 w-full" /></CardContent>
        </Card>
        <Card>
            <CardHeader><Skeleton className="h-6 w-24" /></CardHeader>
            <CardContent className="p-0 px-6 pb-4 space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
            </CardContent>
        </Card>
         <Card>
            <CardHeader><Skeleton className="h-6 w-24" /></CardHeader>
            <CardContent className="p-0 px-6 pb-4 space-y-2">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
            </CardContent>
        </Card>
    </div>
);


export default function ProfilePage() {
  const { user: authUser } = useUser();
  const firestore = useFirestore();
  const storage = useStorage();

  const userDocRef = useMemoFirebase(
    () => (authUser ? doc(firestore, 'users', authUser.uid) : null),
    [firestore, authUser]
  );
  const { data: user, loading, error: docError } = useDoc<User>(userDocRef);
  
  const [isEditingBio, setIsEditingBio] = React.useState(false);
  const [isEditingInterests, setIsEditingInterests] = React.useState(false);
  const [tempBio, setTempBio] = React.useState("");
  const [tempInterests, setTempInterests] = React.useState("");
  const [isUploading, setIsUploading] = React.useState(false);
  const { toast } = useToast();
  const [isVerifyDialogOpen, setVerifyDialogOpen] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState<'bio' | 'interests' | null>(null);

  React.useEffect(() => {
    if (user) {
        setTempBio(user.bio);
        setTempInterests(user.interests.join(', '));
    }
  }, [user]);

  const profileCompletion = user ? 80 : 0; // This can be calculated more accurately

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (e.target) e.target.value = '';

    if (!file) return;

    if (!authUser || !user) {
        toast({ variant: "destructive", title: "Not authenticated", description: "You must be logged in to upload a photo." });
        return;
    }

    if (user.photos.length >= 3) {
      toast({ variant: "destructive", title: "Maximum photos reached", description: "You can upload a maximum of 3 photos." });
      return;
    }
    
    setIsUploading(true);
    try {
        toast({ title: 'Analyzing image...', description: 'Please wait.' });
        const imageDataUri = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = (error) => reject(error);
        });
        
        const moderationResult = await moderateImage({ imageDataUri });
        if (!moderationResult.isSafe) {
            toast({ variant: "destructive", title: "Image rejected", description: moderationResult.reason });
            return;
        }

        toast({ title: 'Image approved!', description: 'Optimizing and adding your photo...' });
        const optimizedImageString = await optimizeImage(file, 1);
        const imageBlob = dataURItoBlob(optimizedImageString);
        
        const downloadURL = await uploadProfilePhoto(storage, authUser.uid, imageBlob);

        const newPhotos = [...user.photos, downloadURL];
        await updateUserProfile(firestore, authUser.uid, { photos: newPhotos });
        
        toast({title: 'Photo added successfully!'});
    } catch (error) {
        console.error(error);
        toast({
            variant: "destructive",
            title: "An error occurred",
            description: "Could not process image. Please try again.",
        });
    } finally {
        setIsUploading(false);
    }
  };

  const handleRemovePhoto = async (indexToRemove: number) => {
    if (!user || !authUser) return;
    if (user.photos.length <= 1) {
        toast({variant: 'destructive', title: 'Cannot remove photo', description: 'You must have at least one profile photo.'});
        return;
    }
    const photoURL = user.photos[indexToRemove];

    try {
        await deleteProfilePhoto(storage, photoURL);
        const newPhotos = user.photos.filter((_, index) => index !== indexToRemove);
        await updateUserProfile(firestore, authUser.uid, { photos: newPhotos });
        toast({title: 'Photo removed.'});
    } catch (error) {
        console.error("Error removing photo:", error);
        toast({variant: 'destructive', title: 'Error removing photo', description: 'Could not remove photo. Please try again.'});
    }
  };
  
  const handleSaveBio = async () => {
      if (!user || !authUser) return;
      setIsSaving('bio');
      try {
        await updateUserProfile(firestore, authUser.uid, { bio: tempBio });
        setIsEditingBio(false);
        toast({title: "Bio updated!"});
      } catch(e) {
          // Error handled by global listener
      } finally {
        setIsSaving(null);
      }
  }
  
  const handleSaveInterests = async () => {
      if (!user || !authUser) return;
      const interestsArray = tempInterests.split(',').map(item => item.trim()).filter(Boolean);
      setIsSaving('interests');
      try {
        await updateUserProfile(firestore, authUser.uid, { interests: interestsArray });
        setIsEditingInterests(false);
        toast({title: "Interests updated!"});
      } catch(e) {
          // Error handled by global listener
      } finally {
        setIsSaving(null);
      }
  }

  const handleIdUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (e.target) e.target.value = '';
    
      if (!file) return;

      if (!authUser) {
        toast({ variant: "destructive", title: "Not authenticated", description: "You must be logged in to upload an ID." });
        return;
      }

      try {
          toast({ title: 'Analyzing ID...', description: 'Please wait.' });
          const imageDataUri = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.readAsDataURL(file);
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = (error) => reject(error);
          });

          const moderationResult = await moderateImage({ imageDataUri });
          if (!moderationResult.isSafe) {
              toast({ variant: "destructive", title: "Image rejected", description: moderationResult.reason });
              return;
          }

          // In a real app, you'd upload this to a secure, private location in Storage
          // and trigger a backend function to verify it. For now, we'll just show a message.
          await optimizeImage(file, 1);

          toast({
              title: "ID Submitted",
              description: "Your ID is being reviewed. This may take up to 24 hours.",
          });
          setVerifyDialogOpen(false);
      } catch (error) {
          console.error(error);
          toast({
              variant: "destructive",
              title: "An error occurred",
              description: "Could not process ID. Please try again.",
          });
      }
  }
  
  const dob = user?.dob ? (typeof user.dob === 'string' ? new Date(user.dob) : user.dob) : null;

  return (
    <div className="min-h-screen bg-transparent">
        <header className="flex justify-between items-center p-4 bg-[#EF4444] text-white sticky top-0 z-10">
            <div className="w-10"></div>
            <h1 className="text-xl font-bold text-center flex-1 uppercase tracking-wide">My Profile</h1>
            <div className="w-10"></div>
        </header>
        <main className="pb-16 pt-4">
            {loading ? <ProfileSkeleton /> : !user ? <div className="text-center p-8">No profile found. Please complete onboarding. <Button asChild variant="link"><Link href="/onboarding">Go to Onboarding</Link></Button></div> : (
            <div className="px-4 space-y-6">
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
                    <h1 className="text-2xl font-bold">{user.name}</h1>
                    <div className="flex items-center justify-center gap-1.5 mt-2">
                        <BadgeCheck className={cn("w-5 h-5", user.isPhotoVerified ? "text-green-500" : "text-gray-500")} />
                        <p className={cn("text-sm font-medium", user.isPhotoVerified ? "text-green-500" : "text-muted-foreground")}>
                          {user.isPhotoVerified ? "Profile Verified" : "Profile Not Verified"}
                        </p>
                    </div>
                    {!user.isPhotoVerified && (
                      <Dialog open={isVerifyDialogOpen} onOpenChange={setVerifyDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="mt-2">
                            Verify Profile
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>Verify Your Profile</DialogTitle>
                          </DialogHeader>
                          <div className="pt-4 space-y-2 text-sm text-muted-foreground">
                            <p>To make your profile more trusted and secure, please verify your account using a government-issued photo ID.</p>
                            <ul className="list-disc list-inside space-y-1 pl-2">
                                <li>Upload a valid ID (passport, driver’s license, national ID, etc.).</li>
                                <li>Our team will securely review your document.</li>
                                <li>Once verified, your profile will display a green verified badge.</li>
                            </ul>
                            <p className="text-xs pt-2">
                                <strong>Note:</strong> This helps other users trust your profile. Your ID will be kept confidential and used only for verification.
                            </p>
                          </div>
                          <DialogFooter className="pt-4">
                            <Button asChild className="w-full">
                                <label htmlFor="id-upload" className="cursor-pointer flex items-center justify-center">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload ID
                                </label>
                            </Button>
                            <input type="file" id="id-upload" className="sr-only" onChange={handleIdUpload} accept="image/*"/>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>

                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle>Personal Details</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0 px-6 pb-4">
                    {dob && <DetailItem label="Date of Birth" value={format(dob, 'MMM dd, yyyy')} />}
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
                    <DetailItem label="Employment Status" value={user.employmentStatus} />
                    <DetailItem label="Industry" value={user.industry} />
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
                    <Button variant="ghost" size="icon" onClick={() => { setIsEditingBio(!isEditingBio); setTempBio(user.bio) }}>
                      <Edit className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {isEditingBio ? (
                        <div className="space-y-2">
                           <Textarea value={tempBio} onChange={(e) => setTempBio(e.target.value)} className="min-h-[100px]" />
                           <div className="flex justify-end gap-2">
                               <Button variant="ghost" onClick={() => setIsEditingBio(false)}>Cancel</Button>
                               <Button onClick={handleSaveBio} disabled={isSaving === 'bio'}>
                                {isSaving === 'bio' && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                                Save
                               </Button>
                           </div>
                        </div>
                    ) : (
                      <p className="text-muted-foreground">{user.bio}</p>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Interests/Hobbies</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => { setIsEditingInterests(!isEditingInterests); setTempInterests(user.interests.join(', ')) }}>
                      <Edit className="h-4 w-4" />
                    </Button>
                  </CardHeader>
                  <CardContent>
                    {isEditingInterests ? (
                         <div className="space-y-2">
                           <Input value={tempInterests} onChange={(e) => setTempInterests(e.target.value)} placeholder="e.g. Reading, Traveling, Cooking" />
                           <p className="text-xs text-muted-foreground">Separate interests with a comma.</p>
                           <div className="flex justify-end gap-2">
                               <Button variant="ghost" onClick={() => setIsEditingInterests(false)}>Cancel</Button>
                               <Button onClick={handleSaveInterests} disabled={isSaving === 'interests'}>
                                {isSaving === 'interests' && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                                Save
                               </Button>
                           </div>
                        </div>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {user.interests.map(interest => (
                          <Badge key={interest} variant="secondary">{interest}</Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
                
                <Card className="shadow-sm">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle>Photos</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-3 gap-2">
                    {user.photos.map((photo, index) => (
                      <div key={photo} className="relative aspect-square rounded-lg overflow-hidden group">
                        <Image src={photo} alt={`${user.name} photo ${index + 1}`} fill className="object-cover" data-ai-hint="person photo" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleRemovePhoto(index)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                      </div>
                    ))}
                    {user.photos.length < 3 && (
                      <label htmlFor="add-photo-input" className={cn("aspect-square rounded-lg border-2 border-dashed border-muted-foreground/50 flex items-center justify-center hover:bg-accent", isUploading ? "cursor-not-allowed" : "cursor-pointer")}>
                          <div className="text-center text-muted-foreground">
                              {isUploading ? <Loader2 className="mx-auto h-8 w-8 animate-spin" /> : <Plus className="mx-auto h-8 w-8" />}
                              <span className="text-xs font-semibold">{isUploading ? 'Uploading...' : 'Add Photo'}</span>
                          </div>
                          <input id="add-photo-input" type="file" accept="image/*" className="sr-only" onChange={handlePhotoUpload} disabled={isUploading} />
                      </label>
                    )}
                  </CardContent>
                </Card>

                <div className="space-y-2">
                    <Button asChild variant="destructive" className="w-full">
                        <Link href="/"><LogOut className="mr-2 h-4 w-4"/> Log Out</Link>
                    </Button>
                </div>

            </div>
            )}
        </main>
        <BottomNav />
    </div>
  );
}
