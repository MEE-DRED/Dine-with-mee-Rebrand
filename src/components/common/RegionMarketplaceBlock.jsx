import MarketplaceCard from "./MarketplaceCard";

function RegionMarketplaceBlock({ region, items, marketplaceType }) {
  return (
    <section className="region-block">
      <div className="region-header">
        <h3>{region}</h3>
        <span>{items.length} items</span>
      </div>
      <div className="card-grid">
        {items.map((item) => (
          <MarketplaceCard key={item.id} item={item} marketplaceType={marketplaceType} />
        ))}
      </div>
    </section>
  );
}

export default RegionMarketplaceBlock;
