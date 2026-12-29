/*
  ALL EDITABLE CONTENT LIVES IN THIS FILE.
  Everything marked PLACEHOLDER is dummy data: replace it before going live.
*/

export const site = {
  name: 'Kamla Shree Build',
  description: 'Pre-engineered steel buildings, solar structures, canopies, dock systems, industrial fans and storage, designed, made and erected by one team.',
  // PLACEHOLDER contact details
  email: 'hello@kamlashreebuild.example',
  salesEmail: 'projects@kamlashreebuild.example',
  careersEmail: 'careers@kamlashreebuild.example',
  phone: '+91 00000 00000',
  address: ['Plot 00, Industrial Area', 'Your City, State 000000', 'India'],
  hours: 'Monday to Saturday, 9:30 am to 6:30 pm',
  // Set to false once the figures, projects and team below are real.
  showSampleNotes: true,
};

// PLACEHOLDER figures
export const stats = [
  { value: '150+', label: 'projects delivered' },
  { value: '24,000', unit: 'MT', label: 'fabrication capacity a year' },
  { value: '200+', label: 'people in plant and on site' },
  { value: '12', label: 'states worked in' },
];

// Add certificates here once you hold them, e.g. { name: 'ISO 9001:2015', note: 'Quality management' }.
// The Manufacturing page shows the section only when this list has entries.
export const certifications = [];

export const solutions = [
  {
    slug: 'steel-buildings', name: 'Steel buildings', image: 'frame', alt: 'Red steel portal frames of a large building being erected beside a mobile crane',
    line: 'Factories, warehouses and multi-storey frames, cut and drilled in the plant and bolted together on site.',
    intro: 'A pre-engineered building puts steel only where the load needs it. Columns and rafters taper with the bending force, so the frame is lighter than one built from standard rolled sections, and every piece arrives ready to bolt.',
    points: [['Clear floors', 'Wide spans without internal columns, so racking, machines and vehicles go where you want them.'], ['Bolted on site', 'Welding stays in the plant. The site team lifts, aligns and tightens.'], ['Room to grow', 'End frames can be designed for a future bay, so an extension does not mean demolition.'], ['Crane ready', 'Brackets and runway beams are designed in from the first drawing.']],
    uses: ['Factories', 'Warehouses', 'Cold storage', 'Aircraft hangars', 'Multi-storey buildings', 'Process structures', 'Data centres'],
    specs: [['Frame', 'Tapered built-up I-sections, or hot-rolled sections where the loads call for them'], ['Secondary steel', 'Cold-formed Z and C purlins and girts'], ['Envelope', 'Profiled sheet, standing seam or insulated panel'], ['Design codes', 'IS 800, IS 875, IS 1893, or MBMA and AISC on request']],
  },
  {
    slug: 'solar-structures', name: 'Solar structures', image: 'solar', alt: 'Rows of solar panels on red steel mounting posts',
    line: 'Mounting for ground, rooftop and carport arrays, designed for the wind and soil at your site.',
    intro: 'Panels are bought on output, but the structure decides whether they are still aligned in twenty years. We design mounting for the actual wind zone, soil and tilt, then supply it in kits that crews can assemble quickly.',
    points: [['Site-specific design', 'Post depth and section size follow your soil report and wind zone.'], ['Corrosion protection', 'Galvanising chosen for the ground and air conditions at the plant.'], ['Tolerance built in', 'Slotted connections take up uneven ground without site cutting.'], ['Kitted dispatch', 'Parts are bundled by row, so crews are not sorting steel in a field.']],
    uses: ['Ground-mounted plants', 'Factory rooftops', 'Solar carports', 'Agri-solar', 'Floating solar'],
    specs: [['Layouts', 'Fixed tilt and seasonal tilt, portrait or landscape'], ['Foundations', 'Driven post, cast pile or ballast'], ['Finish', 'Hot-dip galvanised or zinc-alloy coated steel'], ['Loads', 'Wind to IS 875 Part 3']],
  },
  {
    slug: 'fuel-station-canopies', name: 'Fuel station canopies', image: 'canopy', alt: 'Fuel station with a wide red-edged canopy over its pumps',
    line: 'Canopies with clean fascias, integrated lighting and drainage, installed around a working forecourt.',
    intro: 'A canopy is the first thing a driver sees and the last thing an operator wants to repair. We keep the columns few, the drainage inside the columns, and the fascia straight.',
    points: [['Fewer columns', 'Long cantilevers keep lanes open for trucks and buses.'], ['Hidden drainage', 'Rainwater runs through the structure, not down the fascia.'], ['Lighting ready', 'Ceiling panels are set out around the light fittings.'], ['Phased erection', 'Work can be split so part of the forecourt stays open.']],
    uses: ['Fuel stations', 'Highway retail', 'CNG stations', 'EV charging hubs', 'Fleet depots', 'Toll plazas'],
    specs: [['Structure', 'Single or twin column rows with cantilever beams'], ['Ceiling', 'Linear metal panel system'], ['Fascia', 'Composite panel, ready for brand graphics'], ['Drainage', 'Concealed gutters and downpipes']],
  },
  {
    slug: 'dock-and-door-systems', name: 'Dock and door systems', image: 'dock', alt: 'Trucks at a row of warehouse loading docks',
    line: 'Levelers, shelters, sectional doors and shutters that keep trucks moving and weather out.',
    intro: 'Loading bays lose time and conditioned air at the same spot. We plan the dock as one system: pit, leveler, shelter, door and bumper sized around the vehicles you actually receive.',
    points: [['Matched to your fleet', 'Leveler travel is set from your truck bed heights.'], ['Sealed openings', 'Shelters close the gap between vehicle and wall.'], ['Safe by design', 'Bumpers, wheel guides and interlocks are part of the layout.'], ['One interface', 'Pits, frames and doors are coordinated on the building drawings.']],
    uses: ['Distribution centres', 'E-commerce fulfilment', 'Cold storage', 'Pharma warehouses', 'FMCG hubs', 'Manufacturing'],
    specs: [['Levelers', 'Hydraulic, swing lip or telescopic lip'], ['Shelters', 'Curtain or inflatable'], ['Doors', 'Insulated sectional, rolling shutter and high-speed'], ['Safety', 'Bumpers, wheel guides, traffic lights']],
  },
  {
    slug: 'industrial-fans', name: 'Industrial fans', image: 'fan', alt: 'Large ceiling fan under the red steel roof of a warehouse',
    line: 'Large, slow HVLS fans that move air across the whole floor instead of one hot corner.',
    intro: 'A high-volume, low-speed fan moves a wide column of air gently. One large fan can serve floor area that would otherwise need many small ones, with less noise and simpler wiring.',
    points: [['Even airflow', 'Air reaches the floor and spreads, so the whole bay feels it.'], ['Quiet running', 'Large blades turn slowly, so people can still talk beneath them.'], ['Planned with the roof', 'Mounting loads are checked against the frame before anything is hung.'], ['Simple control', 'Variable speed, singly or in groups.']],
    uses: ['Factories', 'Warehouses', 'Assembly halls', 'Hangars', 'Sports arenas', 'Livestock sheds'],
    specs: [['Diameter', '10 to 24 ft'], ['Drive', 'Gearless or geared motor'], ['Control', 'Variable speed, single or grouped'], ['Mounting', 'Rafter, purlin bridge or truss']],
  },
  {
    slug: 'storage-systems', name: 'Storage systems', image: 'racking', alt: 'Warehouse aisle between tall pallet racks with a forklift',
    line: 'Pallet racking, shelving and mezzanines planned together with the building around them.',
    intro: 'The cheapest square metre in a warehouse is the one above your head. We plan racking alongside the frame, so column grid, clear height, aisles and floor loads work together from the start.',
    points: [['Grid and rack aligned', 'Building columns fall inside rack lines, not in the aisles.'], ['Right system for the stock', 'Selective, drive-in or multi-tier, chosen by turnover and pick size.'], ['Floor loads checked', 'Rack leg loads are given to the slab designer early.'], ['Built to change', 'Beam levels adjust as your product mix changes.']],
    uses: ['Warehouses', 'Retail and e-commerce', 'Automotive parts', 'Pharma and FMCG', 'Cold storage', 'Spares stores'],
    specs: [['Racking', 'Selective, double-deep, drive-in'], ['Shelving', 'Long-span and multi-tier'], ['Mezzanines', 'Bolted steel with deck or grating'], ['Long goods', 'Cantilever racks']],
  },
];

export const process = [
  { name: 'Enquiry', text: 'We go through use, size, site and budget, and tell you early if something will not work.', get: 'Budget estimate' },
  { name: 'Design', text: 'Engineers model the frame and connections, then draw the general arrangement and anchor bolt plan.', get: 'GA drawings' },
  { name: 'Approval', text: 'You or your consultant review the design. Quantities are frozen once it is signed.', get: 'Signed drawings and BOQ' },
  { name: 'Fabrication', text: 'Plate is cut, fitted, welded, blasted and painted, with an inspection at every step.', get: 'Inspection records' },
  { name: 'Dispatch', text: 'Steel is marked and loaded in erection order, so the first piece needed is the first one off the truck.', get: 'Packing lists' },
  { name: 'Erection', text: 'Frames go up, are aligned and bolted, then purlins, roof and walls follow bay by bay.', get: 'Weekly progress report' },
  { name: 'Handover', text: 'We walk the building with you, close the snag list and hand over the documents.', get: 'As-built file' },
];

// PLACEHOLDER projects
export const projects = [
  { name: 'Clear-span distribution centre', type: 'Steel buildings', place: 'Haryana', year: '2025', image: 'peb', alt: 'White steel-clad distribution building with a truck yard', text: 'A column-free floor with docks on one gable and space reserved for a second phase.', facts: [['Floor area', '2,700 m²'], ['Clear span', '36 m'], ['Eave height', '10 m']] },
  { name: 'Process plant pipe rack', type: 'Heavy structures', place: 'Gujarat', year: '2025', image: 'piperack', alt: 'Three-level red steel pipe rack carrying grey and yellow pipes', text: 'Three pipe levels on hot-rolled frames, spliced to suit transport and lifted in sequence.', facts: [['Length', '88 m'], ['Levels', '3'], ['Steel', '640 MT']] },
  { name: 'Nine-storey steel frame', type: 'Multi-storey', place: 'Uttar Pradesh', year: '2024', image: 'tower', alt: 'Nine-storey steel frame with glazing complete on the lower floors', text: 'Façade work started on the lower floors while the frame was still rising above.', facts: [['Storeys', '9'], ['Grid', '8 × 8 m'], ['Height', '36 m']] },
  { name: 'Twin-span truss bridge', type: 'Heavy structures', place: 'Assam', year: '2024', image: 'bridge', alt: 'Red steel truss bridge crossing water on concrete piers', text: 'Through-truss spans, trial-assembled at the plant before they left for the river.', facts: [['Spans', '2 × 48 m'], ['Truss depth', '8 m'], ['Joints', 'Bolted']] },
  { name: 'Ground-mounted solar plant', type: 'Solar', place: 'Rajasthan', year: '2024', image: 'solar', alt: 'Solar array on open sandy ground', text: 'Fixed-tilt tables on driven posts, bundled by row for quick assembly.', facts: [['Capacity', '12 MWp'], ['Tilt', '24°'], ['Finish', 'Galvanised']] },
  { name: 'Highway fuel forecourt', type: 'Canopies', place: 'Madhya Pradesh', year: '2023', image: 'canopy', alt: 'Highway fuel station canopy with cars at the pumps', text: 'Four columns carry the full canopy, leaving clear lanes for trucks.', facts: [['Canopy', '26 × 14 m'], ['Columns', '4'], ['Clearance', '5.5 m']] },
];

// PLACEHOLDER team
export const team = [
  { group: 'Directors', people: [
    { name: 'Arvind Malhotra', role: 'Managing Director', text: 'Sets direction and stays close to every major project, from first meeting to handover.' },
    { name: 'Meera Kulkarni', role: 'Director, Operations', text: 'Runs the plant and keeps fabrication and site schedules in step.' },
    { name: 'Rohan Bedi', role: 'Director, Engineering', text: 'Leads structural design and signs off how each frame carries its load.' } ] },
  { group: 'Management', people: [
    { name: 'Sanjana Rao', role: 'Head of Sales', text: 'First contact for new enquiries and tenders.' },
    { name: 'Imran Qureshi', role: 'Head of Projects', text: 'Owns programme, site teams and weekly reporting.' },
    { name: 'Kavita Nair', role: 'Finance Lead', text: 'Looks after budgets, billing and purchasing control.' },
    { name: 'Dev Prakash', role: 'Quality and Safety Lead', text: 'Has the authority to stop work, in the plant or on site.' },
    { name: 'Anita Joseph', role: 'People Lead', text: 'Hiring, training and welfare for plant and site crews.' } ] },
];

export const articles = [
  { slug: 'peb-or-conventional-steel', title: 'Pre-engineered or conventional steel: how to choose', kind: 'Guide', image: 'frame', alt: 'Steel frame under construction', summary: 'The span, the loads and the programme usually settle it. Here is what to look at first.',
    body: [['Start with the shape of the building', 'A single-storey building with a regular grid and a wide clear span is where a pre-engineered system does best. Its members taper to follow the bending force, so there is little idle steel.'], ['Then look at the loads', 'Heavy cranes, several floors, large pipe loads or vibrating equipment often favour hot-rolled or heavier built-up sections. Many plants use both: a pre-engineered hall beside a conventional process structure.'], ['Count the time, not only the tonnes', 'Fabrication can run while foundations are being cast. That overlap is usually worth more than a small difference in steel rate, because the building starts earning sooner.'], ['Questions to settle first', 'Will the building be extended? Will equipment hang from the roof? Is the site hard to reach? Clear answers here change the design more than any catalogue choice.']] },
  { slug: 'steel-building-rfq-checklist', title: 'What to include when you ask for a steel building quote', kind: 'Checklist', image: 'factory', alt: 'Steel beams on trestles inside a fabrication hall', summary: 'Send these details up front and the quotes you receive can actually be compared.',
    body: [['Size and use', 'Give width, length and clear height, and say whether each is measured inside or outside. Describe what happens in the building, since that drives ventilation, doors and fire requirements.'], ['Site', 'Share the location, access road width, soil report if you have one, and anything overhead such as power lines. Wind and seismic loads follow from the location.'], ['Loads', 'List crane capacity and hook height, solar panels on the roof, suspended ducts or conveyors, and any mezzanine.'], ['Envelope', 'State roof and wall type, insulation, skylights, gutters and paint system. This is where quotes differ most without saying so.'], ['Scope', 'Be explicit about who does foundations, anchor bolts, unloading, erection, cranes and scaffolding. Ask each bidder to list exclusions.']] },
  { slug: 'understanding-is-800-and-is-2062', title: 'IS 800 and IS 2062 in plain language', kind: 'Standards', image: 'tower', alt: 'Multi-storey steel frame', summary: 'One tells you how to design with steel. The other tells you which steel you are buying.',
    body: [['IS 800 is the design code', 'It sets out how members and connections in general steel construction are checked for strength, stability and movement. The 2007 edition is built on the limit state method.'], ['IS 2062 is the material standard', 'It covers hot-rolled structural steel and names grades by yield strength. E250 has a nominal minimum yield of 250 MPa, E350 of 350 MPa, with slightly lower values for thicker plate.'], ['Why the grade matters', 'A higher grade can reduce weight where strength governs. Where deflection governs it may not help, because stiffness is practically the same for all structural steels.'], ['What to ask for', 'Ask for mill test certificates, and for heat numbers that can be traced from the certificate to the plate in your building.']] },
  { slug: 'planning-warehouse-docks', title: 'Planning loading docks before the slab is poured', kind: 'Guide', image: 'dock', alt: 'Trucks reversed onto loading docks', summary: 'Dock mistakes are cast in concrete. Five decisions to make while they are still pencil lines.',
    body: [['Know your vehicles', 'Measure the bed heights of the trucks you receive, loaded and empty. The dock height and leveler travel both come from that range.'], ['Count the peak, not the average', 'Dock numbers should come from the busiest hour and the time each truck occupies a bay.'], ['Leave turning room', 'The yard needs enough depth for a truck to reverse in one movement. A tight yard slows every arrival.'], ['Drain away from the building', 'Water should never collect at the dock face. If the approach slopes towards the wall, plan a channel drain.'], ['Fix pit details early', 'Leveler pits need embedded steel angles and conduits. Freeze the model before the slab drawings are issued.']] },
];
