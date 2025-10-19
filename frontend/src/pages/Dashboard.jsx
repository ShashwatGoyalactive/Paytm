import { Appbar, Balance, Users } from "../components";

export function Dashboard() {
  return (
    <div>
      <Appbar />
      <div className="m-8">
        <Balance value={"10,000"} />
        <Users />
      </div>
    </div>
  );
}
