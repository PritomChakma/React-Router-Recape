import { useLoaderData } from "react-router-dom";

const UserDetail = () => {
    const user = useLoaderData()
    return (
        <div>
            <h3>{user.id}</h3>
            <h1>{user.name}</h1>
        </div>
    );
};

export default UserDetail;