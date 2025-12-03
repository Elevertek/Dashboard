import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile,
    User,
    UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export interface UserData {
    uid: string;
    email: string;
    name: string;
    role: 'student' | 'instructor' | 'admin';
    createdAt: Date;
}

/**
 * Register a new user with email and password
 */
export const registerUser = async (
    name: string,
    email: string,
    password: string,
    role: 'student' | 'instructor' | 'admin' = 'student'
): Promise<UserCredential> => {
    try {
        console.log('Step 1: Creating user with email and password...');
        // Create user with email and password
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        console.log('Step 2: User created successfully:', user.uid);

        // Update user profile with name
        console.log('Step 3: Updating user profile...');
        await updateProfile(user, {
            displayName: name,
        });
        console.log('Step 4: Profile updated successfully');

        // Create user document in Firestore (optional - won't block if it fails)
        console.log('Step 5: Creating user document in Firestore...');
        const userData: UserData = {
            uid: user.uid,
            email: user.email!,
            name: name,
            role: role,
            createdAt: new Date(),
        };

        try {
            // Add timeout to prevent hanging
            const firestorePromise = setDoc(doc(db, 'users', user.uid), userData);
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Firestore timeout')), 5000)
            );

            await Promise.race([firestorePromise, timeoutPromise]);
            console.log('Step 6: User document created successfully');
        } catch (firestoreError: any) {
            console.warn('Firestore write failed (non-critical):', firestoreError.message);
            console.warn('User can still login, but profile data may not be saved');
        }

        return userCredential;
    } catch (error: any) {
        console.error('Error registering user:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        throw new Error(error.message || 'Failed to register user');
    }
};

/**
 * Sign in user with email and password
 */
export const loginUser = async (
    email: string,
    password: string
): Promise<UserCredential> => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential;
    } catch (error: any) {
        console.error('Error logging in:', error);
        throw new Error(error.message || 'Failed to login');
    }
};

/**
 * Sign out current user
 */
export const logoutUser = async (): Promise<void> => {
    try {
        await signOut(auth);
    } catch (error: any) {
        console.error('Error logging out:', error);
        throw new Error(error.message || 'Failed to logout');
    }
};

/**
 * Send password reset email
 */
export const resetPassword = async (email: string): Promise<void> => {
    try {
        await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
        console.error('Error sending password reset email:', error);
        throw new Error(error.message || 'Failed to send password reset email');
    }
};

/**
 * Get user data from Firestore
 */
export const getUserData = async (uid: string): Promise<UserData | null> => {
    try {
        const userDoc = await getDoc(doc(db, 'users', uid));
        if (userDoc.exists()) {
            return userDoc.data() as UserData;
        }
        return null;
    } catch (error: any) {
        console.error('Error getting user data:', error);
        throw new Error(error.message || 'Failed to get user data');
    }
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = (): User | null => {
    return auth.currentUser;
};
