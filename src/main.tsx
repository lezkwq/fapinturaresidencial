import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'
import { business } from './business'

const structuredData = document.createElement('script')
structuredData.type = 'application/ld+json'
structuredData.text = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'HousePainter',
  name: business.brand,
  description: 'Pintura residencial, comercial e predial, manutenção de imóveis e pequenos reparos.',
  telephone: `+${business.phone}`,
  address: {
    '@type': 'PostalAddress',
    ...business.address,
  },
  areaServed: ['Itajaí', 'Balneário Camboriú'],
  sameAs: [business.instagram],
  hasMap: business.maps,
})
document.head.append(structuredData)

createRoot(document.getElementById('root')!).render(<App />)
