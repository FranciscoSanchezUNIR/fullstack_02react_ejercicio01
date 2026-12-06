import Navbar from "./components/navbar/navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import {genres, navLink} from "./data/movies.js";

const app = () => {
    return (
        <div>
            <Navbar links={navLink} genres={genres()} ></Navbar>
            

            <Footer></Footer>
        </div>
    );
};


export default app;
