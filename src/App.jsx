import { useContext, useState } from "react";
import Login from "./components/Auth/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import { AuthContext } from "./context/AuthContext";
const App = () => {
  const authData = useContext(AuthContext);
  const [loggedInUserData, setloggedInUserData] = useState(null);
  const [user, setUser] = useState(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) return null;
    try {
      return JSON.parse(loggedInUser).role;
    } catch {
      return null;
    }
  });

  const handleLogin = (email, password) => {
    if (
      authData &&
      authData.admin.find((e) => e.email == email && e.password == password)
    ) {
      setUser("admin");
      setloggedInUserData({ role: "admin" });
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => e.email == email && e.password == password,
      );

      if (employee) {
        setUser("employee");
        setloggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee" }),
        );
      } else {
        alert("invalid credentials");
      }
    }
  };

  return (
    <div>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? (
        <AdminDashboard changeUser={setUser} />
      ) : user == "employee" ? (
        <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
      ) : null}
    </div>
  );
};

export default App;
