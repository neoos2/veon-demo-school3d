// Facts for the home page: veon/client.json (company.contacts, C-…). Nothing here is invented.
export const contacts = {
  phoneHref: "tel:+380973371323",
  phoneText: "+38 097 337 13 23",
  email: "school3d.info@gmail.com",
  address: "м. Львів, вул. Олександра Довженка, 12",
  mapHref: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("вул. Олександра Довженка, 12, Львів"),
  instagram: "https://www.instagram.com/school_3d/",
  facebook: "https://www.facebook.com/school3d/",
} as const;

export const nav = [
  { href: "#day", label: "День у школі" },
  { href: "#levels", label: "Класи" },
  { href: "#values", label: "Чому 3Д" },
  { href: "#beyond", label: "Студії і табори" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const futureNav = ["Вступ", "Вартість"] as const;

export const SOON = "Розділ у розробці";
