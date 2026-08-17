import { useAuth } from "../context/useAuth";
function Header() {

    const { user, logout, isAuthenticated } = useAuth();
    const handleLogout = async () => {

        await logout();

    };

    return (
        <header
            style={{
                background: "linear-gradient(to right, #8B1E5A, #F7941D)",
                height: "60px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 30px",
                color: "white",
            }}
        >
            <div>
                <h2>Application</h2>
            </div>

            <div
                style={{
                    display: "flex",
                    gap: "25px",
                    alignItems: "center",
                }}
            >
                {isAuthenticated && user && (
                    <>
                        <span>
                            {user.userName}
                        </span>

                        <span>Document Library</span>
                        <span>{user.role}</span>

                        <span
                            onClick={handleLogout}
                            style={{
                                cursor: "pointer",
                                fontWeight: "bold",
                            }}
                        >
                            Logout
                        </span>
                    </>
                )}
            </div>
        </header>
    );
}

export default Header;