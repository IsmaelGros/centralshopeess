export interface BlogPost {
    slug: string;
    title: string;
    category: 'Preapertura' | 'Mejora' | 'Actualización' | 'Evento' | 'Avance';
    date: string;
    excerpt: string;
    content: string;
    featured?: boolean;
    image?: string;
    readingTime?: string;
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'la-digitalizacion-del-sector-energetico-b2b',
        title: 'La digitalización del sector energético B2B',
        category: 'Actualización',
        date: '2026-02-05',
        readingTime: '5 min',
        excerpt: 'Cómo la tecnología está transformando la relación entre estaciones de servicio y proveedores, eliminando procesos manuales y optimizando márgenes.',
        image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=1600',
        content: `
## Transformación en la cadena de suministro

El sector de las estaciones de servicio ha operado tradicionalmente con procesos fragmentados. La comunicación con proveedores se basa a menudo en llamadas telefónicas, mensajes de texto y correos electrónicos dispersos que dificultan el seguimiento y la conciliación.

### Hacia un ecosistema conectado

Shopeess propone una centralización real. Al digitalizar el catálogo de proveedores y unificar los canales de pedido, las estaciones ganan:
- **Visibilidad total**: Precios actualizados en tiempo real y comparativa inmediata entre proveedores.
- **Eficiencia operativa**: Reducción del tiempo dedicado a compras en un 40%, permitiendo a los encargados centrarse en la venta y atención al cliente.
- **Control de stock**: Evitar roturas de stock mediante datos predictivos y alertas automatizadas.

### El impacto en los márgenes
En un mercado donde cada céntimo cuenta, la digitalización elimina ineficiencias que hasta ahora eran aceptadas como "el coste de hacer negocios". Shopeess transforma este coste en rentabilidad directa para el punto de venta.
        `
    },
    {
        slug: 'lanzamiento-fase-preapertura-cdmx',
        title: 'Shopeess inicia su pre-apertura para estaciones de servicio',
        category: 'Preapertura',
        date: '2026-01-31',
        readingTime: '6 min',
        featured: true,
        excerpt: 'Arrancamos la pre-apertura de Shopeess con un objetivo claro: crear una nueva central de compras digital para estaciones de servicio y preparar acuerdos con grandes proveedores del sector.',
        image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?auto=format&fit=crop&q=80&w=1600',
        content: `
En el ecosistema de las estaciones de servicio, la compra a proveedores sigue siendo un proceso fragmentado: múltiples interlocutores, poca visibilidad de precios y escasa capacidad de negociación individual.

Shopeess nace para cambiar este escenario. Estamos construyendo una plataforma digital de compras B2B, diseñada específicamente para tiendas de estación de servicio, que centraliza pedidos, proveedores y condiciones en un único entorno.

Actualmente nos encontramos en fase de pre-apertura.

## ¿Qué significa esta pre-apertura?

La pre-apertura es una fase clave antes del lanzamiento oficial. En este periodo queremos:

- Validar el interés real de los puntos de venta
- Construir una base sólida de estaciones activas
- Analizar cómo se está comprando hoy (canales, familias, rangos de precios)
- Preparar negociaciones con grandes proveedores con datos reales

Para ello, hemos creado un canal de difusión de WhatsApp, que será nuestro principal medio de comunicación durante esta etapa.

## El canal de WhatsApp: el centro de la pre-apertura

El canal de WhatsApp de Shopeess no es un grupo abierto ni un chat. Es un canal de difusión oficial, donde solo el equipo de Shopeess publica información relevante, garantizando que el usuario solo reciba contenido de valor sin notificaciones innecesarias.

En este canal compartiremos:
- Avances reales del desarrollo de la plataforma y nuevas funcionalidades.
- El tráiler oficial de Shopeess y material exclusivo tras las cámaras.
- Invitaciones a demos online en directo donde podrás interactuar con el equipo.
- Acceso prioritario a la plataforma cuando abramos la beta.
- Comunicaciones sobre acuerdos con proveedores de primer nivel.

👉 Unirme al canal de comunicación de WhatsApp

## Un proyecto colaborativo
Shopeess se está construyendo con y para las estaciones de servicio. La pre-apertura es solo el primer paso de un proyecto que busca aportar transparencia, eficiencia y poder de negociación al punto de venta. Durante estas sesiones de demo, recogeremos el feedback de los primeros usuarios para priorizar las herramientas que realmente impactan en su cuenta de resultados.

Si quieres formar parte desde el inicio y ser uno de los pioneros en digitalizar tu punto de venta con la central de compras más innovadora, este es el momento.

        `
    },
    {
        slug: 'acuerdo-estrategico-logistica-ultima-milla',
        title: 'Primeros acuerdos logísticos estratégicos',
        category: 'Avance',
        date: '2026-01-20',
        readingTime: '4 min',
        excerpt: 'Aseguramos la eficiencia en el transporte de mercancías desde proveedores hasta el punto de venta con partners logísticos líderes.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1600',
        content: `
## Logística: El corazón del marketplace

Para que Shopeess sea un éxito, la entrega debe ser impecable. Hemos iniciado conversaciones y pre-acuerdos con operadores logísticos que entienden las necesidades de las estaciones de servicio: capilaridad, puntualidad y cuidado del producto.

### Beneficios para el proveedor
Los proveedores que se unan a nuestra red podrán acceder a rutas consolidadas, reduciendo sus costes de transporte al agrupar pedidos de múltiples estaciones en zonas geográficas próximas. Esto permite realizar entregas más frecuentes con menores costes operativos.

### Beneficios para la estación
Se acabaron las múltiples recepciones de mercancía a distintas horas. Shopeess trabaja para consolidar entregas y hacer que la recepción de stock sea un proceso fluido y controlado. La trazabilidad en tiempo real permite saber exactamente qué viene en camino y cuándo llegará, eliminando la incertidumbre en la gestión del almacén.

### Ultima milla eficiente
Nuestra estrategia se centra en optimizar el último tramo de la entrega, donde normalmente se pierde la mayor eficiencia. Mediante algoritmos de agrupación de pedidos, logramos que el reparto sea sostenible y rentable para todos los actores implicados.

Además, estamos explorando la integración de sistemas de seguimiento autónomo y notificaciones inteligentes para que el punto de venta pueda prepararse para la recepción sin interrumpir el flujo de clientes en pista o en tienda. La logística no es solo transporte; es sincronización.
        `
    },
    {
        slug: 'optimizacion-precios-central-compras',
        title: 'Poder de compra agrupado: El enfoque Shopeess',
        category: 'Mejora',
        date: '2026-01-10',
        readingTime: '7 min',
        excerpt: '¿Cómo conseguiremos mejores precios para tu estación? Analizamos el modelo de economía de escala aplicado al retail energético.',
        image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=1600',
        content: `
## La fuerza del volumen

Shopeess no es solo software; es una comunidad de compradores. Al agrupar la demanda de cientos de estaciones de servicio, podemos negociar con grandes proveedores de alimentación, lubricantes y accesorios en condiciones que ninguna estación individual podría soñar.

### Transparencia de precios
En nuestra plataforma, verás el ahorro directo. Sin comisiones ocultas. El objetivo es que el margen de beneficio de la estación crezca gracias a una compra más inteligente.

### El modelo de Central de Compras Digital
Tradicionalmente, solo las grandes banderas tenían acceso a precios preferenciales. Shopeess democratiza este acceso:
- **Precios por volumen**: Descuentos automáticos al alcanzar hitos grupales de compra.
- **Acceso a marcas líderes**: Acuerdos directos con fabricantes eliminando intermediarios innecesarios.
- **Logística optimizada**: Al concentrar pedidos, los proveedores reducen sus costes de entrega, un ahorro que se traslada directamente al punto de venta.

### Ventajas Competitivas
Este enfoque permite a las estaciones independientes y pequeños grupos competir en igualdad de condiciones con los gigantes del sector. Al reducir el coste de adquisición, el punto de venta puede mejorar su margen comercial o trasladar parte del ahorro al consumidor final, aumentando su volumen de clientes.

La tecnología de Shopeess actúa como el motor de negociación que las estaciones individuales no tienen tiempo de gestionar. Nosotros nos encargamos de la búsqueda de las mejores condiciones mientras tú te centras en la operativa diaria de tu tienda.
        `
    },
    {
        slug: 'shopeess-presente-en-foros-del-sector',
        title: 'Presentación en asociaciones del sector',
        category: 'Evento',
        date: '2025-12-15',
        readingTime: '3 min',
        excerpt: 'El equipo de Shopeess comienza su gira de presentaciones con las principales asociaciones de estaciones de servicio españolas.',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1600',
        content: `
## Escuchando al sector

No queremos construir Shopeess en una oficina aislada. Hemos comenzado a reunirnos con presidentes y miembros de asociaciones regionales para entender sus bloqueos actuales y adaptar nuestra tecnología a su realidad diaria.

### Recepción positiva y feedback directo
La respuesta ha sido unánime: el sector necesita digitalización urgente. Las estaciones de servicio quieren centrarse en atender a sus clientes y gestionar sus tiendas de forma profesional, no en pelearse con albaranes de papel y docenas de proveedores distintos.

### Próximos pasos con las asociaciones
Estamos diseñando programas piloto específicos para los asociados, ofreciendo ventajas exclusivas a quienes nos acompañen en estas primeras fases de validación. El objetivo es que la plataforma sea un reflejo fiel de las necesidades del mercado y un aliado estratégico para el crecimiento de sus negocios.

A través de estos foros, Shopeess se posiciona como el estándar tecnológico para la compra centralizada, atrayendo no solo a más estaciones sino también a proveedores de primer nivel que buscan canales de venta eficientes y digitalizados.

Pronto anunciaremos fechas de webinars específicos para resolver dudas técnicas y operativas antes del lanzamiento de la beta cerrada.
        `
    }
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
    return blogPosts.find(post => post.slug === slug);
};

export const getBlogPostsByCategory = (category: string): BlogPost[] => {
    const sortedPosts = [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (category === 'Todos') return sortedPosts;
    return sortedPosts.filter(post => post.category === category);
};

export const getFeaturedPost = (): BlogPost | undefined => {
    return blogPosts.find(post => post.featured);
};

export const getSortedBlogPosts = (): BlogPost[] => {
    return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
