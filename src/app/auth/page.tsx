"use client"

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JodawnLogo } from '@/components/shared/JodawnLogo';
import { PasswordInput } from '@/components/ui/password-input';
import { useSearchParams } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.223,0-9.651-3.358-11.303-8H24v-8H12.047C12.583,29.932,17.722,36,24,36z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C41.31,36.213,44,30.561,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
)

export default function AuthPage() {
    const searchParams = useSearchParams();
    const defaultTab = searchParams.get('view') || 'signup';
    const bgImage = PlaceHolderImages.find(img => img.id === 'user-3');

    return (
        <div className="relative flex flex-col justify-center min-h-screen bg-transparent font-sans">
            {bgImage && (
                <Image
                    src={bgImage.imageUrl}
                    alt="Background"
                    layout="fill"
                    objectFit="cover"
                    className="opacity-20"
                    data-ai-hint="couple portrait"
                />
            )}
            <div className="absolute inset-0 bg-black/60" />

            <div className="w-full z-10">
                <header className="flex flex-col items-center justify-center text-center py-8 bg-[#EF4444]">
                    <JodawnLogo className="w-16 h-16" />
                    <h1 className="text-3xl font-bold text-white mt-2 tracking-wider">JODAWN</h1>
                </header>

                <main className="bg-transparent p-6 text-white">
                    <div className="max-w-sm w-full mx-auto">
                        <p className="text-center text-gray-400 mb-6 text-sm">
                            The First Ever Matrimonial App
                            <br />
                            For The Chakma Community
                        </p>

                        <Tabs defaultValue={defaultTab} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 bg-transparent mb-6 p-0">
                                <TabsTrigger value="signup" className="data-[state=active]:border-b-2 data-[state=active]:border-[#EF4444] data-[state=active]:text-white rounded-none bg-transparent text-gray-400 data-[state=active]:shadow-none pb-2 text-base">Sign Up</TabsTrigger>
                                <TabsTrigger value="login" className="data-[state=active]:border-b-2 data-[state=active]:border-[#EF4444] data-[state=active]:text-white rounded-none bg-transparent text-gray-400 data-[state=active]:shadow-none pb-2 text-base">Log In</TabsTrigger>
                            </TabsList>
                            <TabsContent value="signup">
                                <form className="grid gap-4">
                                    <div className="grid gap-2">
                                        <Input id="email-signup" type="email" placeholder="Email" required className="bg-[#1A1A1A] border-gray-600 h-12 rounded-lg placeholder:text-gray-400" />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="password-signup" placeholder="Password" required className="bg-[#1A1A1A] border-gray-600 h-12 rounded-lg placeholder:text-gray-400" />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="confirm-password-signup" placeholder="Confirm Password" required className="bg-[#1A1A1A] border-gray-600 h-12 rounded-lg placeholder:text-gray-400" />
                                    </div>
                                    <div className="flex items-center justify-center my-2 text-sm text-gray-400">
                                        or sign up using
                                        <Button variant="ghost" size="icon" className="ml-2">
                                            <GoogleIcon />
                                        </Button>
                                    </div>
                                    <Button asChild type="submit" className="w-full bg-[#EF4444] hover:bg-red-600 text-white h-12 rounded-lg text-base">
                                        <Link href="/onboarding">Create Account</Link>
                                    </Button>
                                    <div className="h-16 flex items-center justify-center">
                                        <p className="text-center text-xs text-gray-400 px-4">
                                            By signing up, you acknowledge that you have read, understood, and agree to be bound by our <Link href="#" className="underline">Terms of Service</Link> and <Link href="#" className="underline">Privacy Policy</Link>.
                                        </p>
                                    </div>
                                </form>
                            </TabsContent>
                            <TabsContent value="login">
                               <form className="grid gap-4">
                                    <div className="grid gap-2">
                                        <Input id="email-login" type="email" placeholder="Email" required className="bg-[#1A1A1A] border-gray-600 h-12 rounded-lg placeholder:text-gray-400" />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="password-login" placeholder="Password" required className="bg-[#1A1A1A] border-gray-600 h-12 rounded-lg placeholder:text-gray-400" />
                                    </div>
                                    <div className="h-12" />
                                     <div className="flex items-center justify-center my-2 text-sm text-gray-400">
                                        or log in using
                                        <Button variant="ghost" size="icon" className="ml-2">
                                            <GoogleIcon />
                                        </Button>
                                    </div>
                                    <Button asChild type="submit" className="w-full bg-[#EF4444] hover:bg-red-600 text-white h-12 rounded-lg text-base">
                                        <Link href="/home">Log In</Link>
                                    </Button>
                                    <div className="h-16 flex items-center justify-center">
                                        <div className="text-center text-sm">
                                            <Link href="#" className="underline text-gray-400">Forgot Password?</Link>
                                        </div>
                                    </div>
                                </form>
                            </TabsContent>
                        </Tabs>
                    </div>
                </main>
            </div>
        </div>
    );
}
