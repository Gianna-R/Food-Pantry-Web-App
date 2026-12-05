import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import LoginAccount from "./Components/Login Account/LoginAccount.jsx";
import GeneralAccount from "./Components/General Account/GeneralAccount.jsx";
import PantryRole from "./Components/Pantry Role/PantryRole.jsx";
import VolunteerForm from "./Components/Volunteer Form/VolunteerForm.jsx";
import VolunteerPage from "./Components/Volunteer Central/VolunteerPage.jsx";
import "./App.css";

// Gianna - import Supabase and useEffect and useState
import { useEffect, useState } from "react";
import supabase from "./SupabaseClient.js";

function App() {

// Gianna - session tracking using Supabase
// track the signed-in session and initial loading state
const [session, setSession] = useState(null);
const [authLoading, setAuthLoading] = useState(true);

// Gianna - membership state refresh after account created
const [membershipRefresh, setMembershipRefresh] = useState(0);

function refreshMembership() {
    setMembership(null);
    setMembershipRefresh((current) => current + 1);
}

// Gianna - track which account's membership has been checked
const [membership, setMembership] = useState(null);
const [membershipError, setMembershipError] = useState("");

    // Gianna - receive the initial session and later login, logout, and token changes
    useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (_event, currentSession) => {
            setSession(currentSession);
            setAuthLoading(false);
        }
    );

    // Gianna - stop listening when component is removed
    return () => subscription.unsubscribe();
}, []);

// Gianna - check if the signed-in user is a volunteer
const userId = session?.user.id;

useEffect(() => {
    let cancelled = false;

    setMembership(null);
    setMembershipError("");

    if (!userId) return;

    async function checkMembership() {
        try {
            // Gianna - RLS must allow this user to read their own volunteer record.
            const { data, error } = await supabase
                .from("Volunteers")
                .select("id")
                .eq("auth_user_id", userId)
                .maybeSingle();

            if (error) throw error;

            if (!cancelled) {
                setMembership({
                    userId,
                    isVolunteer: data !== null
                });
            }
        } catch {
            if (!cancelled) {
                setMembershipError(
                    "Unable to load your account. Please refresh to try again."
                );
            }
        }
    }

    checkMembership();

    // Ignore results if the user changes or the component is removed.
    return () => {
        cancelled = true;
    };
}, [userId, membershipRefresh]);

// Gianna - wait for Supabase to restore the session before choosing a page
if (authLoading) {
    return <p role="status">Checking your login...</p>;
}

if (session && membershipError) {
    return <p role="alert">{membershipError}</p>;
}

if (session && membership?.userId !== userId) {
    return <p role="status">Loading your account...</p>;
}

// Choose the destination after membership has been checked.
const isVolunteer = membership?.isVolunteer === true;
const homePath = isVolunteer ? "/volunteercentral" : "/roles";

// Gianna - render the router with the routes
 return(
  <BrowserRouter>
  <Routes>
    <Route
        path="/"
        element={<Navigate to={session ? homePath : "/login"} replace />}
    />

    <Route
        path="/login"
        element={
            session
                ? <Navigate to={homePath} replace />
                : <LoginAccount />
        }
    />

    <Route path="/signup" element={<GeneralAccount />} />

    <Route
        path="/roles"
        element={
            !session
                ? <Navigate to="/login" replace />
                : isVolunteer
                    ? <Navigate to="/volunteercentral" replace />
                    : <PantryRole />
        }
    />

    <Route
        path="/volunteerform"
        element={
            !session
                ? <Navigate to="/login" replace />
                : isVolunteer
                    ? <Navigate to="/volunteercentral" replace />
                    : <VolunteerForm onContinue={refreshMembership} />
        }
    />

    <Route
        path="/volunteercentral"
        element={
            !session
                ? <Navigate to="/login" replace />
                : isVolunteer
                    ? <VolunteerPage />
                    : <Navigate to="/roles" replace />
        }
    />
</Routes>
  </BrowserRouter>
 );
}

export default App;