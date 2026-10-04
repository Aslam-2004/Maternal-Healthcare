function Dashboard() {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (

        <div className="dashboard">

            <h1>
                Welcome {user?.name}
            </h1>

            <p>
                Role: {user?.role}
            </p>

            <p>
                Maternal Healthcare Dashboard
            </p>

        </div>

    );
}

export default Dashboard;