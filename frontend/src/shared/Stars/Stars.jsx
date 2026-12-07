import './Stars.css'


const Stars = ({ rating }) => {
    return(
        <div className="reviews-container-stars">
            {[1, 2, 3, 4, 5].map((star) => (
                <span
                key={star}
                className={star <= rating ? "reviews-container-stars-star active-star" : "reviews-container-stars-star"}
                >
                    ★
                </span>
            ))}
        </div>
    )
}

export default Stars