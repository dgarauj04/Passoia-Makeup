import { useState } from "react";
import "./header.scss";
import logo from "../../assets/icons/passola-logo.png";
import menu from "../../assets/icons/menu-icon.png";

export default function Header(){
    const [menuAberto, setMenuAberto] = useState(false);

    const toggleMenu = () => {
        setMenuAberto(!menuAberto);
    };

    return(
        <header>
            <div className="logo">
                <a href="#home">
                    <img src={logo} alt="logo marca da pagina" />
                </a>
            </div>
            
            <ul className="menu-desktop">
                <li><a href="#looks">Looks</a></li>
                <li><a href="#launch">Lançamentos</a></li>
                <li><a href="#news">Novidades</a></li>
            </ul>

            <button 
                className="menu-hamburguer"
                onClick={toggleMenu}
                aria-label="Menu"
            >
                <img src={menu} alt="menu hambúrguer" />
            </button>

            <nav className={`menu-mobile ${menuAberto ? 'menu-mobile--ativo' : ''}`}>
                <ul>
                    <li>
                        <a href="#looks" onClick={toggleMenu}>Looks</a>
                    </li>
                    <li>
                        <a href="#launch" onClick={toggleMenu}>Lançamentos</a>
                    </li>
                    <li>
                        <a href="#news" onClick={toggleMenu}>Novidades</a>
                    </li>
                </ul>
            </nav>

            {menuAberto && (
                <div 
                    className="overlay"
                    onClick={toggleMenu}
                ></div>
            )}
        </header>
    )
}