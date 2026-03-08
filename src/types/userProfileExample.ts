// Example usage of user profile differentiation
import { useState, useEffect } from 'react';
import { getUserProfile, isStudent, isCompany } from '../firebase';
import { auth } from '../firebase';
import { DocumentData } from 'firebase/firestore';

// Example function to check user type after login
export const checkUserType = async () => {
  const user = auth.currentUser;
  if (!user) return null;

  try {
    const profile = await getUserProfile(user.uid);

    if (profile && isStudent(profile)) {
      console.log('This is a student:', profile.name);
      // Show student-specific UI/features
      return 'student';
    } else if (profile && isCompany(profile)) {
      console.log('This is a company:', profile.companyName);
      // Show company-specific UI/features
      return 'company';
    } else {
      console.log('Unknown user type');
      return 'unknown';
    }
  } catch (error) {
    console.error('Error checking user type:', error);
    return null;
  }
};

// Example React hook to get current user profile
export const useUserProfile = () => {
  const [profile, setProfile] = useState<DocumentData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const userProfile = await getUserProfile(user.uid);
          setProfile(userProfile);
        } catch (error) {
          console.error('Error fetching user profile:', error);
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return {
    profile,
    loading,
    isStudent: isStudent(profile),
    isCompany: isCompany(profile)
  };
};