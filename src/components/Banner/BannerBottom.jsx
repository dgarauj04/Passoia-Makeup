import "./banner.scss";

export default function Banner({ image, alternative }) {
    return (
        <section className="banner-bottom" id="news">
            <h2>NOVIDADES PARA VOCÊ</h2>
            
            <figure>
            <img src={image} alt={alternative} />
            </figure>
        </section>
    );
}