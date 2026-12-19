# 02 — Design benchmarks

**Method.** Each site was loaded in Chromium at 1440×900 on 19 December 2026. For each one I captured the first screen (`screenshots/benchmarks/`) and extracted navigation, H1, fonts and profile links (`evidence/benchmarks.json`). Cookie banners were left untouched, and nothing behind a login or bot check was accessed.

**Coverage.** 10 sites loaded. Five more could not be assessed:
- the Peñagaricano lab (UW–Madison): "under maintenance" on the day, with its research page returning 404
- UC Davis Animal Genomics and Biotechnology, and the Van Eenennaam profile: Cloudflare challenge, not bypassed
- MIT Burge lab: network tunnel failure
- the Copenhagen evogenomics page: 404

The judgements below are a designer's assessment of what was visible, not usability data.

| # | Site | Institution | Field | Visual strengths | IA / navigation | Publications | Research communication | Credibility signals | Worth adapting | Weaknesses to avoid |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [Extavour Lab](https://www.extavourlab.com/) | Harvard | Evo-devo, reproductive systems | Calm grey and lilac; generous white space; one authentic lab video in the hero | 9 flat items (People, Research, Publications, Media, Teaching, Lab News, Lab Photos, Join Us, Contact) | Separate page | One plain-language paragraph defines the lab's question | Dated news items, real photos, preprint links | A **one-paragraph research statement** up front; dated news | Decorative blob banner; small body type |
| 2 | [Duan Functional Genomics Lab](https://blogs.cornell.edu/duanlab/) | Cornell | Animal functional genomics, epigenetics | Institutional red band with a quiet white body; a serif heading | 8 uppercase items | "Our publications" page | Paragraph plus a **schematic concept figure** (epigenetics → outcomes) | Institution branding, a figure of the research model | The **concept figure** linking mechanism to outcome (already adapted: the framework figure) | Long, dense paragraph; WordPress template feel |
| 3 | [Animal Breeding and Genomics, WUR](https://www.wur.nl/en/chair-groups/animal-breeding-and-genomics) | Wageningen | Animal breeding, genomics | Strong single photograph (chickens); clear "Go quickly to" panel | Mega-menu plus a quick-links card | Linked to the WUR research portal | Themes listed as focus groups | Institutional scale, many staff | **Quick-links panel** for task-driven visitors (Research, Education, Publications, Contact) | Corporate density; 6,270 px page |
| 4 | [Pritchard Lab](https://web.stanford.edu/group/pritchardlab/home.html) | Stanford | Statistical and evolutionary genomics | Plain HTML, Times; content-first | 8 tabs (Home, Research, Publications, Software, Data, Contact, Members, Join) | Full list; **Software** and **Data** tabs | **Questions framed as questions**, illustrated with real figures from papers | Software (STRUCTURE), data, textbook | **Research questions** with real figures; Software and Data as evidence | Dated look; no mobile care |
| 5 | [Animal Genomics, ETH Zurich](https://ag.ethz.ch/) | ETH Zurich | Livestock genomics | Institutional system; group photo carousel | News & Events, The Group, People, Education, Research, Publications | Separate page | News-led | Group photo, news, teaching | **Education as a first-class nav item** (as committees look for it) | Carousel; cookie banner covers content |
| 6 | [Academic Pages template](https://academicpages.github.io/) | (Template used by many PhD students) | Any | Minimal; sidebar identity card | Publications, Talks, Teaching, Portfolio, Blog, CV | One page per publication, generated from Markdown | Short bio | **Sidebar profile links: Google Scholar, ORCID, PubMed, GitHub** | **Identity links** (ORCID, Scholar, GitHub) beside the name; Talks as their own list | Generic look; placeholder avatar typical of forks |
| 7 | [Department of Genetics](https://www.gen.cam.ac.uk/) | Cambridge | Genetics | Restrained serif headings; real lab photographs | 11 items | Not on the home page | Cards for research, undergraduate and postgraduate | University branding | Real lab photography as a credibility signal | Cookie modal blocks the first view |
| 8 | [Global genomics and animal breeding group](https://vet.ed.ac.uk/roslin/research/divisions/quantitative-biology/global-genomics-and-animal-breeding-group) | Edinburgh (Roslin) | Animal breeding, quantitative genetics | University template | Breadcrumb-heavy; side navigation | People, Research, Publications | Project list by species and country | Projects with funders | **Projects named with species, place and funder** (only when verified) | Generic institutional template |
| 9 | [Teichmann Lab](https://www.teichlab.org/) | Cambridge / Sanger | Genomics and AI | Full-bleed hero | 12 items including Data | Separate page | Mission statement | Data and the Human Cell Atlas | Clear **mission line** | **Stock DNA-helix hero** and all-caps headline: generic "science" decoration to avoid |
| 10 | [The Roslin Institute](https://www.ed.ac.uk/roslin) | Edinburgh | Animal science | Institutional | Mega-menu | — | Themes | Institutional scale | — | Cookie banner; heavy chrome |

## Benchmark for an exceptional contemporary academic portfolio (synthesis)

1. **Identity in one line.** Name, role, institution, and a precise field label that matches documented methods. The best sites do not overstate.
2. **Research statement first.** One paragraph framed as questions (Extavour, Pritchard), ideally with one real figure (Pritchard, Duan). Decorative imagery does not do this job (Teichmann's stock helix is the counter-example).
3. **Checkable evidence.** Publications, software, data, talks (Pritchard and Academic Pages treat these as navigation items).
4. **Identity links next to the name.** ORCID, Google Scholar, GitHub (Academic Pages). None of the lab sites relies on ResearchGate alone.
5. **Task-driven navigation.** Research · Publications · Education/Teaching · People/About · Contact (ETH, WUR's quick links).
6. **Restraint.** None of the strong benchmarks uses glassmorphism, glows, stat strips or animated badges. Credibility comes from content density, real photographs and figures.
7. **Freshness.** Dated news or updates (Extavour, ETH).

## Where Jahid's site stands

- **Ahead of most benchmarks on:**
  - accessibility (axe-clean, keyboard-complete)
  - performance
  - mobile quality
  - evidence-linked skills
  - honesty labels
- **Behind on:**
  - identity links (ORCID, Scholar)
  - a question-led research statement
  - a checkable artefact (software, data, abstract)
  - restraint in decoration
  - a news or updates signal

The decorative "premium" layer moves the site *away from* the benchmark set rather than towards it.
