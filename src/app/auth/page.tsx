
"use client"

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JodawnLogo } from '@/components/shared/JodawnLogo';
import { PasswordInput } from '@/components/ui/password-input';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider, 
    signInWithRedirect,
    getRedirectResult,
    sendPasswordResetEmail
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from '@/components/ui/label';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.223,0-9.651-3.358-11.303-8H24v-8H12.047C12.583,29.932,17.722,36,24,36z"/>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C41.31,36.213,44,30.561,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
)

export default function AuthPage() {
    const router = useRouter();
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const auth = useAuth();
    const firestore = useFirestore();
    const defaultTab = searchParams.get('view') || 'signup';

    // Sign Up State
    const [signupEmail, setSignupEmail] = useState('');
    const [signupPassword, setSignupPassword] = useState('');
    const [signupConfirmPassword, setSignupConfirmPassword] = useState('');

    // Log In State
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    
    // Forgot Password State
    const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
    const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
    const [isSendingReset, setIsSendingReset] = useState(false);

    const [isSigningUp, setIsSigningUp] = useState(false);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [isGoogleAuthLoading, setIsGoogleAuthLoading] = useState(true); // Start true to handle initial redirect check
    
    const authBgImage = PlaceHolderImages.find(img => img.id === 'auth-background')?.imageUrl;


    useEffect(() => {
        const handleRedirectResult = async () => {
            if (!auth || !firestore) return;

            try {
                const result = await getRedirectResult(auth);
                if (result) {
                    const user = result.user;
                    const userDocRef = doc(firestore, 'users', user.uid);
                    const userDocSnap = await getDoc(userDocRef);

                    if (userDocSnap.exists()) {
                        // Returning user
                        toast({
                            title: 'Logged In!',
                            description: "Welcome back! We're glad to see you.",
                        });
                        router.push('/home');
                    } else {
                        // New user via Google
                        toast({
                            title: 'Account Created!',
                            description: "Let's get your profile set up.",
                        });
                        router.push('/onboarding');
                    }
                }
            } catch (error: any) {
                console.error("Google auth redirect error", error);
                let description = 'Could not sign in with Google. Please try again.';
                if (error.code === 'auth/account-exists-with-different-credential') {
                    description = 'An account with this email already exists using a different sign-in method.';
                } else {
                    description = error.message;
                }
                toast({
                    variant: 'destructive',
                    title: 'Google Sign-In Failed',
                    description: description,
                });
            } finally {
                setIsGoogleAuthLoading(false);
            }
        };

        if (auth && firestore) {
            handleRedirectResult();
        } else if (!auth || !firestore) {
            // If firebase is not ready, we are not loading for google auth
             setIsGoogleAuthLoading(false);
        }
    }, [auth, firestore, router, toast]);

    const handleGoogleAuth = async () => {
        const provider = new GoogleAuthProvider();
        setIsGoogleAuthLoading(true);
        // Use signInWithRedirect which is better for avoiding popup blockers.
        await signInWithRedirect(auth, provider);
    };

    const handleSignupSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (signupPassword !== signupConfirmPassword) {
            toast({
                variant: 'destructive',
                title: 'Passwords do not match',
                description: 'Please re-enter your password.',
            });
            return;
        }
        if (!signupEmail || !signupPassword) {
            toast({
                variant: 'destructive',
                title: 'Missing fields',
                description: 'Please fill in all fields to sign up.',
            });
            return;
        }
        
        setIsSigningUp(true);
        try {
            await createUserWithEmailAndPassword(auth, signupEmail, signupPassword);
            toast({
                title: 'Account Created!',
                description: "You're now being redirected to the onboarding.",
            });
            router.push('/onboarding');
        } catch (error: any) {
             toast({
                variant: 'destructive',
                title: 'Sign Up Failed',
                description: error.message,
            });
            setIsSigningUp(false);
        }
    };

    const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!loginEmail || !loginPassword) {
             toast({
                variant: 'destructive',
                title: 'Missing fields',
                description: 'Please enter your email and password.',
            });
            return;
        }
        
        setIsLoggingIn(true);
        try {
            const userCredential = await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
            const user = userCredential.user;
            const userDocRef = doc(firestore, 'users', user.uid);
            const userDocSnap = await getDoc(userDocRef);

            if(userDocSnap.exists()){
                toast({
                    title: 'Logged In!',
                    description: "Welcome back! We're glad to see you.",
                });
                router.push('/home');
            } else {
                 toast({
                    title: 'Onboarding Incomplete',
                    description: "Please complete your profile to continue.",
                });
                router.push('/onboarding');
            }

        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Login Failed',
                description: error.message,
            });
            setIsLoggingIn(false);
        }
    };
    
    const handleForgotPassword = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!forgotPasswordEmail) {
            toast({
                variant: 'destructive',
                title: 'Email required',
                description: 'Please enter your email address.',
            });
            return;
        }

        setIsSendingReset(true);
        try {
            await sendPasswordResetEmail(auth, forgotPasswordEmail);
            toast({
                title: 'Password Reset Email Sent',
                description: 'Check your inbox for a link to reset your password.',
            });
            setIsForgotPasswordOpen(false);
            setForgotPasswordEmail('');
        } catch (error: any) {
            let description = error.message;
            if (error.code === 'auth/user-not-found') {
                description = 'No account found with this email address.';
            }
            toast({
                variant: 'destructive',
                title: 'Reset Failed',
                description: description,
            });
        } finally {
            setIsSendingReset(false);
        }
    };

    return (
        <div className="relative min-h-screen font-sans">
             <div 
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{ backgroundImage: authBgImage ? `url(${authBgImage})` : '' }}
            />
            <div className="absolute inset-0 w-full h-full bg-black/75" />
            <div className="relative z-10 flex flex-col min-h-screen text-white">
                <header className="flex flex-col items-center justify-center text-center py-8 bg-transparent">
                    <JodawnLogo className="w-16 h-16" />
                    <h1 className="text-3xl font-bold text-white mt-2 tracking-wider">JODAWN</h1>
                </header>

                <main className="flex-1 flex items-center p-6">
                    <div className="max-w-sm w-full mx-auto">
                        <p className="text-center text-gray-200 mb-6 text-sm">
                            The First Ever Matrimonial App
                            <br />
                            For The Chakma Community
                        </p>

                        <Tabs defaultValue={defaultTab} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 bg-transparent mb-6 p-0">
                                <TabsTrigger value="signup" className="data-[state=active]:border-b-2 data-[state=active]:border-[#EF4444] data-[state=active]:text-white rounded-none bg-transparent text-gray-300 data-[state=active]:shadow-none pb-2 text-base">Sign Up</TabsTrigger>
                                <TabsTrigger value="login" className="data-[state=active]:border-b-2 data-[state=active]:border-[#EF4444] data-[state=active]:text-white rounded-none bg-transparent text-gray-300 data-[state=active]:shadow-none pb-2 text-base">Log In</TabsTrigger>
                            </TabsList>
                            <TabsContent value="signup">
                                <form className="grid gap-4" onSubmit={handleSignupSubmit}>
                                    <div className="grid gap-2">
                                        <Input id="email-signup" type="email" placeholder="Email" required className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="password-signup" placeholder="Password" required className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="confirm-password-signup" placeholder="Confirm Password" required className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400" value={signupConfirmPassword} onChange={(e) => setSignupConfirmPassword(e.target.value)} />
                                    </div>
                                    <div className="flex items-center justify-center my-2 text-sm text-gray-300">
                                        or sign up using
                                        <Button variant="ghost" size="icon" className="ml-2" type="button" onClick={handleGoogleAuth} disabled={isGoogleAuthLoading || isSigningUp || isLoggingIn}>
                                            {isGoogleAuthLoading ? <Loader2 className="animate-spin"/> : <GoogleIcon />}
                                        </Button>
                                    </div>
                                    <Button type="submit" className="w-full bg-[#EF4444] hover:bg-red-600 text-white h-12 rounded-lg text-base" disabled={isSigningUp || isLoggingIn || isGoogleAuthLoading}>
                                        {isSigningUp && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Create Account
                                    </Button>
                                    <div className="h-16 flex items-center justify-center">
                                        <p className="text-center text-xs text-gray-300 px-4">
                                            By signing up, you acknowledge that you have read, understood, and agree to be bound by our <Link href="/terms" className="underline">Terms of Service</Link> and <Link href="/privacy" className="underline">Privacy Policy</Link>.
                                        </p>
                                    </div>
                                </form>
                            </TabsContent>
                            <TabsContent value="login">
                               <form className="grid gap-4" onSubmit={handleLoginSubmit}>
                                    <div className="grid gap-2">
                                        <Input id="email-login" type="email" placeholder="Email" required className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                                    </div>
                                    <div className="grid gap-2">
                                        <PasswordInput id="password-login" placeholder="Password" required className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                                    </div>
                                    <div className="h-12" />
                                     <div className="flex items-center justify-center my-2 text-sm text-gray-300">
                                        or log in using
                                        <Button variant="ghost" size="icon" className="ml-2" type="button" onClick={handleGoogleAuth} disabled={isGoogleAuthLoading || isSigningUp || isLoggingIn}>
                                            {isGoogleAuthLoading ? <Loader2 className="animate-spin"/> : <GoogleIcon />}
                                        </Button>
                                    </div>
                                    <Button type="submit" className="w-full bg-[#EF4444] hover:bg-red-600 text-white h-12 rounded-lg text-base" disabled={isLoggingIn || isSigningUp || isGoogleAuthLoading}>
                                        {isLoggingIn && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Log In
                                    </Button>
                                    <div className="h-16 flex items-center justify-center">
                                        <Dialog open={isForgotPasswordOpen} onOpenChange={setIsForgotPasswordOpen}>
                                            <DialogTrigger asChild>
                                                <button className="underline text-gray-300 text-sm">
                                                    Forgot Password?
                                                </button>
                                            </DialogTrigger>
                                            <DialogContent className="sm:max-w-md bg-card/90 backdrop-blur-sm text-white border-gray-600">
                                                <DialogHeader>
                                                    <DialogTitle>Reset Password</DialogTitle>
                                                    <DialogDescription className="text-gray-300">
                                                        Enter your email address and we'll send you a link to reset your password.
                                                    </DialogDescription>
                                                </DialogHeader>
                                                <form onSubmit={handleForgotPassword}>
                                                    <div className="grid gap-4 py-4">
                                                        <div className="grid gap-2">
                                                            <Label htmlFor="email-forgot" className="sr-only">
                                                                Email
                                                            </Label>
                                                            <Input
                                                                id="email-forgot"
                                                                placeholder="name@example.com"
                                                                type="email"
                                                                required
                                                                value={forgotPasswordEmail}
                                                                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                                                                className="bg-black/20 backdrop-blur-sm border-gray-600 h-12 rounded-lg placeholder:text-gray-400"
                                                            />
                                                        </div>
                                                    </div>
                                                    <DialogFooter>
                                                        <Button type="submit" className="w-full bg-[#EF4444] hover:bg-red-600 text-white" disabled={isSendingReset}>
                                                            {isSendingReset && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                            Send Reset Link
                                                        </Button>
                                                    </DialogFooter>
                                                </form>
                                            </DialogContent>
                                        </Dialog>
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
