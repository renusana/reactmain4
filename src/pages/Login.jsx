// Login pages:

const Login = () => {
    const handleLogin = () => {
        localStorage.setItem("user", "admin");
        window.location.href = "/";
    };

    return (
        <div>
            <h1 style={{ color: "blue" }}>Blog Platform</h1>
            <h2 style={{ color: "orange" }}>Login</h2>
            <button onClick={handleLogin} style={{ backgroundColor: "green", color: "white" }}>Login</button>
        </div>
    );
};

export default Login;
