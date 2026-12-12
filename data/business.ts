const commercialNumber = "528122014297";

export const business = {
  name: "Mary Joe's Bakery",
  facebookUrl: "https://www.facebook.com/maryjoesbakery/",
  phone: "+52 81 2201 4297",
  phoneHref: `tel:+${commercialNumber}`,
  whatsappNumber: commercialNumber,
  whatsappMessage: "Hola, Mary Joe's Bakery. Me gustaría recibir información sobre sus productos y pasteles.",
  email: "m.pozas@hotmail.com",
  emailHref: "mailto:m.pozas@hotmail.com",
  address: "Missouri 506 Ote., Col. Del Valle, C.P. 66220, San Pedro Garza García, Nuevo León, México",
  serviceArea: "San Pedro Garza García, Nuevo León, México",
  mapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Missouri%20506%20Ote.%2C%20Col.%20Del%20Valle%2C%20C.P.%2066220%2C%20San%20Pedro%20Garza%20Garc%C3%ADa%2C%20Nuevo%20Le%C3%B3n%2C%20M%C3%A9xico",
  hours: null as string | null,
} as const;
