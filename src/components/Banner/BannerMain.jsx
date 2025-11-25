import "./banner.scss";

export default function Banner({ image, alternative }) {
    return (
        <section className="banner-main">
            <img src={image} alt={alternative} />
        </section>
    );
}