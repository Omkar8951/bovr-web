import { useNavigate } from 'react-router-dom';
import { useState } from "react";
import type { User } from "../types/User";
import api from "../service/api";
function UserForm() {

    const navigate = useNavigate();
    const [userId, setUserId] = useState("");

    const [userName, setUserName] = useState("");

    const [emailId, setEmailId] = useState("");

    const [savedUser, setSavedUser] = useState<User | null>(null);

    const handleSubmit = async () => {

        const user: User = {
            userId: userId,

            userName: userName,

            emailId: emailId
        };

        try {

            const response = await api.post("/save", user);

            setSavedUser(response.data);
            console.log(response.data);

            alert("User Saved Successfully");

        } catch (error) {

            console.error(error);

            alert("Failed to Save User");

        }


    };

    const styles = {
        page: {
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "80vh",
            backgroundColor: "#f4f6f9",
            padding: "30px",
            fontFamily: "Arial, Helvetica, sans-serif",
        } as React.CSSProperties,

        card: {
            width: "1000px",
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
            padding: "30px",
        } as React.CSSProperties,

        title: {
            textAlign: "center",
            color: "#2c3e50",
            marginBottom: "5px",
        } as React.CSSProperties,

        subtitle: {
            textAlign: "center",
            color: "#7f8c8d",
            marginBottom: "30px",
            fontSize: "14px",
        } as React.CSSProperties,

        formGroup: {
            marginBottom: "20px",
        } as React.CSSProperties,

        label: {
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
            color: "#34495e",
        } as React.CSSProperties,

        input: {
            width: "100%",
            padding: "12px",
            border: "1px solid #dcdcdc",
            borderRadius: "5px",
            fontSize: "15px",
            boxSizing: "border-box",
        } as React.CSSProperties,

        button: {
            width: "100%",
            padding: "12px",
            backgroundColor: "#1976d2",
            color: "#ffffff",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "10px",
        } as React.CSSProperties,
    };


    return (

        <div style={styles.page}>
            <div style={styles.card}>
                <h2 style={styles.title}>User Registration</h2>
                <p style={styles.subtitle}>
                    Enter user details below
                </p>

                <div style={styles.formGroup}>
                    <label style={styles.label}>User ID</label>

                    <input
                        style={styles.input}
                        type="number"
                        placeholder="Enter User ID"
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>User Name</label>

                    <input
                        style={styles.input}
                        type="text"
                        placeholder="Enter User Name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>

                <div style={styles.formGroup}>
                    <label style={styles.label}>Email</label>

                    <input
                        style={styles.input}
                        type="email"
                        placeholder="Enter Email"
                        value={emailId}
                        onChange={(e) => setEmailId(e.target.value)}
                    />
                </div>

                <button style={styles.button}
                    onClick={handleSubmit}>
                    Save User
                </button>

                <button
                    style={styles.button}
                    onClick={() => navigate('/userSummary')}
                >
                    View All Users
                </button>

                {savedUser && (
                    <div
                        style={{
                            marginTop: "20px",
                            padding: "15px",
                            border: "1px solid #ccc",
                            borderRadius: "5px",
                            backgroundColor: "#f8f9fa"
                        }}
                    >
                        <h3>Response From Spring</h3>

                        <p><b>User Id:</b> {savedUser.userId}</p>

                        <p><b>User Name:</b> {savedUser.userName}</p>

                        <p><b>Email:</b> {savedUser.emailId}</p>
                    </div>
                )}

            </div>

        </div>

    );

}

export default UserForm;