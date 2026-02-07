import { useTheme } from "../../hooks/useTheme";
import { useMenu } from "../../hooks/useMenu";
import ThemeSwitch from "../ThemeSwitch/ThemeSwitch";

import "./Header.css";


function Header() {

    const { theme, toggleTheme } = useTheme("dark");

    const { isOpen, toggle, close } = useMenu(false);

    // Si el menú está abierto, se añade la clase modificadora '--active'.
    const claseMenu = isOpen ? "header__nav header__nav--active" : "header__nav";

    // Si el menu está abierto, se añade la clase modificadora '--active' al botón.
    const claseBtn = isOpen ? "btn_x_linea btn_x_linea--active" : "btn_x_linea";

    return (
        <header className="header">
            <div className="header__btns">
                <ThemeSwitch checked={theme === "dark"} onChange={toggleTheme} />
                <div className="btn_x" onClick={toggle}>
                    <span className={claseBtn}></span>
                    <span className={claseBtn}></span>
                </div>
            </div>

            <nav className={claseMenu}>
                <ul className="header__list">
                    {/* Cada enlace ejecuta 'close' para ocultar el panel tras la navegación */}
                    <li>
                        <a href="#home" className="header__link" onClick={close}>Inicio</a>
                    </li>
                    <li>
                        <a href="#stack" className="header__link" onClick={close}>Stack</a>
                    </li>
                    <li>
                        <a href="#proyectos" className="header__link" onClick={close}>Proyectos</a>
                    </li>
                    <li>
                        <a href="#contacto" className="header__link" onClick={close}>Contacto</a>
                    </li>
                </ul>
            </nav>
        </header>
      );
}

export default Header;