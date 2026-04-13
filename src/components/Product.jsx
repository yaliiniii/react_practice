const Product = ({ title, img, reverse }) => {
  return (
    <div className={`product ${reverse ? "reverse" : ""}`}>
      <div className="product-text">
        <h2>{title}</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iusto ex maxime error consequatur incidunt. Nam aut impedit, dignissimos commodi pariatur architecto nihil harum inventore, quasi dolorum dolor asperiores sunt? Sapiente.</p>
      </div>

      <img src={img} />
    </div>
  );
};

export default Product;