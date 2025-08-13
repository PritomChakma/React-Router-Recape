import { Link, useLoaderData } from "react-router-dom";

const User = () => {
  const user = useLoaderData();
  console.log(user);
  console.log(user);
  return (
    <div>
      <h1 className="text-5xl font-bold text-cente">
        The Total User is: {user.length}
      </h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 py-10 text-center gap-5">
        {user.map((users) => (
          <div className="border-2 p-5">
            <h1>
              <span className="text-lg font-bold">Id:</span> {users.id}
            </h1>
            <h1>
              <span className="text-lg font-bold">Name:</span> {users.username}
            </h1>
            <h1>
              <span className="text-lg font-bold">Email:</span> {users.email}
            </h1>
            <Link to={`/userDetails/${users.id}`}>
              <button className="btn">Show More</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default User;
