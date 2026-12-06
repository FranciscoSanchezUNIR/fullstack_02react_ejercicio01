import Navbar from "./components/navbar/navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import {genres, navLink} from "./data/movies.js";

const app = () => {
    return (
        <div>
            <Navbar links={navLink} genres={genres()} ></Navbar>
            <Footer year="2026"></Footer>
        </div>
    );
};


export default app;
