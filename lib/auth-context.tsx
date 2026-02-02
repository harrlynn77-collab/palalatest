"use client"

import React, { createContext, useContext, useEffect, useState } from "react";
import {
    User,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import { useRouter } from "next/navigation";

interface UserProfile {
    uid: string;
    email: string;
    role: "admin" | "hr" | "production" | "accounts";
    name: string;
    department?: string;
}

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
    login: (email: string, pass: string) => Promise<void>;
    signup: (email: string, pass: string, name: string, role: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                // Fetch user profile from Firestore
                const docRef = doc(db, "users", currentUser.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setUserProfile(docSnap.data() as UserProfile);
                }
            } else {
                setUserProfile(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email: string, pass: string) => {
        await signInWithEmailAndPassword(auth, email, pass);
        router.push("/dashboard");
    };

    const signup = async (email: string, pass: string, name: string, role: string) => {
        try {
            console.log("Starting signup process...");
            const res = await createUserWithEmailAndPassword(auth, email, pass);
            console.log("User created successfully:", res.user.uid);

            // Create user profile in Firestore
            await setDoc(doc(db, "users", res.user.uid), {
                uid: res.user.uid,
                email,
                name,
                role,
                createdAt: new Date().toISOString()
            });
            console.log("User profile created in Firestore");

            router.push("/dashboard");
        } catch (error: any) {
            console.error("Signup error details:", error);
            console.error("Error code:", error.code);
            console.error("Error message:", error.message);
            throw error;
        }
    };

    const logout = async () => {
        await signOut(auth);
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, userProfile, loading, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
