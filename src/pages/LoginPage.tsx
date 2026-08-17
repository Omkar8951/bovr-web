import "./../style/login.css"
import LoginForm from "../components/LoginForm"

//page
function LoginPage() {
    return (
        <>
            <div className="container-fluid vh-100">
                <div className="row h-100 justify-content-center align-items-center">
                    <div className="col-11 col-sm-8 col-md-6 col-lg-4">
                        <LoginForm />
                    </div>
                </div>

            </div>
        </>
    );
}

export default LoginPage;