import "./pageLayout.css"
import Sidebar from "../sidebar/sidebar.jsx";


const pageLayout = ({genres, destacado, children}) => {
    return (
        <div className="pageLayout">
            <Sidebar genres={genres} destacado={destacado}></Sidebar>
            <main className="main">{children}></main>
        </div>
    );
}



export default pageLayout;