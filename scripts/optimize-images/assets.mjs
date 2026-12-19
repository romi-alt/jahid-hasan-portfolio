// Curated public asset list. Source files live in private-source/ (never deployed).
// Each entry is reviewed for publication suitability and privacy (see docs/image-inventory.md).
export const SRC_WEB = 'private-source/original-images';
export const SRC_CERT = 'private-source/certificates';

/** @type {Array<{id:string, src:string, from:'web'|'cert', category:string, alt:string, caption:string, placement:string, sourcePage:string, crop?:{left:number,top:number,width:number,height:number}}>} */
export const assets = [
  // ---------- profile ----------
  { id: 'portrait-field', from: 'web', src: 'home-01-567328e506dd.jpg', category: 'profile', placement: 'Home hero, About',
    alt: 'Jahid Hasan standing in a green rice field, holding a young lamb', caption: 'Portrait from the original portfolio home page.', sourcePage: 'home' },

  // ---------- laboratory ----------
  { id: 'lab-bench-pipetting', from: 'web', src: 'laboratory-experience-06-0b6251f1bbf6.jpg', category: 'laboratory', placement: 'Experience gallery, Home competencies',
    alt: 'Researcher in a white lab coat working at a laboratory bench with glassware and a microscope', caption: 'Bench work in a teaching and research laboratory.', sourcePage: 'laboratory-experience' },
  { id: 'lab-microscopy-1', from: 'web', src: 'laboratory-experience-20-c111d649e8b2.jpg', category: 'laboratory', placement: 'Experience gallery',
    alt: 'Researcher in a lab coat adjusting a compound microscope', caption: 'Microscopy during laboratory practicals.', sourcePage: 'laboratory-experience' },
  { id: 'lab-microscopy-2', from: 'web', src: 'laboratory-experience-21-4e19f4738553.jpg', category: 'laboratory', placement: 'Experience gallery, Research project',
    alt: 'Researcher in a lab coat seated at a microscope beside a laboratory window', caption: 'Microscopic examination of prepared samples.', sourcePage: 'laboratory-experience' },
  { id: 'lab-molecular-bench', from: 'web', src: 'laboratory-experience-02-dd18cc2dfda2.jpg', category: 'laboratory', placement: 'Experience gallery, Home current research',
    alt: 'Laboratory worker wearing a gown, hair cover and face mask preparing samples beside tube racks', caption: 'Sample handling in a molecular biology laboratory.', sourcePage: 'laboratory-experience' },
  { id: 'repro-ovary-processing', from: 'web', src: 'laboratory-experience-14-6a299795aee0.jpg', category: 'research', placement: 'Reproductive biotechnology project',
    alt: 'Two researchers wearing gloves dissecting reproductive tissue at a laboratory sink', caption: 'Trimming goat ovaries from the reproductive tract before follicle aspiration.', sourcePage: 'laboratory-experience' },
  { id: 'repro-group-session', from: 'web', src: 'laboratory-experience-15-a49c939e5267.jpg', category: 'research', placement: 'Reproductive biotechnology project, Experience gallery',
    alt: 'A group of students and researchers processing tissue samples around a laboratory table', caption: 'Group laboratory session in the Reproductive Biotechnology Laboratory.', sourcePage: 'laboratory-experience' },
  { id: 'repro-goat-ovaries', from: 'web', src: 'laboratory-experience-17-265ca000416a.jpg', category: 'research', placement: 'Reproductive biotechnology project',
    alt: 'Collected goat ovaries arranged in a glass petri dish', caption: 'Goat ovaries collected from an abattoir for follicle assessment.', sourcePage: 'laboratory-experience' },
  { id: 'repro-microscope-field', from: 'web', src: 'laboratory-experience-05-300f3dc9ca57.jpg', category: 'research', placement: 'Reproductive biotechnology project',
    alt: 'Circular microscope field of view photographed through an eyepiece', caption: 'View through the microscope eyepiece during sample evaluation.', sourcePage: 'laboratory-experience' },
  { id: 'animal-goat-handling', from: 'web', src: 'laboratory-experience-09-a27cbadc971f.jpg', category: 'research', placement: 'Experience gallery, Reproductive biotechnology project',
    alt: 'Researcher crouching beside a sheep in a raised pen while preparing a syringe', caption: 'Small-ruminant health management at the farm laboratory.', sourcePage: 'laboratory-experience' },
  { id: 'animal-sheep-pen', from: 'web', src: 'laboratory-experience-08-5b0262e7cde5.jpg', category: 'research', placement: 'Experience gallery',
    alt: 'Sheep standing in a slatted-floor pen at a university farm', caption: 'Sheep and goats housed at the university breeding farm.', sourcePage: 'laboratory-experience' },

  // ---------- applied research ----------
  { id: 'whey-drinks', from: 'web', src: 'research-experience-02-9a7f0694aa90.jpg', category: 'research', placement: 'Dairy innovation project',
    alt: 'Two bottles of flavoured whey drink displayed with apples, an orange and flowers', caption: 'Prototype flavoured whey drinks from the dairy by-product project.', sourcePage: 'research-experience' },

  // ---------- leadership ----------
  { id: 'youth-challenge-group', from: 'web', src: 'imagen-ventures-youth-challenge-2023-09-81a99f5375b0.jpg', category: 'leadership', placement: 'Experience (mentoring), Home beyond research',
    alt: 'Participants and mentors of the Youth Challenge 2023 bootcamp standing in front of a stage backdrop', caption: 'imaGen Ventures Youth Challenge 2023 bootcamp, Dhaka.', sourcePage: 'imagen-ventures-youth-challenge-2023' },
  { id: 'youth-challenge-workshop', from: 'web', src: 'imagen-ventures-youth-challenge-2023-03-5f918e08a739.jpg', category: 'leadership', placement: 'Experience (mentoring)',
    alt: 'Young participants seated around a table with a laptop and a hand-drawn prototype poster', caption: 'Teams developing prototypes during the bootcamp.', sourcePage: 'imagen-ventures-youth-challenge-2023' },
  { id: 'youth-challenge-mentors', from: 'web', src: 'imagen-ventures-youth-challenge-2023-07-36b41200bd08.jpg', category: 'leadership', placement: 'Experience (mentoring)',
    alt: 'Four people standing in front of an event backdrop with UNICEF, Generation Unlimited and imaGen Ventures logos', caption: 'Mentors at the Youth Challenge 2023 bootcamp.', sourcePage: 'imagen-ventures-youth-challenge-2023' },
  { id: 'youth-challenge-pair', from: 'web', src: 'imagen-ventures-youth-challenge-2023-02-0c5e228ea679.jpg', category: 'leadership', placement: 'Experience (mentoring)',
    alt: 'Two young men in formal shirts standing in front of an event backdrop', caption: 'At the imaGen Ventures Youth Challenge event.', sourcePage: 'imagen-ventures-youth-challenge-2023' },

  // ---------- certificates (public, non-sensitive versions) ----------
  { id: 'cert-edinburgh', from: 'cert', src: 'Edinburgh.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Coursera course certificate for Chicken Behaviour and Welfare, authorised by The University of Edinburgh, issued to Jahid Hasan on 22 June 2020', caption: 'Chicken Behaviour and Welfare — Coursera, The University of Edinburgh (2020).', sourcePage: 'award-and-achievements' },
  { id: 'cert-pennstate', from: 'cert', src: 'Penn-State.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Coursera course certificate for Dairy Production and Management, authorised by The Pennsylvania State University, issued to Jahid Hasan on 17 June 2020', caption: 'Dairy Production and Management — Coursera, Penn State (2020).', sourcePage: 'award-and-achievements' },
  { id: 'cert-ucdavis', from: 'cert', src: 'Davis.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Coursera course certificate for Equine Welfare and Management, authorised by the University of California, Davis, issued to Jahid Hasan on 30 June 2020', caption: 'Equine Welfare and Management — Coursera, UC Davis (2020).', sourcePage: 'award-and-achievements' },
  { id: 'cert-genu', from: 'cert', src: 'imaGen.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Generation Unlimited certificate of participation awarded to Jahid Hasan for the GenU Bangladesh imaGen Ventures Youth Challenge on Climate Change Impact 2022', caption: 'Certificate of participation — imaGen Ventures Youth Challenge 2022.', sourcePage: 'award-and-achievements' },
  { id: 'cert-natore', from: 'cert', src: 'Natore.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Certificate of participation in the Natore Photography and Art Exhibition 2019, organised by Chilekotha Film Production', caption: 'Natore Photography & Art Exhibition 2019 — participation.', sourcePage: 'award-and-achievements' },
  { id: 'cert-sunsgraphian', from: 'cert', src: 'SunsGraphian.jpg', category: 'achievements', placement: 'Recognition',
    alt: 'Certificate stating that Jahid Hasan was nominated as a photographer of the SunsGraphian Photography Carnival 2019', caption: 'SunsGraphian Photography Carnival 2019 — nominated photographer.', sourcePage: 'award-and-achievements' },
];

// Photography: published on the candidate's own portfolio "Photography" page. Ownership to be confirmed (see approval checklist).
// Photographs showing identifiable people (including children) are deliberately excluded.
const photo = (id, src, group, alt) => ({ id, from: 'web', src, category: 'photography', placement: `Photography — ${group}`, alt, caption: alt, sourcePage: 'photography', group });
export const photos = [
  photo('ph-butterfly', 'photography-02-3775028b9aa0.jpg', 'Small life', 'A pale butterfly resting on a blade of grass'),
  photo('ph-beetle-flower', 'photography-03-03accd0c892d.jpg', 'Small life', 'A dark beetle on a red flower against green foliage'),
  photo('ph-bugs-leaf', 'photography-13-53083919c650.jpg', 'Small life', 'Several shield bugs gathered on a green leaf'),
  photo('ph-spider-web', 'photography-24-1547c77b4377.jpg', 'Small life', 'A banded orb-weaving spider at the centre of its web'),
  photo('ph-web-dew', 'photography-25-e3e728a9b290.jpg', 'Small life', 'A small spider in a large web among green leaves'),
  photo('ph-mushroom', 'photography-11-1a91619f5847.jpg', 'Small life', 'A single slender mushroom growing among grass'),
  photo('ph-lizard-grass', 'photography-16-c121e73fd3b6.jpg', 'Wildlife', 'A large lizard resting in tall grass'),
  photo('ph-skink', 'photography-18-df9e816fd079.jpg', 'Wildlife', 'A small lizard on a tangle of dry stems and green shoots'),
  photo('ph-wading-bird', 'photography-27-1da99a6a66d3.jpg', 'Wildlife', 'A long-billed bird foraging in wet vegetation'),
  photo('ph-bird-flight', 'photography-31-e5b5c02f382f.png', 'Wildlife', 'A bird taking flight low over a green rice field'),
  photo('ph-tree-birds', 'photography-15-4ccbbe9110ee.jpg', 'Wildlife', 'Small birds perched on bare branches against a blue sky'),
  photo('ph-aircraft-bird', 'photography-26-79a75bbd391b.jpg', 'Wildlife', 'A bird and a turboprop aircraft crossing an overcast sky'),
  photo('ph-rainbow', 'photography-22-fae12d12a3d6.jpg', 'Landscape and sky', 'A rainbow over a line of trees under a stormy sky'),
  photo('ph-lightning', 'photography-28-c866d12cefc3.jpg', 'Landscape and sky', 'A lightning strike behind palm trees in a violet night sky'),
  photo('ph-milky-way', 'photography-34-e76c222e0743.jpg', 'Landscape and sky', 'The Milky Way above silhouetted grasses'),
  photo('ph-forest-road', 'photography-14-0ae2df353422.jpg', 'Landscape and sky', 'A narrow road through a tall tree-lined avenue'),
  photo('ph-river-boats', 'photography-32-2ee1bf9faadb.jpg', 'Landscape and sky', 'Many small boats on a tree-lined waterway'),
  photo('ph-jump-rainbow', 'photography-17-c00cb592b88f.jpg', 'Landscape and sky', 'A silhouetted figure jumping in front of a rainbow'),
  photo('ph-water-plants', 'photography-01-3a7e673ed8fb.jpg', 'Field and still life', 'Floating aquatic plants on shallow water'),
  photo('ph-rice-hands', 'photography-04-258247c04f45.jpg', 'Field and still life', 'Cupped hands holding harvested rice grains'),
  photo('ph-tea-flowers', 'photography-07-d4fcf059d7cc.jpg', 'Field and still life', 'A cup of tea on the grass beside pink flowers'),
  photo('ph-mortar', 'photography-10-75b23e97e4aa.jpg', 'Field and still life', 'A wooden mortar and pestle with fruit and spices'),
];
