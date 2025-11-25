import "./looks.scss";
import labios from "../../assets/images/labios.png";
import olhos from "../../assets/images/olhos.png";
import rosto from "../../assets/images/rosto.png";
import tendendecia from "../../assets/images/tendencia.png";

export default function Looks() {
    return (
        <section className="Looks" id="looks">
            <h2>LOOKS E DICAS DE MAQUIAGEM</h2>
            
            <figure>
                <div className="card-looks">
                    <img src={labios} alt="" />
                    <h3>LÁBIOS</h3>
                </div>

                <div className="card-looks">
                    <img src={olhos} alt="" />
                    <h3>OLHOS</h3>
                </div>
                
                <div className="card-looks">
                    <img src={rosto} alt="" />
                    <h3>ROSTO</h3>
                </div>
                
                <div className="card-looks">
                    <img src={tendendecia} alt="" />
                    <h3>TENDÊNCIA</h3>
                </div>
            </figure>
        </section>
    );
}