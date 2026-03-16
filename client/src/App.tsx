import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const request = await fetch("http://localhost:3001/users");
        const response = await request.json();
        setUsers(response?.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  console.log("users", users);

  return (
    <div className="wrapper">
      <p className="title">Fetch Users</p>
      <table>
        <thead>
          <tr>
            <th> ID </th>
            <th> NAME </th>
            <th> PHONE </th>
            <th> EMAIL </th>
          </tr>
        </thead>
        <tbody>
          {users?.length > 0 &&
            users.map((user: any, index) => {
              delete user?.company;
              delete user?.address;
              delete user?.username;
              delete user?.website;
              return (
                <tr>
                  <td key={`${user?.id}-${index}`}>{user?.id}</td>
                  <td key={`${user?.id}-${index}`}>{user?.name}</td>
                  <td key={`${user?.id}-${index}`}>{user?.phone}</td>
                  <td key={`${user?.id}-${index}`}>{user?.email}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
      <style>
        {`
            .wrapper { padding: 20px; }
            .title { font-weight: bold; margin-bottom: 10px; text-transform: uppercase; }
            table { width: 100%; text-align: center; }
            table th, table td { padding: 1em 2em; border: 1px solid white; }
          `}
      </style>
    </div>
  );
}

export default App;
