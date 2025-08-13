import { Outlet, useNavigation } from "react-router-dom";
import Footer from "./../Footer/Footer";
import Nav from "./../Navbar/Nav";
const Home = () => {
  const navigation = useNavigation()
  return (
    <div>
      <Nav></Nav>

      {
        navigation.state === "loading"? <p>Loading......</p> : <div className="min-h-screen">
        <Outlet></Outlet>
      </div>
      }
     
      <Footer></Footer>
    </div>
  );
};

export default Home;
