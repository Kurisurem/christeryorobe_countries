export function CountryCard({ country }) {
  return (
    <article className="country-card">
      <img
        className="country-flag"
        src={country.flagUrl}
        alt={`Flag of ${country.name}`}
        loading="lazy"
      />
      <div className="country-body">
        <h3 className="country-name">{country.name}</h3>
        <dl className="country-meta">
          <div>
            <dt>Region</dt>
            <dd>{country.region}</dd>
          </div>
          <div>
            <dt>Capital</dt>
            <dd>{country.capital}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{country.population.toLocaleString()}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}

