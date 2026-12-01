// Edit TOOLS here. Publications are loaded from the published CSV below.
const TOOLS = [
  {
    "title": "Shroom Cards",
    "category": "Design cards",
    "image": "images/cards.webp",
    "alt": "Hands holding illustrated Shroom Cards",
    "body": "A set of design cards that aims to help us explore this shift by encouraging us to reflect on the MtH relationalities in design practice. They present initial starting points to articulate, reflect, and act on different relationalities in MtH design in practice.",
    "link": "shroomcards.html",
    "mediaClass": ""
  },
  {
    "title": "Recipes for Playing Alongside Growth",
    "category": "Play tool",
    "image": "images/recipe-1.webp",
    "alt": "Two hands making moves at the edge of a pink growth block.",
    "body": "Recipes for playing alongside mushrooms are play recipes (potentials) for attuning to and negotiating care alongside mushroom growth.",
    "link": "potentials.html",
    "mediaClass": "recipe-thumb"
  }
];

const PUBLICATIONS_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRKwkKKTjaOgm47Ff3E_oL4wBwzR6VUe3fwh9ZkjbGFD51lZ14NrSoY9K2gV8FugF29mlshHkqbNLEk/pub?output=csv';


function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        field += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      row.push(field);
      field = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') i++;
      row.push(field);
      if (row.some(cell => String(cell).trim() !== '')) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length || row.length) {
    row.push(field);
    if (row.some(cell => String(cell).trim() !== '')) rows.push(row);
  }

  const headers = (rows.shift() || []).map(h => String(h).trim().toLowerCase());
  return rows.map(cells => {
    const obj = {};
    headers.forEach((header, idx) => obj[header] = String(cells[idx] || '').trim());
    return obj;
  });
}


const savedPublications = [{"id": "2026-playing-alongside", "title": "Playing Alongside Mushroom: Chasing Play in Human-Mycelium Encounters for More-than-Human Design", "authors": "Linas Gabrielaitis; Çağlar Genç; Ferran Altarriba Bertran; Velvet Spors; Oğuz Buruk", "year": "2026", "venue": "Proceedings of the 2026 Designing Interactive Systems Conference", "venueshort": "DIS '26", "abstractshort": "We present a two-month interspecies ethnography of playing alongside fungal growth, articulating six play potentials that reveal play as a situated way of knowing with biomaterials and offer design directions for fostering playful More-than-Human relations.", "abstractfull": "More-than-Human (MtH) design increasingly engages biomate-rials such as fungi and algae through practices of noticing, care, and decentering beyond utilitarian framings. We extend this by examining play as a situated inquiry into MtH design. Through a two-month interspecies ethnography of attempting to play along-side fungal growth, and thematic analysis of our experiences, we formulated six play potentials (PPs) that surface playful practices such as making play moves and negotiating care with unpredictable playmates at the boundaries of growth, breaching growth and being surprised by how it’s taken them up, co-making funny, mysterious traces to revisit their change in time, and taking up the challenge of remembering what growth has hidden. Our work contributes (1) an empirical account of play as a situated way of knowing with biomaterials through joyful yet sometimes risky negotiations across temporalities, agencies, and entanglements, and (2) design direc-tions for fostering playful, relational engagements with growing biomaterials.", "image": "/images/2026-playing-alongside.png", "pdf": "/pdfs/2026-playing-alongside.pdf", "doi": "https://doi.org/10.1145/3800645.3813057", "video": "", "projecttags": "More-than-Human; Design; Play; Mushroom", "methodtags": "First-Person Research", "type": "Full Paper", "role": "Main Co-Author, Study Co-Design & Execution", "award": "", "selected": "x"}, {"id": "2025-roles-pursposes-mth", "title": "Exploring Roles and Purposes in More-than-Human Design through a Reflexive Design Studio Experiment", "authors": "Çağlar Genç; Ferran Altarriba Bertran; Oğuz Oz Buruk; Sangwon Jung; Velvet Spors; Juho Hamari", "year": "2025", "venue": "Proceedings of the Academic Mindtrek Conference", "venueshort": "Mindtrek '25", "abstractshort": "We present a reflexive design studio exploring human–non-human relations through the metaphor of a mushroom basket, articulating roles and purposes that offer a practical framework for nuanced More-than-Human (MtH) design.", "abstractfull": "We are witnessing a shift towards a more-than-human (MtH) paradigm in HCI, recognizing non-human beings as interconnected with our existence, from daily life to design. While exciting MtH design works have emerged, they often rely on abstract concepts such as decentering that remain open to interpretation, leaving practical nuances underexplored. To address this, we adopted a bottom-up Research through Design approach—a Reflexive Design Studio—where, as a design team, we created and reflected on conceptual designs using the mushroom basket as a metaphor to explore human–non-human relationalities. From these explorations, we articulated roles (such as humans as materials and non-humans as co-makers) and purposes (such as activism, collective survival, and approximation) that illustrate how MtH design might be practiced with nuance. Relating these to theory and prior work, we contribute an exploratory framework offering generative and critical starting points for future MtH design research to test, contest, expand, and engage with MtH complexities in practice.", "image": "/images/2025-roles-pursposes-mth.png", "pdf": "/pdfs/2025-roles-pursposes-mth.pdf", "doi": "https://dl.acm.org/doi/full/10.1145/3757980.3758003", "video": "", "projecttags": "More-than-Human; Design; Toolkit", "methodtags": "Reflexive Design Studio; First-Person Research", "type": "Full Paper", "role": "Main Co-Author; Designer; Study Co-Design & Execution", "award": "", "selected": "x"}, {"id": "2024-design-abstractions", "title": "Designing our way through abstractions: calling for more practice-based more-than-human design research", "authors": "Çağlar Genç; Ferran Altarriba Bertran; Linas Gabrielaitis; Esthiak Ahmed; Velvet Spors", "year": "2024", "venue": "Proceedings of the Halfway to the Future Conference (HttF)", "venueshort": "HttF '24", "abstractshort": "We argue for practice-based MtH design via five hands-on cases—showing how embodied, situated practice makes MtH theories actionable.", "abstractfull": "Human-computer interaction (HCI) researchers increasingly recognize the importance of attending to other-than-humans in their practice. The More-than-Human (MtH) turn to HCI, seeking to challenge human-centered approaches, is undergoing rapid evolution with exciting advances on many fronts. Yet, abstract notions of MtH theories become quickly messy in practice. Here, we emphasize the need for practice-based MtH design research to unpack these. We discuss five case studies of our own work to illustrate how MtH research can be performed from the bottom up, leaning heavily on hands-on design practice (rather than solely theory-driven reasoning): backpacking in nature, growing mushroom composites, performing with robots as nature companions, walking in a city to attune gravel and geological processes, and playing nature in video games in MtH design contexts. Our contribution, thus, foregrounds the value of embodied, situated, and designerly approaches, encouraging research that makes MtH design actionable from a practical perspective.", "image": "/images/2024-design-abstractions.png", "pdf": "/pdfs/2024-design-abstractions.pdf", "doi": "https://doi.org/10.1145/3686169.3686195", "video": "", "projecttags": "More-than-Human; Design", "methodtags": "First-Person Research", "type": "Pictorial", "role": "Main Co-Author; Framework Creation", "award": "", "selected": "x"}];
