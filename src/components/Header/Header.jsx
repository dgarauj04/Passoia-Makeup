import "./header.scss";
import logo from "../../assets/icons/passola-logo.png";

export default function Header(){
    return(
        <header>
            <div className="logo">
                <a href="home">
                    <img src={logo} alt="logo marca da pagina" />
                </a>
            </div>
            
            <ul>
                <li><a href="looks">Looks</a></li>
                <li><a href="launch">Lançamentos</a></li>
                <li><a href="news">Novidades</a></li>
            </ul>
        </header>
    )
}