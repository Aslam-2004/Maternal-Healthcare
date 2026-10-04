import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    
    

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    

    const handleRegister = async (event) => {

        event.preventDefault();

        
        setMessage("");
        setError("");

        

        if (!name || !email || !password) {

            setError("Please fill all fields");

            return;
        }


        if (password.length < 6) {

            setError(
                "Password must be at least 6 characters"
            );

            return;
        }


        try {

            setLoading(true);
            

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        name: name,

                        email: email,

                        password: password,

                        role: "patient"

                    })
                }
            );


           

            const data = await response.json();


            console.log(
                "Register response:",
                data
            );



            if (!response.ok) {

                setError(
                    data.message ||
                    "Registration failed"
                );

                return;
            }


            

            setMessage(
                "Registration successful!"
            );


           

            localStorage.setItem(
                "token",
                data.token
            );


           

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );


           

            setTimeout(() => {

                navigate("/dashboard");

            }, 1000);


        } catch (error) {

            console.error(
                "Register error:",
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

            <form onSubmit={handleRegister}>

                <h2>Create Account</h2>



                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(event) =>
                        setName(event.target.value)
                    }
                />


              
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


               
                {message && (

                    <p className="success-message">
                        {message}
                    </p>

                )}


             

                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? "Creating Account..."
                        : "Register"
                    }

                </button>


                
                <p>

                    Already have an account?

                    {" "}

                    <Link to="/login">
                        Login
                    </Link>

                </p>

            </form>

        </div>

    );
}

export default Register;