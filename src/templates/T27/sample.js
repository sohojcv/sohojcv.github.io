// Everything here is invented: no real person, company, school or brand.
const uri = (svg) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const job = (role, company, location, start, end, desc, bullets) => ({ role, company, location, start, end, desc, bullets });

export const sample = {
  basics: {
    name: 'Nusrat Example', title: '', email: 'nusrat@example.com', phone: '01XXX XXX XXX', address: '',
    links: ['example.com/portfolio'], linkedin: '', github: '', portfolio: '', photo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 340\" width=\"300\" height=\"340\"><rect width=\"300\" height=\"340\" fill=\"#b9bfc4\"/><circle cx=\"150\" cy=\"120\" r=\"66\" fill=\"#7b8389\"/><path d=\"M30 340c0-90 55-135 120-135s120 45 120 135z\" fill=\"#6a7278\"/></svg>"),
    summary: 'Brand and marketing professional leading a skincare brand and its sub-brands. Skilled in social media strategy, retail branding and campaign execution, with a focus on growth through storytelling and customer-first marketing.',
  },
  experience: [
    job('Assistant Manager', 'Example Consumer Ltd', '', 'Jan 2025', 'Current', 'Area of expertise: Brand Strategy and Advertising', [
      'Lead brand management and marketing for the main brand and two sub-brands.',
      'Plan and run social media strategies, content calendars and campaigns across digital platforms.',
      'Develop retail branding and in-store activations to strengthen brand presence.',
      'Coordinate with creative, design and digital teams for consistent communication.',
      'Research the market and consumer behaviour to match strategy with audience needs.',
      'Manage campaign rollouts, creator collaborations and promotions.',
      'Track brand performance and report recommendations for growth and positioning.',
    ]),
    job('Content Strategist', 'Example Consumer Ltd', '', 'Jan 2022', 'Feb 2025', 'Area of expertise: Digital Branding', [
      'Built social media content strategies for six brands according to demand.',
      'Prepared the monthly content calendar and delivered every piece on it.',
      'Planned campaigns and activations together with the brand teams.',
      'Worked with internal departments to deliver fully integrated campaigns.',
      'Planned short videos and arranged photo shoots to brand requirements.',
    ]),
    job('Copy Writer', 'Sample Media Group', '', 'Dec 2019', 'Dec 2021', 'Area of expertise: Content Management, Copywriting', [
      'Created and edited original copy for digital and print platforms.',
      'Researched each topic so content was accurate and on message.',
      'Developed campaign concepts with designers and creative teams.',
      'Kept tone and messaging consistent throughout production.',
      'Wrote video scripts suited to the audience.',
    ]),
    job('Executive', 'Sample Hospitality', '', 'Nov 2017', 'Apr 2019', 'Area of expertise: HR and Training', [
      'Managed recruitment, onboarding and training of restaurant staff.',
      'Maintained employee records, attendance logs and personal files.',
      'Ensured dress code and workplace standards were followed.',
      'Counselled employees and issued notices when necessary.',
      'Drafted and updated company policies in line with labour law.',
      'Ran compliance training and awareness sessions.',
      'Investigated workplace irregularities and resolved them.',
      'Designed outlet gardens and supervised their upkeep.',
    ]),
  ],
  education: [
    { degree: 'Masters of Science (M.Sc.)', school: 'Example College', end: '2018', result: 'CGPA 3.20' },
    { degree: 'Bachelor of Science (BSc)', school: 'Example College', end: '2016', result: 'CGPA 3.20' },
    { degree: 'Higher Secondary Certificate (HSC)', school: 'Sample College', end: '2009', result: 'GPA 3.20' },
    { degree: 'Secondary School Certificate (SSC)', school: 'Sample High School', end: '2007', result: 'GPA 4.44' },
  ],
  projects: [{
    name: 'First brand video', link: '', image: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 21 21\" width=\"21\" height=\"21\"><path d=\"M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM8 0h1v1h-1zM10 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM16 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM13 2h1v1h-1zM14 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM7 3h1v1h-1zM11 3h1v1h-1zM12 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM0 7h1v1h-1zM3 7h1v1h-1zM5 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM11 8h1v1h-1zM12 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM1 9h1v1h-1zM2 9h1v1h-1zM6 9h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM12 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM0 10h1v1h-1zM3 10h1v1h-1zM5 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM13 10h1v1h-1zM15 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM15 12h1v1h-1zM18 12h1v1h-1zM20 12h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM6 13h1v1h-1zM7 13h1v1h-1zM11 13h1v1h-1zM12 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM0 14h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM10 15h1v1h-1zM13 15h1v1h-1zM15 15h1v1h-1zM18 15h1v1h-1zM20 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h1v1h-1zM15 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM7 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM16 19h1v1h-1zM17 19h1v1h-1zM0 20h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1z\"/></svg>"),
    desc: 'My own idea: the first video commercial for a haircare brand. From concept to storyboard, wardrobe planning and set colours, with support from my supervisor and the creative team.',
  }],
  languages: [{ name: 'Bangla', level: 'Native' }, { name: 'English', level: 'Fluent' }],
  software: ['Strong command in MS Office', 'Google Docs & Sheets', 'Canva', 'AI writing tools'],
  skills: [], hobbies: [], certifications: [], internships: [], volunteer: [], trainings: [], workshops: [], custom: [],
  brands: [
    { name: 'NOVA', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#c8102e\"><circle cx=\"100\" cy=\"55\" r=\"34\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">NOVA</text></g></svg>") },
    { name: 'Bloomy', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#d81b3f\"><path d=\"M100 18l40 66H60z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">Bloomy</text></g></svg>") },
    { name: 'AQUIRA', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#1c9ad6\"><rect x=\"66\" y=\"22\" width=\"68\" height=\"68\" rx=\"16\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">AQUIRA</text></g></svg>") },
    { name: 'daily+', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#2fb8c4\"><path d=\"M100 18c34 30 40 64 0 72-40-8-34-42 0-72z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">daily+</text></g></svg>") },
    { name: 'citrus', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#f15a29\"><circle cx=\"100\" cy=\"55\" r=\"34\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">citrus</text></g></svg>") },
    { name: 'LittleStar', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#1f3f8f\"><path d=\"M100 18l40 66H60z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"28\" text-anchor=\"middle\">LittleStar</text></g></svg>") },
    { name: 'BOS', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#222\"><rect x=\"66\" y=\"22\" width=\"68\" height=\"68\" rx=\"16\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">BOS</text></g></svg>") },
    { name: 'SHIELD', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#2b59a8\"><path d=\"M100 18c34 30 40 64 0 72-40-8-34-42 0-72z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">SHIELD</text></g></svg>") },
    { name: 'derma', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#d6489a\"><circle cx=\"100\" cy=\"55\" r=\"34\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">derma</text></g></svg>") },
    { name: 'LEAF', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#12463a\"><path d=\"M100 18l40 66H60z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">LEAF</text></g></svg>") },
    { name: 'ARIA', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#333\"><rect x=\"66\" y=\"22\" width=\"68\" height=\"68\" rx=\"16\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">ARIA</text></g></svg>") },
    { name: 'Hema', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#8e1c3a\"><path d=\"M100 18c34 30 40 64 0 72-40-8-34-42 0-72z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">Hema</text></g></svg>") },
    { name: 'NOIR', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#c9971c\"><circle cx=\"100\" cy=\"55\" r=\"34\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">NOIR</text></g></svg>") },
    { name: 'Thyra', logo: uri("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 150\" width=\"200\" height=\"150\"><g fill=\"#b4232a\"><path d=\"M100 18l40 66H60z\"/><text x=\"100\" y=\"140\" font-family=\"Arial\" font-weight=\"700\" font-size=\"34\" text-anchor=\"middle\">Thyra</text></g></svg>") },
  ],
  references: [
    { name: 'Reference Name', role: 'Executive Director, Example Ltd', phone: '01XXX XXX XXX' },
    { name: 'Second Reference', role: 'Head of Marketing, Sample Ltd', phone: '01XXX XXX XXX' },
  ],
};
