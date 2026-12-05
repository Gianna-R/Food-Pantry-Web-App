// put in components folder
// Entire file is new 
import { useState } from "react";
import supabase from "../SupabaseClient";

export default function LogoutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      // Gianna - sign out of this browser session
      const { error } = await supabase.auth.signOut({
        // Gianna - local sign out this session while keeping this users other sessions active
        scope: "local",
      });

      if (error) throw error;

      // Gianna - authentication listener handles the redirect
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <div className="logout-control">
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>

      {logoutError && <p role="alert">{logoutError}</p>}
    </div>
  );
}