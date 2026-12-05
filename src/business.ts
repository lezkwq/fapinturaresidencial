export const business = {
  brand: 'FA Pinturas',
  phone: '5547999137401',
  phoneDisplay: '(47) 99913-7401',
  address: {
    streetAddress: 'Rua Maria Marques Rampelotti, 54, Espinheiros',
    addressLocality: 'Itajaí',
    addressRegion: 'SC',
    postalCode: '88317-518',
    addressCountry: 'BR',
  },
  coverage: 'Itajaí, Balneário Camboriú e região',
  instagram: 'https://www.instagram.com/f.a.pinturaresidencial/',
  maps: 'https://www.google.com/maps/search/?api=1&query=FA+Pinturas+Itajai&query_place_id=ChIJs9XiVKIz35QRwsKiIw75_84',
  rating: '4,9 de 5 no Google · 65+ avaliações',
  history: {
    title: 'Mais de 30 anos de experiência',
    body: 'Natural de Itajaí, Francisco começou a aprender o ofício da pintura aos oito anos, acompanhando seu pai. Hoje, carrega mais de três décadas de experiência, atendendo clientes em Itajaí, Balneário Camboriú e região.',
    detail: 'O que aprendeu em família e aperfeiçoou na prática ajuda Francisco a identificar o que cada superfície precisa antes da primeira demão.',
  },
  messages: {
    default: 'Olá! Encontrei a FA Pinturas pelo site e gostaria de solicitar um orçamento.',
    residential: 'Olá! Acessei o site da FA Pinturas e gostaria de solicitar um orçamento para pintura residencial.',
    commercial: 'Olá! Acessei o site da FA Pinturas e gostaria de conversar sobre um serviço de pintura comercial ou predial.',
    handover: 'Olá! Encontrei vocês pelo site e preciso de um orçamento para pintura de um imóvel que será entregue.',
    maintenance: 'Olá! Gostaria de solicitar um orçamento de pintura ou manutenção predial.',
    realtor: 'Olá! Acessei o site da FA Pinturas e gostaria de conversar sobre serviços de pintura para imóveis de uma imobiliária.',
    reviews: 'Olá! Vi as avaliações da FA Pinturas no site e gostaria de conversar sobre um serviço de pintura.',
    house: 'Olá! Acessei o site da FA Pinturas e gostaria de fazer um orçamento para pintar minha casa.',
  },
} as const

export function whatsapp(message: string = business.messages.default) {
  return `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`
}

export function asset(path: string) {
  return new URL(path, new URL(import.meta.env.BASE_URL, document.baseURI)).href
}
