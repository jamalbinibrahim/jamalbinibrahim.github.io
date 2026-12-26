// PUBLIC FILE: anyone can read this, comments included. Keep client names, exact values and
// unannounced projects out of it until there is written approval.
// To show a photo: put it in assets/photos/ and set photo:'assets/photos/your-file.jpg'.
const PROJECTS = [
  { title:['Destination','Expansion'], sector:'Leisure and tourism, Dubai', value:'Over AED 100M', role:'Project Manager', years:'2025 to now',
    text:'Design-phase leadership for a large visitor destination, keeping design, operations and regulators working to one brief.',
    scope:['Design-phase coordination','Stakeholder and operator alignment','Authority engagement','Capacity growth for visitors'],
    did:'I steer the design phase and bring together 15+ stakeholders from design, operations and regulatory teams, so that decisions are made once and carried into the next stage.',
    hard:'Each group needs something different from the same space. Settling those needs during design avoids variations during construction.',
    result:'Design phase in progress.', art:'plaza', photo:'' },
  { title:['High-Rise','Renovation'], sector:'Office building, Dubai', value:'AED 50M to 100M', role:'Project Manager', years:'2023 to 2026',
    text:'Full renovation of an operational 12-storey building, with structure, interiors and services delivered as one package.',
    scope:['Structural strengthening','Interior fit-out','Complete MEP upgrade','Testing, commissioning and handover'],
    did:'I led the full renovation for the client, combining structural strengthening, fit-out and MEP into one integrated package under a single programme.',
    hard:'The building was operational. Structural, interior and services work all depended on each other in the same floors.',
    result:'Three major scopes delivered as one integrated package.', art:'tower', photo:'' },
  { title:['Buildings','& Networks'], sector:'Public facilities and infrastructure, Dubai', value:'About AED 50M', role:'Project Manager', years:'2023 to 2026',
    text:'Visitor and operational buildings delivered at the same time as the roads, sewerage and water networks that serve them.',
    scope:['Visitor buildings','Operational buildings','Road network','Sewerage and water networks'],
    did:'I managed several buildings and three infrastructure networks at the same time, coordinating contractors, consultants and authority approvals.',
    hard:'Buildings cannot open without their networks, so the two programmes had to finish together.',
    result:'Completed on schedule, with greater capacity for the site.', art:'networks', photo:'' },
  { title:['Mountain','Trails'], sector:'Eco-tourism and public realm, UAE', value:'Under AED 20M', role:'Project Manager', years:'2024 to 2026',
    text:'More than 20 km of mountain biking and hiking trails with the supporting infrastructure visitors need.',
    scope:['Mountain bike trails','Hiking trails','Supporting infrastructure','Handover to operations'],
    did:'I managed delivery of the trails and their supporting infrastructure from planning through to handover.',
    hard:'Linear work across mountain terrain has little access and few places to store materials, so logistics drive the programme.',
    result:'Trails completed and contributing to eco-tourism in the area.', art:'trails', photo:'' }
];
const STAGES = [
  { label:'Plan and tender', head:['It is won on paper','before it is built.'], text:'I prepare and review the BOQ, cost estimate and tender documents, then lead the technical and commercial evaluation so the right contractor is chosen for the right reasons.', list:['BOQ and estimates','Tender evaluation','Permits and NOCs'], img:'p1-sketch', cap:'Drawing' },
  { label:'Structure', head:['Problems are cheaper','when seen early.'], text:'Schedules run in Primavera P6 with critical path and earned value analysis, so a slipping activity is caught and recovered before it reaches the handover date.', list:['Critical path control','Quality inspections','HSE oversight'], img:'p2-wash', cap:'Frame' },
  { label:'Fit-out and control', head:['The contract protects','the whole project.'], text:'As Employer’s Representative on FIDIC contracts, I assess variations, claims and extensions of time, certify payments and issue notices on time.', list:['Variations and claims','Payment certification','Value engineering'], img:'p3-wash', cap:'Facade and fit-out' },
  { label:'Handover', head:['Finished means','signed off.'], text:'Testing and commissioning, snagging and the Taking-Over Certificate come first. Then I follow the building through its Defects Liability Period.', list:['Testing and commissioning','Taking-Over Certificate','Defects liability'], img:'p4-wash', cap:'Handed over' }
];
