import "./cardStyle.css";

const Cards = ({ image, name, percentage}) => {
    return (
        <div className="card-wrapper">
            <div className="card">
                <img src={image} alt={name} className="card-image" />
                <h3 className="card-name">{name}</h3>

                <div className="progress-container">
                    <div
                        className="progress-bar"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>

                <span className="percentage-text">{percentage}%</span>
            </div>
        </div>
    );
};

export default Cards;