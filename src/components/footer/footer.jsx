import "./footer.css"

const footer = ({year}) => {
    return (
        <footer className="footer">
            <p>
                © {year} CineReact · Todos los derechos reservados
            </p>
        </footer>
    );
};

export default footer;