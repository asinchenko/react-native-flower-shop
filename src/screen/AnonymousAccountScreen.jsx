import { useAtom } from "jotai";
import React from "react";
import { isAuthenticatedAtom } from "../context/authAtoms";

const AuthenticationScreen = () => {
  const [isAuthenticated, setIsAuthenticated] = useAtom(isAuthenticatedAtom);

  const handleLogin = () => {
    // Mock login process
    setIsAuthenticated(true);
    console.log("User logged in!");
  };

  const handleLogout = () => {
    // Mock logout process
    setIsAuthenticated(false);
    console.log("User logged out!");
  };

  return (
    <div style={styles.container}>
      {isAuthenticated ? (
        <>
          <h1>Welcome Back!</h1>
          <button style={styles.button} onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <h1>Please Log In</h1>
          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f5f5f5",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "5px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    marginTop: "20px",
  },
};

export default AuthenticationScreen;
