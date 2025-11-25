import mastercard from "../../assets/icons/mastercard.png";
import visa from "../../assets/icons/visa.png";
import pix from "../../assets/icons/pix.png";
import boleto from "../../assets/icons/boleto.png";
import instagram from "../../assets/icons/instagram.png";
import facebook from "../../assets/icons/facebook.png";
import youTube from "../../assets/icons/youtube.png";
import twitter from "../../assets/icons/twitter.png";
import "./footer.scss";

export default function Footer(){
    return (
      <footer>
        <nav>
          <h4>ATENDIMENTO</h4>
          <ul>
            <li><a href="">Fale Conosco</a></li>
            <li><a href="">Perguntas Frequentes</a></li>
            <li><a href="">Meus Pedidos</a></li>
            <li><a href="">Nossas Lojas</a></li>
          </ul>
        </nav>

        <section className="pagamento">
          <h4>FORMAS DE PAGAMENTO</h4>
          <figure>
            <span><img src={mastercard} alt="mastercard" /></span>
            <span><img src={visa} alt="visa" /></span>
            <span><img src={pix} alt="pix" /></span>
            <span><img src={boleto} alt="boleto" /></span>                               
          </figure>
        </section>

        <section className="redes">
          <h4>SIGA-NOS NAS REDES SOCIAIS</h4>
          <ul>
            <li><a href=""><img src={instagram} alt="Instagram" /></a></li>
            <li><a href=""><img src={facebook} alt="Facebook" /></a></li>
            <li><a href=""><img src={youTube} alt="youTube" /></a></li>
            <li><a href=""><img src={twitter} alt="Twiter" /></a></li>      
          </ul>
        </section>
      </footer>
    );
}