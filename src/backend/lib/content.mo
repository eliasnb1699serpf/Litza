import Runtime "mo:core/Runtime";
import Types "../types/content";

module {
  // Contenido estático del despacho Litza — identidad 100% mexicana,
  // enfocada en arbitraje, derecho y economía.
  public let businessInfo : Types.BusinessInfo = {
    name = "Litza";
    tagline = "Arbitraje, derecho y economía";
    phone = "+52 6631631486";
    email = "contacto@litza.mx";
    address = "Avenida Paseo de los Triunfadores 116, Cumbres 5to Sector, 64610 Monterrey, NL, México";
    openingHours = [
      { days = "Lunes a viernes"; hours = "8:00 - 18:00" },
      { days = "Sábado"; hours = "9:00 - 16:00" },
      { days = "Domingo"; hours = "Cerrado" },
    ];
  };

  public let services : [Types.Service] = [
    {
      id = 0;
      name = "Arbitraje comercial";
      description = "Resolución de controversias entre empresas mediante arbitraje nacional e internacional.";
      price = "Desde $15,000 MXN";
      duration = "Por caso";
    },
    {
      id = 1;
      name = "Arbitraje de inversión";
      description = "Defensa y representación en disputas de inversión ante tribunales arbitrales.";
      price = "A convenir";
      duration = "Por caso";
    },
    {
      id = 2;
      name = "Derecho corporativo";
      description = "Constitución de sociedades, contratos y cumplimiento normativo para empresas.";
      price = "Desde $8,000 MXN";
      duration = "Por proyecto";
    },
    {
      id = 3;
      name = "Derecho laboral";
      description = "Asesoría en relaciones laborales, contratos y solución de conflictos internos.";
      price = "Desde $6,000 MXN";
      duration = "Por consulta";
    },
    {
      id = 4;
      name = "Consultoría económica";
      description = "Análisis económico aplicado a litigios, valuaciones y peritajes.";
      price = "A convenir";
      duration = "Por proyecto";
    },
    {
      id = 5;
      name = "Análisis de datos empresariales";
      description = "Diagnóstico y análisis de datos para la toma de decisiones estratégicas.";
      price = "Desde $10,000 MXN";
      duration = "Por proyecto";
    },
    {
      id = 6;
      name = "Solución de problemas internos";
      description = "Mediación y gestión de conflictos internos en organizaciones.";
      price = "Desde $7,000 MXN";
      duration = "Por sesión";
    },
    {
      id = 7;
      name = "Mediación y conciliación";
      description = "Facilitación de acuerdos entre partes para evitar litigios prolongados.";
      price = "Desde $5,000 MXN";
      duration = "Por sesión";
    },
  ];

  public let team : [Types.TeamMember] = [
    {
      id = 0;
      name = "Lic. Itzel Ramírez";
      role = "Socia fundadora · Arbitraje";
      bio = "Especialista en arbitraje comercial e inversión con más de 15 años de experiencia en tribunales nacionales e internacionales.";
      photo = "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
    {
      id = 1;
      name = "Mtro. Diego Hernández";
      role = "Socio · Derecho corporativo";
      bio = "Experto en derecho corporativo y laboral, enfocado en la solución de conflictos internos de las empresas.";
      photo = "https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
    {
      id = 2;
      name = "Dra. Valeria Soto";
      role = "Directora de análisis económico";
      bio = "Economista con doctorado, lidera el análisis de datos empresariales y la consultoría económica del despacho.";
      photo = "https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
    {
      id = 3;
      name = "Lic. Alejandro Neri Serrano";
      role = "Cofundador · Fiscalía";
      bio = "Especialista en materia fiscal, con amplia experiencia en la defensa y representación de contribuyentes ante autoridades fiscales, así como en la resolución de controversias y procedimientos ante la fiscalía.";
      photo = "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
  ];

  public let testimonials : [Types.Testimonial] = [
    {
      id = 0;
      author = "Grupo Industrial MX";
      quote = "Litza resolvió nuestra controversia arbitral con una estrategia clara y resultados excepcionales. Altamente recomendados.";
    },
    {
      id = 1;
      author = "Comercializadora del Bajío";
      quote = "El análisis de datos empresariales que realizaron transformó la manera en que tomamos decisiones. Profesionales de primer nivel.";
    },
    {
      id = 2;
      author = "Constructora Andrade";
      quote = "Gracias a su mediación resolvimos un conflicto interno que llevaba años. Su enfoque humano y técnico marcó la diferencia.";
    },
  ];

  public let gallery : [Types.GalleryImage] = [
    {
      id = 0;
      url = "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Nuestro equipo en sesión de trabajo";
    },
    {
      id = 1;
      url = "https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Sala de juntas del despacho";
    },
    {
      id = 2;
      url = "https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Análisis de datos empresariales";
    },
    {
      id = 3;
      url = "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Audiencia de arbitraje";
    },
    {
      id = 4;
      url = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Biblioteca jurídica";
    },
    {
      id = 5;
      url = "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Recepción del despacho";
    },
  ];

  public func validateBookingRequest(name : Text, contact : Text) {
    if (name == "" or contact == "") {
      Runtime.trap("El nombre y los datos de contacto son obligatorios");
    };
  };
};
