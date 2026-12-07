import React, { useEffect, useState } from "react";
import "./AdminPage.css";
import { useNavigate } from "react-router-dom";
import auth from "../../helpers/auth.js";

const AdminPage = () => {
  const [users] = useState([
    {
      id: 1,
      name: "John Doe",
      messages: [
        { id: 1, text: "Hello Admin!", sender: "user" },
        { id: 2, text: "I need help with my account.", sender: "user" },
      ],
    },
    {
      id: 2,
      name: "Jane Smith",
      messages: [
        { id: 1, text: "Payment not working.", sender: "user" },
      ],
    },
  ]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [replyMessage, setReplyMessage] = useState("");
  const navigate = useNavigate();
  const handleUserSelect = (user) => {
    setSelectedUser(user);
  };

  useEffect(() => {
    auth(navigate, "adminDashboard");
  }, [navigate])

  const handleReply = () => {
    if (!replyMessage.trim()) return;

    const updatedUser = {
      ...selectedUser,
      messages: [
        ...selectedUser.messages,
        { id: Date.now(), text: replyMessage, sender: "admin" },
      ],
    };

    setSelectedUser(updatedUser);
    setReplyMessage("");
  };

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>Users</h2>
        {users.map((user) => (
          <div
            key={user.id}
            className="user-item"
            onClick={() => handleUserSelect(user)}
          >
            {user.name}
          </div>
        ))}
      </div>

      <div className="chat-section">
        {selectedUser ? (
          <>
            <h2>Chat with {selectedUser.name}</h2>
            <div className="messages">
              {selectedUser.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.sender === "admin"
                      ? "message admin-message"
                      : "message user-message"
                  }
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="reply-box">
              <input
                type="text"
                placeholder="Type your reply..."
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
              />
              <button onClick={handleReply}>Send</button>
            </div>
          </>
        ) : (
          <div className="no-user">Select a user to view messages</div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;