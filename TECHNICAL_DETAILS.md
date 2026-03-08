# Technical Implementation Details

## Files Modified/Created

### Modified Files:
1. **src/components/StudentLoginModal.tsx**
   - Added `toast` import from 'sonner'
   - Added `onLoginSuccess` callback prop
   - Replaced `alert()` with `toast.success()` and `toast.error()`
   - Added setTimeout callback after successful login/registration

2. **src/components/HomePage.tsx**
   - Updated StudentLoginModal instantiation to include `onLoginSuccess` callback
   - Callback clears search results and query on login

3. **src/components/CompanyDetail.tsx**
   - Added `useState` for application modal and state management
   - Added `useEffect` to load applications on mount
   - Added logic to check if student has already applied
   - Added "Apply Now" button (student-only)
   - Added ApplicationStatus display
   - Imported ApplicationUploadModal component

4. **src/firebase.ts**
   - Added Firebase Storage import and initialization
   - Added 5 new application-related functions
   - Functions handle file upload, application creation, and status management

5. **src/App.tsx**
   - Added Sonner Toaster component for global notifications
   - Positioned at top-right of screen

6. **src/types/index.ts**
   - Added Application interface with full type definitions

### Created Files:
1. **src/components/ApplicationUploadModal.tsx** (NEW)
   - Modal for CV and document upload
   - File validation and feedback
   - Submit handler with Firebase integration
   - Toast notifications for user feedback

2. **src/components/ApplicationStatus.tsx** (NEW)
   - Displays application status with icons
   - Shows pending, accepted, or rejected state
   - Optional company notes display
   - Color-coded by status

3. **IMPLEMENTATION_SUMMARY.md** (NEW)
   - High-level overview of features

4. **FEATURE_GUIDE.md** (NEW)
   - User-facing feature documentation

5. **TECHNICAL_DETAILS.md** (NEW - this file)
   - Developer reference

---

## Code Examples

### Using Toast Notifications:
```typescript
import { toast } from 'sonner';

// Success
toast.success('Application submitted successfully!');

// Error
toast.error('Failed to submit application');

// Info
toast.info('Processing your request...');

// Custom duration (milliseconds)
toast.success('Message', { duration: 3000 });
```

### Submitting an Application:
```typescript
import { submitApplication } from '../firebase';

const applicationId = await submitApplication(
  user.uid,
  userProfile.name,
  user.email,
  company.id,
  company.name,
  cvFile,
  documentFilesArray
);

// Returns application ID on success
// Throws error on failure
```

### Getting Student Applications:
```typescript
import { getStudentApplications } from '../firebase';

const applications = await getStudentApplications(studentId);
// Returns array of Application objects
// Automatically converts Firestore timestamps to Date objects
```

### Updating Application Status:
```typescript
import { updateApplicationStatus } from '../firebase';

await updateApplicationStatus(
  applicationId,
  'accepted', // or 'rejected'
  'Great fit for our team!' // optional notes
);
```

---

## Firebase Structure

### Firestore Collections:

**1. `users`** (existing)
```
- uid
- name
- email
- userType: 'student' | 'company'
- createdAt
- updatedAt
```

**2. `companies`** (existing)
```
- id
- name
- logo
- industry
- description
- location
- employees
- revenue
- website
- founded
```

**3. `applications`** (NEW)
```
- id
- studentId → links to users collection
- studentName
- studentEmail
- companyId → links to companies collection
- companyName
- cvUrl → Firebase Storage URL
- documentsUrl[] → array of Firebase Storage URLs
- status: 'pending' | 'accepted' | 'rejected'
- appliedAt (Timestamp)
- updatedAt (Timestamp)
- companyNotes: string (optional)
```

### Firebase Storage:
```
gs://internlink-ad964.firebasestorage.app/
└── applications/
    └── {applicationId}/
        ├── cv/
        │   └── resume.pdf
        └── documents/
            ├── cover_letter.pdf
            ├── certificate.pdf
            └── portfolio_link.txt
```

---

## State Management

### CompanyDetail Component State:
```typescript
const [showApplicationModal, setShowApplicationModal] = useState(false);
const [applications, setApplications] = useState<Application[]>([]);
const [loadingApplications, setLoadingApplications] = useState(false);
const [hasApplied, setHasApplied] = useState(false);
const [currentApplication, setCurrentApplication] = useState<Application | null>(null);
```

### ApplicationUploadModal Component State:
```typescript
const [cvFile, setCvFile] = useState<File | null>(null);
const [documentsFiles, setDocumentsFiles] = useState<File[]>([]);
const [uploading, setUploading] = useState(false);
```

---

## Error Handling

### In ApplicationUploadModal:
```typescript
- File validation (required checks)
- File size limits (enforced by input max)
- File type validation (accept attribute)
- Try-catch with proper error messages
- Toast notifications for all errors
```

### In Firebase Functions:
```typescript
- Try-catch blocks on all async operations
- Console logging for debugging
- Error re-throwing for caller handling
- Type conversions for Firestore timestamps
```

### In CompanyDetail:
```typescript
- Disabled button state while loading
- Error catching during application fetch
- Graceful fallback if data missing
```

---

## Security Considerations

### Current Implementation:
✅ Firebase Authentication required to submit applications
✅ Only students can submit applications (type check)
✅ Student ID embedded in application (prevents tampering)
✅ Files stored in user-organized structure in Storage
✅ Firestore rules should restrict access (not yet implemented)

### Recommended Future Improvements:
- Firestore security rules to restrict access by user role
- File size validation on backend
- File type validation on backend
- Rate limiting on application submissions
- Virus scanning for uploaded files
- Encryption for sensitive documents

---

## Performance Considerations

### Current:
- Applications loaded on component mount (one query per user)
- Files uploaded serially (not parallel)
- No pagination for large application lists

### Recommendations:
- Implement pagination for application lists
- Parallel file uploads with Promise.all()
- Cache applications in context or Redux
- Lazy load full application details
- Archive old applications separately

---

## Testing Scenarios

### Scenario 1: New Student Registration
```
1. Fill registration form
2. Submit → Firebase creates user + profile
3. Toast shows "Account created successfully!"
4. Modal closes
5. Callback fires → clears search
6. User sees dashboard
```

### Scenario 2: Apply to Company
```
1. Search for company
2. Click company card
3. Modal opens with company details
4. Button shows "Apply Now"
5. Click "Apply Now"
6. ApplicationUploadModal appears
7. Select CV and documents
8. Click "Submit Application"
9. Files upload to Storage
10. Application record created in Firestore
11. Toast: "Application submitted successfully!"
12. Modal closes
13. Status shows "Pending" in company detail
```

### Scenario 3: Multiple Applications
```
1. Student applies to Company A
2. Company A shows "Already Applied" button
3. Student searches and finds Company B
4. Company B shows "Apply Now" button (not yet applied)
5. Student applies to Company B
6. Can view both applications in their history
```

---

## Troubleshooting

### Issue: "Module has no exported member"
- Solution: Ensure function is exported in firebase.ts
- Check: `export const functionName = async (...) => { ... }`

### Issue: Toast notifications not appearing
- Solution: Ensure Toaster component in App.tsx
- Check: `<Toaster position="top-right" />`

### Issue: Files not uploading
- Solution: Check Firebase Storage rules
- Check: User has write permissions to `/applications/` path
- Check: File size within limits

### Issue: Application status not showing
- Solution: Ensure application loaded in useEffect
- Check: Student has actually applied (hasApplied = true)
- Check: currentApplication not null

---

## Future Enhancement Ideas

1. **Bulk Operations**
   - Accept/reject multiple applications at once
   - Export applications to CSV

2. **Advanced Filtering**
   - Filter applications by status
   - Search applications by student name/email
   - Date range filtering

3. **Notifications**
   - Email when application submitted
   - Email when status changes
   - In-app notifications

4. **Analytics**
   - Application funnel analysis
   - Time to hire metrics
   - Popular positions

5. **Integration**
   - Calendar integration for interviews
   - Video interview support
   - Background check API

6. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

7. **Internationalization**
   - Multi-language support
   - Multi-currency support

8. **Accessibility**
   - WCAG 2.1 AA compliance
   - Screen reader optimization
   - Keyboard navigation improvements
