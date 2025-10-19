import { Button } from "./Button";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export function Users() {
  const [users, setUsers] = useState([]);
  const[filter, setFilter] = useState("");
  
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/user/bulk?filter="+filter)
      .then((response) => {
        console.log(response.data);
        setUsers(response.data.user)
  });
  }, [filter]);
  return (
    <>
      <div className="font-bold mt-6 text-lg">Users</div>
      <div className="my-2">
        <input
          onChange={(e) => {setFilter(e.target.value)}}
          type="text"
          placeholder="Search users..."
          className={
            "w-full rounded border border-slate-200 text-slate-400 px-2 py-1"
          }
        ></input>
      </div>
      <div>
        {users && users.map((user, id) => <User user={user} key={id} />)}
      </div>
    </>
  );
}

function User({ user, key }) {
    const navigate = useNavigate();

  return (
    <div key={key} className="flex justify-between">
      <div className="flex">
        <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
          <div className="flex flex-col justify-center h-full text-xl">
            {user?.firstName[0]}
          </div>
        </div>
        <div className="flex flex-col justify-center h-full">
          <div>
            {user?.firstName} {user?.lastName}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center h-full">
        <Button text={"Send Money"} onClick={() => { navigate("/send?id=" + user._id + "&name=" + user.firstName);}} />
      </div>
    </div>
  );
}
