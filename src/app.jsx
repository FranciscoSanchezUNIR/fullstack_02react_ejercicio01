import Navbar from "./components/navbar/navbar.jsx";
import {genres, navLink} from "./data/movies.js";

const app = () => {
    return (
        <Navbar links={navLink} genres={genres()} ></Navbar>
    );
};


export default app;
