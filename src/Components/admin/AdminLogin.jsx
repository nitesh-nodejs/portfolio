import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { fetchAdminInformation } from "../../helpers/handleAdmin";

function AdminLogin() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    // const admin = await fetchAdminInformation(password);
    const admin = {
      isAdmin: true
    }
    if (admin.isAdmin) { // change this password
      navigate("/admin");
    } else {
      alert("Wrong Password");
    }
  };

  return (
    <div style={{ padding: "40px", border: "2px solid red" }}>
      <h2>Admin Login</h2>
      <input
        type="password"
        placeholder="Enter Admin Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} style={{ marginLeft: "10px" }}>
        Login
      </button>
    </div>
  );
}

export default AdminLogin;