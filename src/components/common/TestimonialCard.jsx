function TestimonialCard({ testimonial }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-stars">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <p className="testimonial-text">"{testimonial.text}"</p>
      <p className="testimonial-author">{testimonial.author}</p>
      <p className="testimonial-location">{testimonial.location}</p>
    </article>
  );
}

export default TestimonialCard;
