// Español — misma estructura que extra/en.js. `areas` contiene las traducciones de las nuevas páginas de zona.
export const areas = {
  howick: {
    name: 'Howick', short: 'Howick',
    seoTitle: 'Shuttle de Howick al Aeropuerto de Auckland — privado, puerta a puerta',
    seoDesc: 'Shuttle privado entre Howick y el Aeropuerto de Auckland. Recogidas puerta a puerta en Howick, Cockle Bay, Mellons Bay, Highland Park y Bucklands Beach. Precio fijo, seguimiento de vuelos, reserva online.',
    intro: 'Ir de Howick al aeropuerto en transporte público supone cambiar de autobús o de tren con las maletas. Un shuttle reservado con antelación es la opción sencilla: un solo vehículo desde su puerta hasta la terminal, a un precio que ve antes de pagar.',
    points: [
      { title: 'Por Botany y Manukau', text: 'El recorrido habitual va hacia el sur por Botany y Manukau hasta el aeropuerto. Tenemos en cuenta las horas punta de los días laborables.' },
      { title: 'Vuelos tempranos desde el este', text: 'Entre semana, el tráfico de salida de East Auckland aumenta pronto por la mañana. Reserve la hora de recogida que prefiera y lo planificamos en torno a ella.' },
      { title: 'Toda la familia, un vehículo', text: 'Las furgonetas llevan hasta 11 pasajeros con equipaje, y las sillas infantiles son gratuitas si se piden al reservar.' },
    ],
  },
  papakura: {
    name: 'Papakura', short: 'Papakura',
    seoTitle: 'Shuttle de Papakura al Aeropuerto de Auckland — traslado privado',
    seoDesc: 'Shuttle privado entre Papakura y el Aeropuerto de Auckland. Recogidas puerta a puerta en Papakura, Takanini, Drury, Karaka y Conifer Grove. Precio fijo, seguimiento de vuelos, 24/7, reserva online.',
    intro: 'Desde Papakura el aeropuerto queda a un corto trayecto por autopista, pero solo si alguien conduce. Su shuttle le recoge en la puerta y le lleva directo a la terminal, sin aparcamiento que pagar mientras está fuera.',
    points: [
      { title: 'Un trayecto corto por autopista', text: 'Fuera de hora punta, el recorrido por la Southern Motorway y el desvío al aeropuerto es rápido. Las mañanas de los días laborables son más lentas, así que deje margen.' },
      { title: 'Sin aparcar en el aeropuerto', text: 'Deje el coche en casa. Si reserva la ida y la vuelta juntas, un conductor le estará esperando cuando aterrice.' },
      { title: 'Drury y Karaka incluidos', text: 'Las urbanizaciones nuevas y las direcciones rurales al sur de Papakura no son problema: el buscador de direcciones de la página de reservas las encuentra.' },
    ],
  },
}
export default {
  nav: { dayTrips: 'Excursiones' },
  footer: { pricing: 'Cómo se calcula el precio' },
  home: {
    tripsEyebrow: 'Más allá de Auckland',
    tripsTitle: 'Excursiones privadas de un día desde Auckland',
    tripsText: 'Reserve un vehículo con conductor para pasar el día en Hobbiton, Rotorua, las cuevas de Waitomo o Matakana.',
    tripsLink: 'Ver todas las excursiones',
  },
  airport: {
    doorEyebrow: 'Puerta a puerta',
    doorTitle: 'Shuttle al aeropuerto puerta a puerta, ida y vuelta',
    doorText: 'Puerta a puerta significa exactamente eso: de la puerta de su casa a la puerta de la terminal, o de llegadas a la puerta de su casa, en un solo vehículo. Sin recoger a otros pasajeros por el camino, sin parada de autobús y sin traslado desde un aparcamiento.',
    priceLink: 'Vea cómo se calcula el precio',
  },
  hobbitonFaqs: [
    { q: '¿Hay autobús de Auckland a Hobbiton?', a: 'Desde Auckland salen excursiones de un día en autocar con horarios fijos y plazas vendidas por persona. Un shuttle privado se cobra por vehículo y sale cuando usted elige, lo que conviene a familias y grupos que viajan juntos.' },
  ],
  cruiseFaqs: [
    { q: '¿Podemos reservar una excursión de un día mientras el barco está en puerto?', a: 'Sí. Podemos recogerle en la terminal de cruceros para una excursión privada de un día y traerle de vuelta antes de la hora límite de embarque. Matakana encaja en una escala corta; Hobbiton requiere el día entero. Llámenos para revisar los horarios con los de su barco.' },
    { q: 'Llegamos en avión el día antes del crucero. ¿Pueden llevarnos primero a un hotel?', a: 'Sí. Reserve el trayecto del aeropuerto al hotel como un viaje y el del hotel a la terminal de cruceros como otro, cada uno con su precio fijo.' },
  ],
  pricing: {
    metaTitle: 'Precios de shuttle en Auckland — cómo funciona el precio fijo',
    metaDesc: 'Cómo calcula Auckland Shuttles el precio de un viaje: un precio fijo según sus direcciones y el tamaño del grupo, visible antes de pagar. Sin taxímetro, sin tarifas dinámicas y con sillas infantiles gratis.',
    eyebrow: 'Precios fijos, visibles antes de pagar',
    title: 'Cómo se calculan',
    accent: 'nuestros precios',
    lead: 'Cada viaje tiene un único precio fijo, calculado a partir de sus direcciones de recogida y destino y mostrado en la página de reservas antes de pagar. Sin taxímetro y sin tarifas dinámicas.',
    factorsEyebrow: 'En qué se basa el precio',
    factorsTitle: 'Qué determina su precio',
    factors: [
      { title: 'Distancia', text: 'El precio se calcula según la distancia por carretera entre sus dos direcciones, así que un trayecto corto cuesta menos que uno largo.' },
      { title: 'Tamaño del grupo y equipaje', text: 'El número de pasajeros y maletas decide el tamaño del vehículo que enviamos. Un vehículo grande cuesta más que uno pequeño.' },
      { title: 'Por vehículo, no por asiento', text: 'Reserva el vehículo completo para su grupo, así que el coste se reparte entre todos los que viajan.' },
      { title: 'Recogidas nocturnas', text: 'Las recogidas entre las 23:00 y las 5:59 llevan un recargo nocturno de $10 a $20 por viaje, según el tamaño del vehículo, que aparece en el precio antes de pagar.' },
      { title: 'Sillas infantiles gratis', text: 'Las sillas para bebés y niños y los elevadores se ofrecen sin coste si se piden al reservar.' },
      { title: 'El total, por adelantado', text: 'El precio de la página de reservas es el total que paga con tarjeta, GST incluido.' },
    ],
    stepsEyebrow: 'Tres pasos',
    stepsTitle: 'Cómo ver su precio',
    steps: [
      { title: 'Introduzca su viaje', text: 'Escriba las direcciones de recogida y destino, la fecha y la hora, y el número de pasajeros y maletas.' },
      { title: 'Vea el precio fijo', text: 'El precio aparece al instante. Añada el viaje de vuelta para ver los dos trayectos juntos.' },
      { title: 'Reserve y pague online', text: 'Pague con tarjeta de forma segura y recibirá la confirmación por correo electrónico.' },
    ],
    faqTitle: 'Preguntas frecuentes sobre precios',
    faqs: [
      { q: '¿Cuánto cuesta un shuttle al Aeropuerto de Auckland?', a: 'Depende de su dirección y del tamaño del grupo, por eso no publicamos una lista de precios. Introduzca su viaje en la página de reservas y el precio fijo aparece en segundos, sin compromiso de reservar.' },
      { q: '¿El precio es por persona?', a: 'No. Le damos un único precio para todo el grupo. El número de pasajeros y maletas influye porque decide qué vehículo necesita.' },
      { q: '¿Cambiará el precio después de reservar?', a: 'No. El precio que paga al reservar es fijo, y el tráfico de ese día no lo cambia.' },
      { q: '¿Y si necesito cancelar?', a: 'Cancele con más de 24 horas de antelación a la recogida y recibirá el reembolso, salvo la comisión de pago con tarjeta. Escríbanos o llámenos con su número de reserva.' },
    ],
    ctaTitle: 'Vea su precio fijo ahora',
  },
}
