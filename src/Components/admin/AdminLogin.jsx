
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const styles = {
    container: {
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#131415",
      padding: "20px",
      boxSizing: "border-box",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },

    form: {
      width: "100%",
      maxWidth: "380px",
      padding: "32px",
      backgroundColor: "#0e0c0c",
      border: "1px solid #000000",
      borderRadius: "12px",
      boxSizing: "border-box",
      boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    },

    heading: {
      fontSize: "24px",
      fontWeight: "600",
      color: "#1f2328",
      margin: "0 0 25px",
      textAlign: "center",
    },

    field: {
      marginBottom: "18px",
    },

    label: {
      display: "block",
      fontSize: "14px",
      fontWeight: "500",
      color: "#1f2328",
      marginBottom: "7px",
    },

    input: {
      width: "100%",
      height: "40px",
      padding: "8px 12px",
      border: "1px solid #d1d9e0",
      borderRadius: "6px",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
      backgroundColor: "#141414",
      color: "#1f2328",
    },

    inputError: {
      border: "1px solid #cf222e",
      boxShadow: "0 0 0 2px rgba(207,34,46,0.1)",
    },

    errorText: {
      color: "#cf222e",
      fontSize: "12px",
      marginTop: "5px",
      lineHeight: "1.4",
    },

    serverError: {
      padding: "12px",
      marginBottom: "18px",
      border: "1px solid #ff8182",
      borderRadius: "6px",
      backgroundColor: "#ffebe9",
      color: "#cf222e",
      fontSize: "13px",
      lineHeight: "1.5",
    },

    button: {
      width: "100%",
      height: "40px",
      border: "none",
      borderRadius: "6px",
      backgroundColor: "#1f883d",
      color: "#ffffff",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "5px",
    },

    disabledButton: {
      opacity: 0.65,
      cursor: "not-allowed",
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      credentials: "",
    }));

    setServerError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setErrors({});
    setServerError("");

    const newErrors = {};

    if (!credentials.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!credentials.password) {
      newErrors.password = "Password is required.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/admin/signin/123`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(credentials),
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        // Response body may be empty or invalid JSON.
      }

      if (response.ok) {
        navigate("/admin", { replace: true });
        return;
      }

      if (response.status === 401 || response.status === 403) {
        setErrors({
          credentials: "Incorrect username or password.",
        });
        return;
      }

      setServerError(
        data.message || "Something went wrong. Please try again later."
      );

    } catch (error) {
      console.error("Admin login error:", error);

      setServerError(
        "Unable to connect to the server. Check your connection and try again."
      );

    } finally {
      setLoading(false);
    }
  };
  // temprary Fn doing GET req To Told Server That Cookie Has been enexpired so that whoever is logged in can 
  // out from server and later your choice if u utilise this fn
  const autoLogout = async () => {
    try {
      const response = fetch(`${import.meta.env.VITE_API_URL}/admin`, {
        method: "GET",
        credentials: "include"
      });
      let data = await response.json();
      console.log(`${data} autoLogout 214`)
    } catch (error) {
      console.log("error on Get request: ", error)
    }
  }
  useEffect(() => {
    autoLogout()
  }, [])
  return (
    <div style={styles.container}>
      <form
        onSubmit={handleLogin}
        style={styles.form}
        noValidate
      >
        <h1 style={styles.heading}>Admin Login</h1>

        {/* Server Error */}
        {serverError && (
          <div role="alert" style={styles.serverError}>
            {serverError}
          </div>
        )}

        {/* Username */}
        <div style={styles.field}>
          <label htmlFor="username" style={styles.label}>
            Username
          </label>

          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Enter username"
            value={credentials.username}
            onChange={handleChange}
            aria-invalid={Boolean(
              errors.username || errors.credentials
            )}
            style={{
              ...styles.input,
              ...(errors.username || errors.credentials
                ? styles.inputError
                : {}),
            }}
          />

          {errors.username && (
            <p style={styles.errorText}>
              {errors.username}
            </p>
          )}

          {errors.credentials && (
            <p style={styles.errorText} role="alert">
              {errors.credentials}
            </p>
          )}
        </div>

        {/* Password */}
        <div style={styles.field}>
          <label htmlFor="password" style={styles.label}>
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter admin password"
            value={credentials.password}
            onChange={handleChange}
            aria-invalid={Boolean(
              errors.password || errors.credentials
            )}
            style={{
              ...styles.input,
              ...(errors.password || errors.credentials
                ? styles.inputError
                : {}),
            }}
          />

          {errors.password && (
            <p style={styles.errorText}>
              {errors.password}
            </p>
          )}
        </div>

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            ...(loading ? styles.disabledButton : {}),
          }}
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
