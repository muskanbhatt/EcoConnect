function Card({ title, text }) {
  return (
    <div className="card">
      <h3>{title}</h3>

      <p>{text}</p>

      <button className="card-btn">
        Learn More
      </button>
    </div>
  );
}

export default Card;