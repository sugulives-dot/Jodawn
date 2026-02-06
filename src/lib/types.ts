export type User = {
  uid: string;
  name: string;
  email: string;
  age: number;
  dob: Date | string;
  gender: 'Male' | 'Female';
  interestedIn: 'Male' | 'Female';
  photos: string[];
  isPhotoVerified: boolean;
  maritalStatus: string;
  community: string;
  clanGoza: string;
  religion: string;
  heightCm: number;
  locationCountry: string;
  locationState: string;
  highestQualification: string;
  employmentStatus: string;
  industry: string;
  annualIncome: string;
  familyType: string;
  familyValues: string;
  fatherOccupation: string;
  motherOccupation: string;
  siblingsCount: number;
  bio: string;
  interests: string[];
  lastActive: Date | string;
  interestsSent: string[];
  matches: string[];
  blockedUsers?: string[];
  reportCount?: number;
  disabled?: boolean;
  membershipStatus?: 'free' | 'free (trial period)' | 'bronze' | 'silver' | 'gold';
  userType?: 'user' | 'moderator' | 'admin';
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

export type ChatMessage = {
  id?: string;
  senderId: string;
  text: string;
  timestamp: any; // Firestore ServerTimestamp
};

export type Chat = {
  id: string;
  participants: string[];
  lastMessage?: ChatMessage;
  unreadCounts?: { [key: string]: number };
};
