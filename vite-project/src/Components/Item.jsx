import "../Styles/Item.css";
export default function Item({ title, price, image }) {
    return (
        <div className="item">
            <div className="item-image-wrapper">
                <img src={image} alt={title} className="item-image" />
            </div>
            <h3>{title}</h3>
            <p>${price}</p>
        </div>
    );
}
