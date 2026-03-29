import { CountryCard } from './CountryCard'

const countries = [
  {
    name: 'Philippines',
    region: 'Asia',
    population: 114163719,
    capital: 'Manila',
    flagUrl: 'https://flagcdn.com/w320/ph.png',
  },
  {
    name: 'Japan',
    region: 'Asia',
    population: 123294513,
    capital: 'Tokyo',
    flagUrl: 'https://flagcdn.com/w320/jp.png',
  },
  {
    name: 'South Korea',
    region: 'Asia',
    population: 51780579,
    capital: 'Seoul',
    flagUrl: 'https://flagcdn.com/w320/kr.png',
  },
  {
    name: 'Canada',
    region: 'Americas',
    population: 40528396,
    capital: 'Ottawa',
    flagUrl: 'https://flagcdn.com/w320/ca.png',
  },
  {
    name: 'Brazil',
    region: 'Americas',
    population: 203080756,
    capital: 'Brasília',
    flagUrl: 'https://flagcdn.com/w320/br.png',
  },
  {
    name: 'France',
    region: 'Europe',
    population: 68287487,
    capital: 'Paris',
    flagUrl: 'https://flagcdn.com/w320/fr.png',
  },
  {
    name: 'Germany',
    region: 'Europe',
    population: 83294633,
    capital: 'Berlin',
    flagUrl: 'https://flagcdn.com/w320/de.png',
  },
  {
    name: 'Italy',
    region: 'Europe',
    population: 58968447,
    capital: 'Rome',
    flagUrl: 'https://flagcdn.com/w320/it.png',
  },
  {
    name: 'Australia',
    region: 'Oceania',
    population: 27202625,
    capital: 'Canberra',
    flagUrl: 'https://flagcdn.com/w320/au.png',
  },
  {
    name: 'Nigeria',
    region: 'Africa',
    population: 232679478,
    capital: 'Abuja',
    flagUrl: 'https://flagcdn.com/w320/ng.png',
  },
]

export function CountriesPage() {
  return (
    <main className="page">
      <header className="page-header">
        <h1>Countries</h1>
        <p>Showing {countries.length} countries</p>
      </header>

      <section className="countries-grid" aria-label="Countries list">
        {countries.map((country) => (
          <CountryCard key={country.name} country={country} />
        ))}
      </section>
    </main>
  )
}

