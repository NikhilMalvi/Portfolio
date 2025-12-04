import React, { useState, useEffect } from "react";
import "./ContactMessages.css";

const DUMMY_MESSAGES = [
  {
    id: 1,
    name: "Nikhil Malviya",
    email: "nikhil@example.com",
    message: "Hello, I visited your portfolio and I want a website like this.",
    date: "2025-01-21",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    message: "Can you build a Shopify store for my business?",
    date: "2025-01-23",
  },
  {
    id: 3,
    name: "David Carter",
    email: "david@example.com",
    message: "I need a website redesign and SEO improvements.",
    date: "2025-01-25",
  },
];

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    setMessages(DUMMY_MESSAGES);
  }, []);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteMessage = (id) => {
    if (!window.confirm("Delete this message?")) return;
    setMessages(messages.filter((msg) => msg.id !== id));
  };

  return (
    <section className="msgWrapper">
      <div className="msgContainer">
        <h2 className="msgHeading">Inbox Messages</h2>

        {/* Search Bar */}
        <div className="msgSearchBar">
          <input
            type="text"
            placeholder="Search messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredMessages.length === 0 ? (
          <p className="noMsgText">No messages found.</p>
        ) : (
          <table className="msgTable">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message Preview</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMessages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td className="previewCell">{msg.message.slice(0, 30)}...</td>
                  <td>{msg.date}</td>
                  <td className="actionCell">
                    <button
                      className="viewBtn"
                      onClick={() => setSelectedMessage(msg)}
                    >
                      View
                    </button>
                    <button
                      className="deleteBtn"
                      onClick={() => deleteMessage(msg.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* VIEW POPUP */}
        {selectedMessage && (
          <div className="msgModal">
            <div className="msgModalBox">
              <h3>Message Details</h3>
              <p>
                <strong>Name:</strong> {selectedMessage.name}
              </p>
              <p>
                <strong>Email:</strong> {selectedMessage.email}
              </p>
              <p>
                <strong>Date:</strong> {selectedMessage.date}
              </p>
              <p className="fullMessage">
                <strong>Message:</strong> {selectedMessage.message}
              </p>

              <button
                className="closeBtn"
                onClick={() => setSelectedMessage(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContactMessages;
