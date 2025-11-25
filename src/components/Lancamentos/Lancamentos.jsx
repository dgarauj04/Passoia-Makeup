import { useState } from "react";
import "./lancamentos.scss"
import battom1 from "../../assets/images/batom-liquido.png";
import battom2 from "../../assets/images/kitbatom-liquido.png";
import battom3 from "../../assets/images/kitbatom.png";
import azul from "../../assets/images/azul.png";
import vermelho from "../../assets/images/vermelho.png";
import marrom from "../../assets/images/marrom.png";
import base from "../../assets/images/base.png";
import stars from "../../assets/icons/estrelas.png";

export default function Lancamentos() {
    const [imagemModelo, setImagemModelo] = useState(azul);

  return (
    <section className="lancamentos" id="launch">
      <h2>APROVEITE OS LANÇAMENTOS E TESTE OS PRODUTOS</h2>

      <div className="lancamentos__content">
        <div className="batons-area">
            <div className="battom-img">
                <img src={battom1} alt="batons liquidos" />
            </div>

            <div className="battom-img">
                <img src={battom2} alt="kit batons liquidos" />
            </div>

            <div className="battom-img">
                <img src={battom3} alt="batons" />
            </div>
        </div>
     
        <div className="modelo">
            <img src={imagemModelo} alt="Modelo usando o batom" />
        </div>
        
        <div className="card-lancamento">
          <div className="stars">
             <img src={stars} alt="estrelas" />
          </div>
          
          <h3>Matte Premium</h3>
          <p2>Cores disponíveis</p2>

          <div className="btn-colors">
            <button 
              className="btn-color btn-color--blue"
              onClick={() => setImagemModelo(azul)}
            ></button>
            
            <button 
              className="btn-color btn-color--red"
              onClick={() => setImagemModelo(vermelho)}
            ></button>
            
            <button 
              className="btn-color btn-color--brown"
              onClick={() => setImagemModelo(marrom)}
            ></button>
            
            <button 
              className="btn-color btn-color--base"
              onClick={() => setImagemModelo(base)}
            ></button>
          </div>

          <div className="descricao">
            <h3>Descrição</h3>

            <p>O Batom Matte possui uma fórmula inovadora desenvolvida para
            entregar o máximo de cor na primeira aplicação com um deslize suave
            e macio. Tem acabamento matte aveludado e manteiga de manga que
            ajuda a hidratar e a proteger os lábios contra ressecamento. Ajuda
            na hidratação dos lábios, textura fina e macia que não pesa nos
            lábios.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
