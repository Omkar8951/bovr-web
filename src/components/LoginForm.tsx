import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { toast } from "react-toastify";

import { login as loginApi } from "../service/authService";

import type { LoginRequest } from "../types/LoginRequest";
import type { LoginResponse } from "../types/LoginResponse";
import { useAuth } from "../context/useAuth";

//component
function LoginForm() {

    const navigate = useNavigate(); 3
    const { login } = useAuth();
    const [userId, setUserId] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [userIdError, setUserIdError] = useState("");
    const [passwordError, setPasswordError] = useState("");



    const validate = () => {

        let isValid = true;
        setUserIdError("");
        setPasswordError("");

        if (userId.trim() === "") {
            setUserIdError("User Id is required");
            isValid = false;
        }
        if (password.trim() === "") {
            setPasswordError("Password is required");
            isValid = false;
        }
        return isValid;
    };

    const handleLogin = async () => {

        console.log("Button clicked");
        if (!validate()) {

            return;
        }
        try {
            const request: LoginRequest = {
                userId,
                password
            };
            const response: LoginResponse = await loginApi(request);

            if (response.requestStatus === "00") {

                login(response);

                navigate("/dashboard");

            } else {

                toast.error(response.message);

            }
        } catch (error) {
            console.error(error);
        }
    };


    return (
        <div className="card">
            <div className="card-body p-4">
                <div className="text-center mb-4">
                    <h1 className="fw-bold">Application</h1>
                    <p className="text-muted">Sign in with your AD credentials</p>
                </div>

                <div className="mb-4">
                    <label className="form-label">User ID : </label>
                    <input className="form-control" id="userId"
                        type="text" placeholder="Enter User Id"
                        value={userId} onChange={(e) => setUserId(e.target.value)} />

                    {userIdError && (
                        <div className="text-danger mt-1">
                            {userIdError}
                        </div>
                    )}
                </div>

                <div className="mb-4">
                    <label className="form-label">Password : </label>
                    <div className="input-group">
                        <input
                            id="password"
                            className="form-control"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
                        </button>
                    </div>
                    {passwordError && (
                        <div className="text-danger mt-1">
                            {passwordError}
                        </div>
                    )}
                </div>

                <button className="btn btn-primary justify-center" type="button" onClick={handleLogin}>
                    Login
                </button>

                <div className="text-end mb-3">
                    <a href="#" className="text-decoration-none">
                        Forgot Password?
                    </a>
                </div>



            </div>
        </div>
    );
}
export default LoginForm;