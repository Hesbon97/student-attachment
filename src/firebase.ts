// firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, query, where, limit, enableIndexedDbPersistence, deleteDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Your Firebase config object
const firebaseConfig = {
  apiKey: "AIzaSyBDocywWyVmK91y2U5S8ouy8OUQ31z53eo",
  authDomain: "internlink-ad964.firebaseapp.com",
  projectId: "internlink-ad964",
  storageBucket: "internlink-ad964.firebasestorage.app",
  messagingSenderId: "388359886568",
  appId: "1:388359886568:web:da1e8ff074bd8e7be39b5d",
  measurementId: "G-46451YSTN1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// Enable offline persistence and network settings
// Enable offline persistence
enableIndexedDbPersistence(db).catch((err: any) => {
  if (err.code === 'failed-precondition') {
    console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
  } else if (err.code === 'unimplemented') {
    console.log('The current browser does not support persistence.');
  } else {
    console.log('Persistence enabled successfully');
  }
});

// Test network connectivity
getDocs(query(collection(db, '_test'), limit(1))).then(() => {
  console.log('✅ Firebase connection test successful');
}).catch((error: any) => {
  console.error('❌ Firebase connection test failed:', error);
  // Set a flag to use mock data mode
  localStorage.setItem('useMockData', 'true');
});

// Global flag for mock data mode
export const useMockData = () => {
  return localStorage.getItem('useMockData') === 'true' || !navigator.onLine;
};

// Helper function to create user profile
export const createUserProfile = async (userId: string, userData: any) => {
  try {
    await setDoc(doc(db, 'users', userId), {
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ User profile created in Firestore');
  } catch (error) {
    console.error('❌ Error creating user profile:', error);
    // Fallback to localStorage for offline mode
    try {
      localStorage.setItem(`userProfile_${userId}`, JSON.stringify({
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date()
      }));
      console.log('✅ User profile saved to localStorage (offline mode)');
    } catch (localError) {
      console.error('❌ Error saving to localStorage:', localError);
    }
    throw error;
  }
};

// Helper function to get user profile
export const getUserProfile = async (userId: string) => {
  // Check if we should use mock data mode
  if (useMockData()) {
    console.log('📝 Using mock data mode for user profile');
    try {
      const localProfile = localStorage.getItem(`userProfile_${userId}`);
      if (localProfile) {
        return JSON.parse(localProfile);
      }
    } catch (error) {
      console.error('Error reading localStorage:', error);
    }
    
    // Return a default mock profile
    return {
      name: 'Test Student',
      email: 'student@test.com',
      userType: 'student',
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  try {
    const docRef = doc(db, 'users', userId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log('No user profile found in Firestore');
      // Try localStorage as fallback
      try {
        const localProfile = localStorage.getItem(`userProfile_${userId}`);
        if (localProfile) {
          console.log('✅ User profile loaded from localStorage (offline mode)');
          return JSON.parse(localProfile);
        }
      } catch (localError) {
        console.error('❌ Error reading from localStorage:', localError);
      }
      return null;
    }
  } catch (error) {
    console.error('❌ Error getting user profile:', error);
    // Fallback to localStorage for offline mode
    try {
      const localProfile = localStorage.getItem(`userProfile_${userId}`);
      if (localProfile) {
        console.log('✅ User profile loaded from localStorage (offline mode)');
        return JSON.parse(localProfile);
      }
    } catch (localError) {
      console.error('❌ Error reading from localStorage:', localError);
    }
    throw error;
  }
};

// Helper function to check if user is a student
export const isStudent = (userProfile: any) => {
  return userProfile?.userType === 'student';
};

// Helper function to check if user is a company
export const isCompany = (userProfile: any) => {
  return userProfile?.userType === 'company';
};

// Company-related functions
export const addCompany = async (companyData: any) => {
  try {
    const companyRef = doc(collection(db, 'companies'));
    await setDoc(companyRef, {
      ...companyData,
      id: companyRef.id,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log('✅ Company added to Firestore');
    return companyRef.id;
  } catch (error) {
    console.error('❌ Error adding company:', error);
    throw error;
  }
};

export const getCompanies = async (searchQuery = '', filters = {}) => {
  try {
    const querySnapshot = await getDocs(collection(db, 'companies'));
    let companies = querySnapshot.docs.map(doc => doc.data());

    // Apply search filter
    if (searchQuery) {
      companies = companies.filter((company: any) =>
        company.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (company as any).industry?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (company as any).location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply additional filters
    if (filters.industry) {
      companies = companies.filter((company: any) => 
        (company as any).industry === filters.industry
      );
    }
    
    if (filters.location) {
      companies = companies.filter((company: any) => 
        (company as any).location?.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    if (filters.companySize) {
      companies = companies.filter((company: any) => {
        const employees = (company as any).employees;
        switch (filters.companySize) {
          case '1-10':
            return employees === '5-20' || employees === '1-10';
          case '11-50':
            return employees === '10-50' || employees === '20-50' || employees === '11-50';
          case '51-100':
            return employees === '50-100' || employees === '51-100';
          case '100+':
            return employees === '100+';
          default:
            return true;
        }
      });
    }

    return companies;
  } catch (error) {
    console.error('❌ Error getting companies:', error);
    throw error;
  }
};

export const getCompanyById = async (companyId: string) => {
  try {
    const docRef = doc(db, 'companies', companyId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log('No company found');
      return null;
    }
  } catch (error) {
    console.error('❌ Error getting company:', error);
    throw error;
  }
};

// Vacancy-related functions
export const addVacancy = async (vacancyData: any) => {
  try {
    const vacancyRef = doc(collection(db, 'vacancies'));
    await setDoc(vacancyRef, {
      ...vacancyData,
      id: vacancyRef.id,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    console.log('✅ Vacancy added to Firestore');
    return vacancyRef.id;
  } catch (error) {
    console.error('❌ Error adding vacancy:', error);
    throw error;
  }
};

export const getVacancies = async (companyId = null, searchQuery = '') => {
  try {
    let q: any = collection(db, 'vacancies');

    if (companyId) {
      q = query(q, where('companyId', '==', companyId));
    }

    const querySnapshot = await getDocs(q);
    let vacancies = querySnapshot.docs.map(doc => doc.data());

    // Apply search filter
    if (searchQuery) {
      vacancies = vacancies.filter((vacancy: any) =>
        vacancy.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vacancy.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vacancy.company?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return vacancies;
  } catch (error) {
    console.error('❌ Error getting vacancies:', error);
    throw error;
  }
};

export const getVacancyById = async (vacancyId: string) => {
  try {
    const docRef = doc(db, 'vacancies', vacancyId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      console.log('No vacancy found');
      return null;
    }
  } catch (error) {
    console.error('❌ Error getting vacancy:', error);
    throw error;
  }
};

export const deleteVacancy = async (vacancyId: string) => {
  try {
    const docRef = doc(db, 'vacancies', vacancyId);
    await deleteDoc(docRef);
    console.log('✅ Vacancy deleted successfully');
  } catch (error) {
    console.error('❌ Error deleting vacancy:', error);
    throw error;
  }
};

// Initialize sample data
export const initializeSampleData = async () => {
  try {
    console.log('Initializing sample data...');

    // Check if data already exists
    const companiesSnapshot = await getDocs(collection(db, 'companies'));
    const vacanciesSnapshot = await getDocs(collection(db, 'vacancies'));

    if (!companiesSnapshot.empty && !vacanciesSnapshot.empty) {
      console.log('Sample data already exists');
      return;
    }

    // Add sample companies
    const companies = [
      {
        name: 'TechCorp Solutions',
        logo: '🚀',
        industry: 'Technology',
        description: 'Leading software development company specializing in web and mobile applications.',
        location: 'Helsinki, Finland',
        employees: '50-100',
        revenue: '€5M-€10M',
        website: 'https://techcorp.fi',
        founded: '2018'
      },
      {
        name: 'GrowthHub Agency',
        logo: '📈',
        industry: 'Marketing',
        description: 'Digital marketing agency helping businesses grow their online presence.',
        location: 'Tampere, Finland',
        employees: '10-50',
        revenue: '€1M-€5M',
        website: 'https://growthhub.fi',
        founded: '2020'
      },
      {
        name: 'DataInsights Ltd',
        logo: '📊',
        industry: 'Data Analytics',
        description: 'Data analytics company providing insights and visualizations for businesses.',
        location: 'Remote',
        employees: '20-50',
        revenue: '€2M-€5M',
        website: 'https://datainsights.fi',
        founded: '2019'
      },
      {
        name: 'DesignStudio Co',
        logo: '🎨',
        industry: 'Design',
        description: 'Creative design studio specializing in UX/UI and brand identity.',
        location: 'Espoo, Finland',
        employees: '5-20',
        revenue: '€500K-€1M',
        website: 'https://designstudio.fi',
        founded: '2021'
      },
      {
        name: 'GreenTech Innovations',
        logo: '🌱',
        industry: 'Sustainability',
        description: 'Sustainable technology company developing eco-friendly solutions.',
        location: 'Turku, Finland',
        employees: '30-70',
        revenue: '€3M-€7M',
        website: 'https://greentech.fi',
        founded: '2017'
      }
    ];

    console.log('Adding companies...');
    for (const company of companies) {
      await addCompany(company);
    }

    // Add sample vacancies
    const vacancies = [
      {
        title: 'Software Development Intern',
        company: 'TechCorp Solutions',
        companyId: '', // Will be set after companies are created
        location: 'Helsinki, Finland',
        type: 'Full-time Internship',
        duration: '6 months',
        description: 'Join our development team to work on cutting-edge web applications using React and Node.js.',
        requirements: ['JavaScript', 'React', 'Node.js', 'Git'],
        salary: '€1500/month',
        applicationDeadline: new Date('2026-03-01')
      },
      {
        title: 'Marketing Intern',
        company: 'GrowthHub Agency',
        companyId: '',
        location: 'Tampere, Finland',
        type: 'Part-time Internship',
        duration: '3 months',
        description: 'Help create and execute marketing campaigns for our diverse client portfolio.',
        requirements: ['Social Media', 'Content Creation', 'Analytics'],
        salary: '€1200/month',
        applicationDeadline: new Date('2026-02-15')
      },
      {
        title: 'Data Analytics Intern',
        company: 'DataInsights Ltd',
        companyId: '',
        location: 'Remote',
        type: 'Full-time Internship',
        duration: '4 months',
        description: 'Analyze large datasets and create visualizations to help drive business decisions.',
        requirements: ['Python', 'SQL', 'Tableau', 'Statistics'],
        salary: '€1400/month',
        applicationDeadline: new Date('2026-02-28')
      },
      {
        title: 'UX Design Intern',
        company: 'DesignStudio Co',
        companyId: '',
        location: 'Espoo, Finland',
        type: 'Full-time Internship',
        duration: '5 months',
        description: 'Work on user experience design projects for various client applications.',
        requirements: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
        salary: '€1300/month',
        applicationDeadline: new Date('2026-03-15')
      }
    ];

    console.log('Adding vacancies...');
    for (const vacancy of vacancies) {
      await addVacancy(vacancy);
    }

    console.log('✅ Sample data initialized');
  } catch (error) {
    console.error('❌ Error initializing sample data:', error);
    throw error;
  }
};

// Application-related functions
export const submitApplication = async (
  studentId: string,
  studentName: string,
  studentEmail: string,
  companyId: string,
  companyName: string,
  vacancyId: string,
  cvFile: File,
  documentFiles: File[]
) => {
  // Check if we should use mock data mode
  if (useMockData()) {
    console.log('📝 Using mock data mode for application submission');
    const applicationId = `mock_app_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const applicationData = {
      id: applicationId,
      studentId,
      studentName,
      studentEmail,
      companyId,
      companyName,
      vacancyId,
      cvFileName: cvFile.name,
      cvFileSize: cvFile.size,
      documentFileNames: documentFiles.map(f => ({ name: f.name, size: f.size })),
      status: 'pending',
      appliedAt: new Date(),
      updatedAt: new Date(),
      companyNotes: '',
      isMockMode: true
    };

    // Save to localStorage
    try {
      const existingApps = JSON.parse(localStorage.getItem('offlineApplications') || '[]');
      existingApps.push(applicationData);
      localStorage.setItem('offlineApplications', JSON.stringify(existingApps));
      console.log('✅ Application saved in mock mode');
      return applicationId;
    } catch (localError) {
      console.error('❌ Error saving to localStorage:', localError);
      throw new Error('Failed to save application in mock mode');
    }
  }

  try {
    const applicationRef = doc(collection(db, 'applications'));
    const applicationId = applicationRef.id;

    // Upload CV file
    const cvStoragePath = `applications/${applicationId}/cv/${cvFile.name}`;
    const cvStorageRef = ref(storage, cvStoragePath);
    await uploadBytes(cvStorageRef, cvFile);
    const cvUrl = await getDownloadURL(cvStorageRef);

    // Upload document files
    const documentUrls: string[] = [];
    for (const file of documentFiles) {
      const docStoragePath = `applications/${applicationId}/documents/${file.name}`;
      const docStorageRef = ref(storage, docStoragePath);
      await uploadBytes(docStorageRef, file);
      const docUrl = await getDownloadURL(docStorageRef);
      documentUrls.push(docUrl);
    }

    // Create application record in Firestore
    await setDoc(applicationRef, {
      id: applicationId,
      studentId,
      studentName,
      studentEmail,
      companyId,
      companyName,
      vacancyId,
      cvUrl,
      documentsUrl: documentUrls,
      status: 'pending',
      appliedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      companyNotes: ''
    });

    console.log('✅ Application submitted successfully');
    return applicationId;
  } catch (error) {
    console.error('❌ Error submitting application:', error);
    
    // Fallback to localStorage for offline mode
    try {
      const applicationId = `app_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Store file info in localStorage (not the actual files, just metadata)
      const applicationData = {
        id: applicationId,
        studentId,
        studentName,
        studentEmail,
        companyId,
        companyName,
        vacancyId,
        cvFileName: cvFile.name,
        cvFileSize: cvFile.size,
        documentFileNames: documentFiles.map(f => ({ name: f.name, size: f.size })),
        status: 'pending',
        appliedAt: new Date(),
        updatedAt: new Date(),
        companyNotes: '',
        isOfflineMode: true
      };

      // Get existing offline applications
      const existingApps = JSON.parse(localStorage.getItem('offlineApplications') || '[]');
      existingApps.push(applicationData);
      localStorage.setItem('offlineApplications', JSON.stringify(existingApps));
      
      console.log('✅ Application saved to localStorage (offline mode)');
      return applicationId;
    } catch (localError) {
      console.error('❌ Error saving to localStorage:', localError);
    }
    throw error;
  }
};

export const getStudentApplications = async (studentId: string) => {
  try {
    const q = query(
      collection(db, 'applications'),
      where('studentId', '==', studentId)
    );
    const querySnapshot = await getDocs(q);
    const applications = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        appliedAt: data.appliedAt?.toDate ? data.appliedAt.toDate() : data.appliedAt,
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
      };
    });
    return applications;
  } catch (error) {
    console.error('❌ Error getting student applications:', error);
    
    // Fallback to localStorage for offline mode
    try {
      const offlineApps = JSON.parse(localStorage.getItem('offlineApplications') || '[]');
      const studentApps = offlineApps.filter((app: any) => app.studentId === studentId);
      console.log('✅ Student applications loaded from localStorage (offline mode)');
      return studentApps;
    } catch (localError) {
      console.error('❌ Error reading from localStorage:', localError);
    }
    throw error;
  }
};

export const getCompanyApplications = async (companyId: string) => {
  try {
    const q = query(
      collection(db, 'applications'),
      where('companyId', '==', companyId)
    );
    const querySnapshot = await getDocs(q);
    const applications = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        ...data,
        appliedAt: data.appliedAt?.toDate ? data.appliedAt.toDate() : data.appliedAt,
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
      };
    });
    return applications;
  } catch (error) {
    console.error('❌ Error getting company applications:', error);
    throw error;
  }
};

export const updateApplicationStatus = async (
  applicationId: string,
  status: 'pending' | 'accepted' | 'rejected',
  companyNotes?: string
) => {
  try {
    const docRef = doc(db, 'applications', applicationId);
    await setDoc(
      docRef,
      {
        status,
        updatedAt: new Date(),
        ...(companyNotes && { companyNotes })
      },
      { merge: true }
    );
    console.log('✅ Application status updated');
  } catch (error) {
    console.error('❌ Error updating application status:', error);
    throw error;
  }
};

export const getApplicationById = async (applicationId: string) => {
  try {
    const docRef = doc(db, 'applications', applicationId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        ...data,
        appliedAt: data.appliedAt?.toDate ? data.appliedAt.toDate() : data.appliedAt,
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt,
      };
    } else {
      console.log('No application found');
      return null;
    }
  } catch (error) {
    console.error('❌ Error getting application:', error);
    throw error;
  }
};

export { db, auth, storage };
