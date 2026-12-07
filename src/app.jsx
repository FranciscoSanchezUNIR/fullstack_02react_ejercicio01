import Navbar from "./components/navbar/navbar.jsx";
import Footer from "./components/footer/footer.jsx";
import PageLayout from "./components/pageLayout/pageLayout.jsx";
import MovieGrid from "./components/movieGrid/movieGrid.jsx";

import {genres, navLink, destacado, movieList} from "./data/movies.js";

const app = () => {
    return (
        <div>
            <Navbar links={navLink} genres={genres()} ></Navbar>
            <PageLayout genres={genres()} destacado={destacado}>
                <MovieGrid movieList={movieList}  />
            </PageLayout>
            <Footer year="2026"></Footer>
        </div>
    );
};


export default app;
