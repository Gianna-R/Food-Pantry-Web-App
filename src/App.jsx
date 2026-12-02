import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginAccount from "./Components/Login Account/LoginAccount.jsx";
import GeneralAccount from "./Components/General Account/GeneralAccount.jsx";
import PantryRole from "./Components/Pantry Role/PantryRole.jsx";
import VolunteerForm from "./Components/Volunteer Form/VolunteerForm.jsx";
import VolunteerPage from "./Components/Volunteer Central/VolunteerPage.jsx";
import "./App.css";

//Importing the supabase, useeffect, and usestate.
import { useEffect, useState } from "react";
import supabase from "./supabase/SupabaseClient.js";

function App() {
  //Session tracking utilizing Supabase
  //tracking the signed-in session and intial state
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [membership, setMembership] = useState(null);
  const [membershipError, setMembershipError] = useState(null);
  
  //Receiving the intial sessions later logins, logout, and token changes.
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
      setAuthLoading(false);
    });
    //When the componenet is removed stop listening on the current session changes.
    return () => subscription.unsubscribe();
  }, []);
  const userId = session?.user?.id;
  useEffect(() => {
    let cancelled = false;
    setMembershipError(null);
    setMembershipError("");

    if (!userId) return;

    async function checkMembership() {
      try {
        const { data, error } = await supbase
          .from("Volunteers")
          .select("id")
          .eq("auth_user_id", userId)
          .maybeSingle();

        if (error) throw error;
        if (!cancelled) {
          setMembership({
            userId,
            isVolunteer: data !== null,
          });
        }
      } catch {
        if (!cancelled) {
          setMembershipError(
            "Unable to load your account.Please refresh to try again.",
          );
        }
      }
    }
    checkMembership();

    // Ignore if the component is removed, or if the user changes membership
    return () => {
      cancelled = true;
    };
  }, [userId]);

  //Waiting for Supabase to restore the session before navigating to the appropriate page. 
  if (authLoading) {
    return <p role="status">Checking your login...</p>;
  }
  if (session && membershipError) {
    return <p role="alert">{membershipError}</p>;
  }
  if (session && membership?.userId !== userId) {
    return <p role="status">Loading your account...</p>;
  }

  //Choose page to navigate to when the membership has been checked.
  const isVolunteer = membership?.isVolunteer === true;
  const homePath = isVolunteer ? "/volunteercentral" : "/roles";
  
  //Rendering the appropriate page based on the user's session and membership status.
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to={session ? homePath : "/login"} replace />}
        />
        <Route
          path="/login"
          element={
            session ? <Navigate to={homePath} replace /> : <LoginAccount />
          }
        />
        <Route path="/signup" element={<GeneralAccount />} />
        <Route
          path="/roles"
          element={!session ? <Navigate to="/login" replace /> : <PantryRole />}
        />
        <Route
          path="/volunteerform"
          element={
            !session ? (
              <Navigate to="/login" replace />
            ) : isVolunteer ? (
              <Navigate to="/volunteercentral" replace />
            ) : (
              <PantryRole />
            )
          }
        />
        <Route
          path="/volunteerform"
          element={
            !session ? (
              <Navigate to="/login" replace />
            ) : isVolunteer ? (
              <Navigate to="/volunteercentral" replace />
            ) : (
              <VolunteerForm />
            )
          }
        />
        <Route
          path="/volunteercentral"
          element={
            !session ? (
              <Navigate to="/login" replace />
            ) : !isVolunteer ? (
              <VolunteerPage />
            ) : (
              <Navigate to="roles" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
