export type MaterialData = {
  label: string
  labelGenitive: string // "otkup X-a" - genitiv
  wasteSubcategory: string
  wasteCategory: string
  description: string
}

export const materials: Record<string, MaterialData> = {
  'gvozdje': {
    label: 'Staro gvožđe',
    labelGenitive: 'starog gvožđa',
    wasteSubcategory: 'gvozdje',
    wasteCategory: 'metali',
    description: 'Otkup i prodaja starog gvožđa, čelika i metalnog otpada. Povežite se sa registrovanim sakupljačima metala.',
  },
  'aluminijum': {
    label: 'Aluminijum',
    labelGenitive: 'aluminijuma',
    wasteSubcategory: 'aluminijum',
    wasteCategory: 'obojeni-metali',
    description: 'Otkup i prodaja aluminijumskog otpada. Pronađite kupce i prodavce aluminijuma u vašem gradu.',
  },
  'bakar': {
    label: 'Bakar',
    labelGenitive: 'bakra',
    wasteSubcategory: 'bakar',
    wasteCategory: 'obojeni-metali',
    description: 'Otkup i prodaja bakarnog otpada. Pronađite registrovane sakupljače bakra i obojenih metala.',
  },
  'auto-otpad': {
    label: 'Auto otpad',
    labelGenitive: 'auto otpada',
    wasteSubcategory: 'auto-otpad',
    wasteCategory: 'posebni-tokovi',
    description: 'Otkup auto otpada — vozila, karoserija, rezervnih delova i metalnog otpada iz automobila. Registrovani auto otpadi u Srbiji.',
  },
  'kablovi': {
    label: 'Kablovi i žica',
    labelGenitive: 'kablova i žice',
    wasteSubcategory: 'kablovi',
    wasteCategory: 'obojeni-metali',
    description: 'Otkup otpadnih kablova, bakarnih i aluminijumskih žica. Registrovani sakupljači kablova.',
  },
  'papir-karton': {
    label: 'Papir i karton',
    labelGenitive: 'papira i kartona',
    wasteSubcategory: 'papir',
    wasteCategory: 'nemetali',
    description: 'Otkup otpadnog papira, kartona i papirne ambalaže. Sakupljači papirnog otpada u Srbiji.',
  },
  'plastika': {
    label: 'Plastika',
    labelGenitive: 'plastike',
    wasteSubcategory: 'plastika',
    wasteCategory: 'nemetali',
    description: 'Otkup plastičnog otpada — PET, PP, PE, PVC i ostale vrste plastike.',
  },
  'staklo': {
    label: 'Staklo',
    labelGenitive: 'stakla',
    wasteSubcategory: 'staklo',
    wasteCategory: 'nemetali',
    description: 'Otkup otpadnog stakla i staklene ambalaže. Registrovani sakupljači staklenog otpada.',
  },
  'elektronski-otpad': {
    label: 'Elektronski otpad',
    labelGenitive: 'elektronskog otpada',
    wasteSubcategory: 'elektronski-otpad',
    wasteCategory: 'posebni-tokovi',
    description: 'Otkup e-otpada — računari, televizori, bela tehnika i ostala električna i elektronska oprema.',
  },
  'gume': {
    label: 'Otpadne gume',
    labelGenitive: 'otpadnih guma',
    wasteSubcategory: 'otpadne-gume',
    wasteCategory: 'posebni-tokovi',
    description: 'Otkup otpadnih guma za vozila. Registrovani sakupljači guma u skladu sa zakonskom regulativom.',
  },
  'akumulatori': {
    label: 'Stari akumulatori',
    labelGenitive: 'starih akumulatora',
    wasteSubcategory: 'olovni-akumulatori',
    wasteCategory: 'posebni-tokovi',
    description: 'Otkup istrošenih olovnih akumulatora. Propisno zbrinjavanje akumulatora prema propisima o otpadu.',
  },
  'otpadna-ulja': {
    label: 'Otpadna ulja',
    labelGenitive: 'otpadnih ulja',
    wasteSubcategory: 'otpadna-ulja',
    wasteCategory: 'posebni-tokovi',
    description: 'Otkup otpadnih motornih i industrijskih ulja. Sakupljači otpadnih ulja sa dozvolom za upravljanje opasnim otpadom.',
  },
}

export const cities: Record<string, string> = {
  'beograd': 'Beograd',
  'novi-sad': 'Novi Sad',
  'nis': 'Niš',
  'kragujevac': 'Kragujevac',
  'subotica': 'Subotica',
  'zrenjanin': 'Zrenjanin',
  'pancevo': 'Pančevo',
  'cacak': 'Čačak',
  'kraljevo': 'Kraljevo',
  'smederevo': 'Smederevo',
  'leskovac': 'Leskovac',
  'valjevo': 'Valjevo',
  'sabac': 'Šabac',
  'novi-pazar': 'Novi Pazar',
  'vranje': 'Vranje',
}
