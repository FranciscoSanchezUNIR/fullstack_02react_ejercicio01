import Navbar from "./components/navbar/navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import PageLayout from "./components/pageLayout/pageLayout.jsx";
import {genres, navLink, destacado} from "./data/movies.js";

const app = () => {
    return (
        <div>
            <Navbar links={navLink} genres={genres()} ></Navbar>
            <PageLayout genres={genres()} destacado={destacado} children={"Children"} ></PageLayout>
            <Footer year="2026"></Footer>
        </div>
    );
};


export default app;
