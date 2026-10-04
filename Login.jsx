import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    const handleLogin = async (event) => {

        event.preventDefault();

        setError("");


        if (!email || !password) {

            setError("Please enter email and password");

            return;
        }


        try {

            setLoading(true);


            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );


            const data = await response.json();


            console.log("Login response:", data);


            if (!response.ok) {

                setError(
                    data.message || "Login failed"
                );

                return;
            }



            localStorage.setItem(
                "token",
                data.token
            );


            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );



            navigate("/dashboard");


        } catch (error) {

            console.error(
                "Login error:",
                error
            );

            setError(
                "Unable to connect to server. Make sure backend is running."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="form-page">

            <form onSubmit={handleLogin}>

                <h2>Login</h2>


                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) =>
                        setEmail(event.target.value)
                    }
                />


                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) =>
                        setPassword(event.target.value)
                    }
                />


                {error && (

                    <p className="error-message">
                        {error}
                    </p>

                )}


                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? "Logging in..."
                        : "Login"
                    }

                </button>


                <p>

                    Don't have an account?

                    {" "}

                    <Link to="/register">
                        Create Account
                    </Link>

                </p>

            </form>

        </div>

    );

}

export default Login;