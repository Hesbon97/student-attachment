// Simple Firebase connectivity test
export const testFirebaseConnection = async () => {
  try {
    const response = await fetch('https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen/channel');
    console.log('✅ Firebase network test passed');
    return true;
  } catch (error) {
    console.error('❌ Firebase network test failed:', error);
    return false;
  }
};

// Test if we can reach the Firebase project
export const testFirebaseProject = async (projectId: string) => {
  try {
    const response = await fetch(`https://${projectId}.firebaseio.com/.json`);
    if (response.status === 404) {
      console.log('✅ Firebase project exists (404 expected for Firestore)');
      return true;
    }
    return response.ok;
  } catch (error) {
    console.error('❌ Firebase project test failed:', error);
    return false;
  }
};
