function ChefProfileCard({ chef }) {
  return (
    <article className="chef-card">
      <img src={chef.image} alt={chef.name} loading="lazy" />
      <div className="chef-card-body">
        <p className="chef-country">{chef.country}</p>
        <h3>{chef.name}</h3>
        <p className="chef-meal-label">Signature Meals</p>
        <div className="chef-tags">
          {chef.meals.map((meal) => (
            <span key={meal}>{meal}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ChefProfileCard;
