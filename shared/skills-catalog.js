// ==========================================================================
// UNIVERSAL SKILLS CATALOG, TEMPLATES, ICON MIGRATION & SVG SANITIZER
// Separated cleanly from user-selected skills stored in Firebase RTDB
// ==========================================================================

export const LEGACY_ICON_MAP = {
  design: 'pen-tool',
  code: 'code',
  photo: 'camera',
  chat: 'message-circle',
  cube: 'box',
  idea: 'lightbulb'
};

export const SKILL_TYPES = [
  { id: 'technical', label: 'Technical' },
  { id: 'professional', label: 'Professional' },
  { id: 'personal', label: 'Personal Strength' },
  { id: 'hobby', label: 'Hobby' },
  { id: 'other', label: 'Other' }
];

export const DEFAULT_SKILLS_CONFIG = {
  layout: 'cards',        // cards | compact | list | categories | chips
  colsDesktop: 6,
  colsTablet: 3,
  colsMobile: 2,
  showProficiency: false,
  showExperience: false,
  showFeatured: true,
  collapsibleCategories: false
};

// Complete 22-Category Universal Skill Catalog
export const SKILL_CATALOG = [
  {
    category: 'Technology & Software',
    type: 'technical',
    skills: [
      ['Programming', 'code', 'Writing clean, efficient software logic'],
      ['Web Development', 'globe', 'Building modern, responsive websites'],
      ['Frontend Development', 'layout-template', 'Crafting interactive user interfaces'],
      ['Backend Development', 'server', 'Designing reliable APIs and server systems'],
      ['Full-Stack Development', 'layers', 'End-to-end web application development'],
      ['Mobile App Development', 'smartphone', 'Creating Android & iOS mobile apps'],
      ['Software Engineering', 'terminal', 'Architecture, testing & maintainable code'],
      ['Database Management', 'database', 'Modeling, querying & optimizing databases'],
      ['Cloud Computing', 'cloud', 'Deploying scalable cloud infrastructure'],
      ['DevOps', 'workflow', 'CI/CD automation & release pipelines'],
      ['Cybersecurity', 'shield-check', 'Protecting systems, apps & user data'],
      ['Software Testing', 'bug', 'QA automation & defect prevention'],
      ['API Development', 'plug', 'REST, GraphQL & third-party integrations'],
      ['System Administration', 'settings', 'Managing servers, OS & IT environments'],
      ['Networking', 'network', 'Configuring routers, protocols & security'],
      ['Game Development', 'gamepad-2', 'Interactive 2D/3D gameplay engineering'],
      ['Computer Literacy', 'monitor', 'Confident everyday computing & digital tools'],
      ['Technical Support', 'headset', 'Troubleshooting hardware & software issues']
    ]
  },
  {
    category: 'Artificial Intelligence & Data',
    type: 'technical',
    skills: [
      ['Artificial Intelligence', 'brain', 'Intelligent automation & smart systems'],
      ['Machine Learning', 'brain-circuit', 'Predictive modeling & algorithm training'],
      ['Deep Learning', 'network', 'Neural networks & complex pattern recognition'],
      ['Data Science', 'chart-scatter', 'Extracting insights from structured data'],
      ['Data Analytics', 'chart-no-axes-combined', 'Turning raw data into clear decisions'],
      ['Data Visualization', 'chart-pie', 'Communicating trends through clear charts'],
      ['Prompt Engineering', 'message-square-code', 'Crafting effective instructions for AI models'],
      ['Automation', 'workflow', 'Streamlining repetitive tasks & workflows'],
      ['Robotics', 'bot', 'Autonomous systems & embedded control'],
      ['Natural Language Processing', 'languages', 'Text understanding, search & chatbots'],
      ['Computer Vision', 'scan-eye', 'Image recognition & visual intelligence'],
      ['Big Data', 'database', 'Handling large-scale distributed datasets'],
      ['Business Intelligence', 'chart-line', 'Executive dashboards & KPI reporting'],
      ['Generative AI', 'sparkles', 'Creating content & workflows with GenAI'],
      ['Statistical Analysis', 'calculator', 'Probability, testing & quantitative rigor']
    ]
  },
  {
    category: 'Design & Creativity',
    type: 'professional',
    skills: [
      ['UI/UX Design', 'pen-tool', 'User-centered digital product experiences'],
      ['Graphic Design', 'palette', 'Visual layouts, posters & brand assets'],
      ['Product Design', 'box', 'Functional & delightful product concepts'],
      ['Interaction Design', 'mouse-pointer-click', 'Intuitive flows & micro-interactions'],
      ['Motion Design', 'clapperboard', 'Dynamic transitions & visual storytelling'],
      ['3D Modeling', 'boxes', 'Sculpting assets, scenes & product renders'],
      ['Animation', 'film', 'Bringing stories & characters to life'],
      ['Illustration', 'brush', 'Custom digital & hand-drawn artwork'],
      ['Branding', 'fingerprint', 'Memorable identities & visual guidelines'],
      ['Logo Design', 'pen-tool', 'Distinctive marks & brand symbols'],
      ['Typography', 'type', 'Expressive hierarchy & legible type systems'],
      ['Prototyping', 'layout-template', 'Interactive mockups for fast validation'],
      ['Design Thinking', 'lightbulb', 'Human-centered problem framing'],
      ['Fashion Design', 'shirt', 'Apparel styling, sketching & textiles'],
      ['Interior Design', 'armchair', 'Harmonious, functional living spaces'],
      ['User Research', 'scan-search', 'Interviews, testing & behavioral insights'],
      ['Visual Communication', 'eye', 'Clear storytelling through imagery'],
      ['Creative Direction', 'compass', 'Guiding cohesive aesthetic vision']
    ]
  },
  {
    category: 'Photography, Media & Entertainment',
    type: 'professional',
    skills: [
      ['Photography', 'camera', 'Light, composition & candid moments'],
      ['Videography', 'video', 'Capturing sharp, cinematic video stories'],
      ['Video Editing', 'film', 'Pacing, cuts, grading & sound sync'],
      ['Photo Editing', 'image', 'Color correction & tonal refinement'],
      ['Cinematography', 'clapperboard', 'Framing, lighting & visual mood'],
      ['Content Creation', 'file-pen', 'Engaging posts, reels & educational media'],
      ['Filmmaking', 'film', 'Directing narrative & documentary projects'],
      ['Image Retouching', 'wand-sparkles', 'Clean, natural portrait & product retouch'],
      ['Podcasting', 'podcast', 'Recording, hosting & audio storytelling'],
      ['Music Production', 'music', 'Arranging, mixing & mastering tracks'],
      ['Singing', 'mic-vocal', 'Expressive vocal performance'],
      ['Dancing', 'music-2', 'Rhythm, choreography & stage presence'],
      ['Acting', 'drama', 'Character expression & performance craft'],
      ['Sound Design', 'audio-lines', 'Atmospheric audio & crisp sound effects'],
      ['Storytelling', 'book-open', 'Shaping memorable, emotional narratives'],
      ['Journalism', 'newspaper', 'Accurate reporting & investigative writing'],
      ['Live Streaming', 'radio', 'Engaging real-time broadcasts & events'],
      ['Scriptwriting', 'scroll-text', 'Dialogue, structure & screen stories']
    ]
  },
  {
    category: 'Business & Entrepreneurship',
    type: 'professional',
    skills: [
      ['Entrepreneurship', 'rocket', 'Turning new ideas into sustainable ventures'],
      ['Business Development', 'trending-up', 'Building partnerships & growth channels'],
      ['Business Strategy', 'target', 'Long-term positioning & competitive edge'],
      ['Business Planning', 'clipboard-list', 'Roadmaps, goals & execution frameworks'],
      ['Leadership', 'users', 'Inspiring & guiding teams with clarity'],
      ['Team Management', 'users-round', 'Coordinating roles, morale & delivery'],
      ['Operations Management', 'settings', 'Running smooth, scalable daily processes'],
      ['Project Management', 'clipboard-check', 'Delivering scope on time & on budget'],
      ['Product Management', 'package', 'Prioritizing value for users & business'],
      ['Risk Management', 'shield-alert', 'Identifying & mitigating key risks'],
      ['Decision Making', 'git-branch', 'Clear, balanced judgment under pressure'],
      ['Negotiation', 'handshake', 'Finding fair, win-win agreements'],
      ['Networking', 'network', 'Growing authentic professional connections'],
      ['Client Management', 'contact-round', 'Building lasting client trust & retention'],
      ['Strategic Planning', 'compass', 'Aligning actions with long-term vision'],
      ['Business Consulting', 'briefcase-business', 'Advising teams on growth & efficiency'],
      ['Supply Chain Management', 'truck', 'Logistics, sourcing & vendor coordination'],
      ['Resource Management', 'boxes', 'Optimizing time, budget & team capacity']
    ]
  },
  {
    category: 'Sales, Marketing & E-Commerce',
    type: 'professional',
    skills: [
      ['Sales', 'shopping-cart', 'Consultative selling & closing deals'],
      ['Digital Marketing', 'megaphone', 'Multi-channel online growth campaigns'],
      ['Social Media Marketing', 'share-2', 'Growing engaged online communities'],
      ['Search Engine Optimization', 'search', 'Improving organic search visibility'],
      ['Content Marketing', 'file-text', 'Attracting audiences with valuable content'],
      ['Email Marketing', 'mail', 'Targeted newsletters & nurture sequences'],
      ['Market Research', 'chart-pie', 'Understanding customers & competitors'],
      ['Advertising', 'megaphone', 'High-impact paid & brand campaigns'],
      ['Brand Management', 'badge-check', 'Keeping voice, look & trust consistent'],
      ['E-Commerce', 'store', 'Managing online stores & conversions'],
      ['Retail Management', 'shopping-bag', 'Store operations, display & customer flow'],
      ['Customer Relationship Management', 'contact', 'Organizing leads & customer follow-ups'],
      ['Customer Service', 'headset', 'Helpful, empathetic customer support'],
      ['Inventory Management', 'package-check', 'Tracking stock levels & replenishment'],
      ['POS & Billing', 'receipt-text', 'Accurate checkout & invoice handling'],
      ['Merchandising', 'tags', 'Product presentation & pricing strategy'],
      ['Lead Generation', 'user-plus', 'Building healthy sales pipelines'],
      ['Public Relations', 'messages-square', 'Shaping positive public & media presence']
    ]
  },
  {
    category: 'Finance & Accounting',
    type: 'professional',
    skills: [
      ['Accounting', 'calculator', 'Recording & verifying financial transactions'],
      ['Bookkeeping', 'notebook', 'Organized day-to-day ledgers & records'],
      ['Financial Management', 'wallet', 'Healthy cash flow & capital planning'],
      ['Financial Planning', 'chart-line', 'Goal-based savings & wealth roadmaps'],
      ['Banking', 'landmark', 'Everyday banking, loans & reconciliation'],
      ['Budget Management', 'wallet-cards', 'Forecasting & tracking spending limits'],
      ['Tax Management', 'receipt', 'Accurate filings & tax compliance'],
      ['Auditing', 'clipboard-check', 'Independent review of financial accuracy'],
      ['Investment Analysis', 'chart-candlestick', 'Evaluating risk, return & opportunities'],
      ['Financial Reporting', 'file-chart-column', 'Clear balance sheets & profit reports'],
      ['Payroll Management', 'banknote', 'Timely, compliant salary processing'],
      ['Cost Management', 'coins', 'Controlling expenses & improving margins'],
      ['Insurance', 'shield-check', 'Protection planning & policy guidance'],
      ['Financial Literacy', 'book-open', 'Smart everyday money habits'],
      ['Procurement', 'shopping-cart', 'Vendor sourcing & purchase negotiation']
    ]
  },
  {
    category: 'Education & Academic',
    type: 'professional',
    skills: [
      ['Teaching', 'graduation-cap', 'Making complex ideas easy to grasp'],
      ['Tutoring', 'presentation', 'One-on-one academic coaching & support'],
      ['Research', 'microscope', 'Systematic inquiry & evidence analysis'],
      ['Academic Writing', 'file-pen', 'Clear papers, essays & citations'],
      ['Curriculum Development', 'book-copy', 'Structuring engaging learning programs'],
      ['Mentoring', 'users', 'Supporting others in career & personal growth'],
      ['Training', 'clipboard-list', 'Practical workshops & skill building'],
      ['Public Speaking', 'mic', 'Confident, engaging speaking to groups'],
      ['Learning', 'book-open', 'Continuous curiosity & fast skill pickup'],
      ['Mathematics', 'calculator', 'Logical reasoning & quantitative problem solving'],
      ['Science', 'flask-conical', 'Experimentation & scientific thinking'],
      ['History', 'landmark', 'Understanding events, cultures & context'],
      ['Geography', 'earth', 'Places, environments & spatial awareness'],
      ['Educational Technology', 'laptop', 'Digital classrooms & learning tools'],
      ['Classroom Management', 'school', 'Positive, focused learning environments'],
      ['Lesson Planning', 'calendar-days', 'Structured, outcome-driven sessions'],
      ['Competitive Exam Preparation', 'notebook-pen', 'Disciplined strategy & mock practice'],
      ['Library Management', 'library', 'Cataloging & curating knowledge resources']
    ]
  },
  {
    category: 'Communication & Language',
    type: 'personal',
    skills: [
      ['Communication', 'message-circle', 'Clear, respectful everyday communication'],
      ['Verbal Communication', 'speech', 'Articulate spoken expression'],
      ['Written Communication', 'file-text', 'Concise, well-structured writing'],
      ['Active Listening', 'ear', 'Understanding perspectives before replying'],
      ['Presentation Skills', 'presentation', 'Persuasive, well-paced visual talks'],
      ['Interpersonal Skills', 'users-round', 'Warm rapport & positive relationships'],
      ['Language Learning', 'languages', 'Picking up new languages naturally'],
      ['Translation', 'languages', 'Accurate meaning across languages'],
      ['Interpretation', 'messages-square', 'Real-time spoken language bridging'],
      ['Copywriting', 'pencil', 'Clear, compelling persuasive copy'],
      ['Creative Writing', 'feather', 'Original fiction, essays & poetry'],
      ['Technical Writing', 'file-code', 'Simple docs for complex products'],
      ['Professional Email Writing', 'mail', 'Polite, crisp business correspondence'],
      ['Conflict Resolution', 'handshake', 'Calm, constructive disagreement handling']
    ]
  },
  {
    category: 'Personal & Soft Skills',
    type: 'personal',
    skills: [
      ['Problem Solving', 'puzzle', 'Finding practical solutions calmly'],
      ['Critical Thinking', 'brain', 'Questioning assumptions & weighing facts'],
      ['Creativity', 'lightbulb', 'Fresh ideas & original approaches'],
      ['Adaptability', 'refresh-cw', 'Staying effective through change'],
      ['Time Management', 'clock', 'Prioritizing what matters most'],
      ['Teamwork', 'users', 'Working smoothly with diverse groups'],
      ['Emotional Intelligence', 'heart', 'Understanding emotions in self & others'],
      ['Empathy', 'heart-handshake', 'Genuinely caring for others’ perspectives'],
      ['Self-Motivation', 'flame', 'Driving progress without constant supervision'],
      ['Confidence', 'shield', 'Calm self-assurance in new situations'],
      ['Patience', 'hourglass', 'Steady focus during long challenges'],
      ['Collaboration', 'handshake', 'Building shared wins together'],
      ['Attention to Detail', 'scan-search', 'Catching small flaws before they grow'],
      ['Organization', 'list-checks', 'Keeping work & plans neatly structured'],
      ['Multitasking', 'layers', 'Balancing multiple priorities smoothly'],
      ['Resilience', 'mountain', 'Bouncing back stronger from setbacks'],
      ['Learning Agility', 'zap', 'Adapting quickly to new tools & topics'],
      ['Analytical Thinking', 'brain-circuit', 'Breaking big problems into clear parts'],
      ['Stress Management', 'leaf', 'Staying calm & balanced under pressure'],
      ['Goal Setting', 'target', 'Turning ambitions into clear milestones'],
      ['Personal Development', 'sprout', 'Consistent daily self-improvement'],
      ['Positive Attitude', 'smile', 'Bringing optimism & calm energy'],
      ['Self-Discipline', 'check-circle', 'Following through on commitments']
    ]
  },
  {
    category: 'Character & Personal Strengths',
    type: 'personal',
    skills: [
      ['Honesty', 'shield-check', 'Speaking truthfully with transparency'],
      ['Integrity', 'badge-check', 'Doing the right thing consistently'],
      ['Reliability', 'check-circle', 'Being someone people can count on'],
      ['Responsibility', 'clipboard-check', 'Owning actions & outcomes'],
      ['Accountability', 'list-checks', 'Honoring promises & standards'],
      ['Loyalty', 'heart-handshake', 'Standing by family, friends & teams'],
      ['Compassion', 'heart', 'Acting with kindness & understanding'],
      ['Kindness', 'hand-heart', 'Everyday generosity & warmth'],
      ['Courage', 'shield', 'Facing challenges with steady resolve'],
      ['Humility', 'handshake', 'Staying grounded & open to feedback'],
      ['Optimism', 'sun', 'Looking forward with hope & energy'],
      ['Determination', 'target', 'Staying committed until finished'],
      ['Enthusiasm', 'flame', 'Showing genuine energy & passion'],
      ['Curiosity', 'search', 'Always asking how & why things work'],
      ['Open-Mindedness', 'brain', 'Welcoming diverse ideas & perspectives'],
      ['Perseverance', 'mountain', 'Persisting patiently through difficulty'],
      ['Independence', 'compass', 'Taking ownership & working autonomously'],
      ['Punctuality', 'alarm-clock', 'Respecting others’ time consistently'],
      ['Trustworthiness', 'lock-keyhole', 'Protecting confidence & trust'],
      ['Professionalism', 'briefcase', 'Polished conduct in every setting'],
      ['Resourcefulness', 'lightbulb', 'Making the most of what is available'],
      ['Respectfulness', 'users-round', 'Treating everyone with dignity'],
      ['Consistency', 'repeat', 'Showing up steadily day after day'],
      ['Initiative', 'rocket', 'Stepping up proactively to help']
    ]
  },
  {
    category: 'Engineering & Industrial',
    type: 'technical',
    skills: [
      ['Mechanical Engineering', 'cog', 'Mechanical systems, design & analysis'],
      ['Civil Engineering', 'hard-hat', 'Infrastructure, roads & structural works'],
      ['Electrical Engineering', 'zap', 'Power systems, wiring & circuits'],
      ['Electronics Engineering', 'cpu', 'Embedded boards, sensors & electronics'],
      ['Chemical Engineering', 'flask-conical', 'Process design & industrial chemistry'],
      ['Automobile Engineering', 'car-front', 'Vehicle systems & diagnostics'],
      ['Aerospace Engineering', 'plane', 'Flight mechanics & aerospace design'],
      ['Industrial Engineering', 'factory', 'Process optimization & lean workflows'],
      ['Structural Design', 'building-2', 'Safe, durable building frameworks'],
      ['CAD Design', 'drafting-compass', 'Precise 2D/3D engineering drawings'],
      ['Manufacturing', 'factory', 'Production planning & shop-floor execution'],
      ['Quality Control', 'clipboard-check', 'Inspection standards & defect reduction'],
      ['Industrial Automation', 'bot', 'PLCs, robotics & smart factories'],
      ['Maintenance', 'wrench', 'Preventive & corrective equipment care'],
      ['Technical Drawing', 'ruler', 'Accurate blueprints & dimensions'],
      ['Safety Management', 'shield-check', 'Workplace safety & hazard prevention'],
      ['Construction Management', 'construction', 'Site supervision, teams & schedules'],
      ['Renewable Energy', 'sun', 'Solar, wind & clean energy systems']
    ]
  },
  {
    category: 'Healthcare & Medical',
    type: 'professional',
    skills: [
      ['Medical Knowledge', 'stethoscope', 'Evidence-based clinical understanding'],
      ['Patient Care', 'heart-pulse', 'Attentive, compassionate care delivery'],
      ['Nursing', 'hospital', 'Bedside care, monitoring & recovery'],
      ['First Aid', 'cross', 'Immediate response for injuries & emergencies'],
      ['Clinical Research', 'microscope', 'Ethical trials & medical data analysis'],
      ['Pharmacy', 'pill', 'Medication safety & dosage accuracy'],
      ['Physiotherapy', 'accessibility', 'Mobility recovery & physical therapy'],
      ['Dentistry', 'smile', 'Oral health care & patient comfort'],
      ['Nutrition Knowledge', 'apple', 'Balanced diets & wellness guidance'],
      ['Psychology', 'brain', 'Human behavior & mental well-being'],
      ['Counseling', 'message-circle-heart', 'Supportive listening & guidance'],
      ['Healthcare Management', 'clipboard-list', 'Hospital operations & patient flow'],
      ['Medical Laboratory Skills', 'test-tubes', 'Accurate sample testing & diagnostics'],
      ['Emergency Care', 'ambulance', 'Calm, rapid critical care support'],
      ['Rehabilitation', 'activity', 'Long-term recovery & functional support'],
      ['Public Health', 'heart-pulse', 'Community wellness & disease prevention']
    ]
  },
  {
    category: 'Administration, Office & HR',
    type: 'professional',
    skills: [
      ['Office Administration', 'building', 'Smooth daily workplace coordination'],
      ['Human Resources', 'users-round', 'People operations, culture & policies'],
      ['Recruitment', 'user-round-plus', 'Sourcing, screening & hiring talent'],
      ['Employee Training', 'presentation', 'Onboarding & workforce skill growth'],
      ['Documentation', 'files', 'Clear, accurate records & SOPs'],
      ['Data Entry', 'keyboard', 'Fast, error-free record updates'],
      ['Microsoft Office', 'file-text', 'Word, Excel & PowerPoint fluency'],
      ['Spreadsheet Management', 'sheet', 'Formulas, pivots & clean trackers'],
      ['Report Writing', 'file-chart-column', 'Concise executive & status reports'],
      ['Scheduling', 'calendar-clock', 'Coordinating calendars & appointments'],
      ['Record Keeping', 'archive', 'Systematic filing & quick retrieval'],
      ['Event Coordination', 'calendar-check', 'Logistics for smooth events'],
      ['Typing', 'keyboard', 'Accurate, rapid keyboard fluency'],
      ['Document Management', 'folder', 'Organized digital & physical archives'],
      ['Meeting Management', 'users', 'Focused agendas & action notes'],
      ['Office Communication', 'mail', 'Clear internal updates & emails'],
      ['Performance Management', 'chart-no-axes-combined', 'Goals, reviews & constructive feedback']
    ]
  },
  {
    category: 'Legal, Public Services & Security',
    type: 'professional',
    skills: [
      ['Legal Research', 'search', 'Statutes, precedents & case analysis'],
      ['Legal Writing', 'file-pen', 'Drafting clear contracts & legal notes'],
      ['Compliance Management', 'clipboard-check', 'Adhering to regulations & standards'],
      ['Legal Knowledge', 'scale', 'Understanding rights, laws & obligations'],
      ['Public Administration', 'landmark', 'Civic service & government workflows'],
      ['Policy Analysis', 'file-search', 'Evaluating social & regulatory impact'],
      ['Social Service', 'hand-heart', 'Dedicated support for communities'],
      ['Community Development', 'users', 'Grassroots progress & local empowerment'],
      ['Security Management', 'shield', 'Protecting people, assets & premises'],
      ['Disaster Management', 'siren', 'Preparedness & crisis coordination'],
      ['Emergency Response', 'ambulance', 'Swift, organized emergency action'],
      ['Diplomacy', 'handshake', 'Tactful dialogue & relationship building'],
      ['Public Policy', 'scroll-text', 'Framing solutions for public good'],
      ['Governance', 'building-2', 'Transparent, accountable stewardship']
    ]
  },
  {
    category: 'Agriculture & Environment',
    type: 'professional',
    skills: [
      ['Farming', 'tractor', 'Crop production & field operations'],
      ['Agriculture', 'wheat', 'Modern sustainable agricultural practices'],
      ['Organic Farming', 'sprout', 'Chemical-free soil & crop stewardship'],
      ['Gardening', 'flower-2', 'Cultivating vibrant plants & flowers'],
      ['Horticulture', 'trees', 'Orchards, nurseries & plant science'],
      ['Animal Husbandry', 'paw-print', 'Responsible livestock care & management'],
      ['Fisheries', 'fish', 'Aquaculture & sustainable water farming'],
      ['Forestry', 'tree-pine', 'Woodland care & biodiversity protection'],
      ['Environmental Conservation', 'leaf', 'Protecting ecosystems & natural beauty'],
      ['Water Management', 'droplets', 'Irrigation efficiency & conservation'],
      ['Sustainable Development', 'earth', 'Balancing growth & ecological care'],
      ['Soil Management', 'shovel', 'Healthy soil fertility & rotation'],
      ['Landscape Management', 'flower', 'Designing & caring for green spaces'],
      ['Agricultural Technology', 'cpu', 'Smart sensors & precision farming']
    ]
  },
  {
    category: 'Skilled Trades & Vocational',
    type: 'technical',
    skills: [
      ['Carpentry', 'hammer', 'Woodworking, joinery & custom builds'],
      ['Plumbing', 'wrench', 'Pipework, fixtures & leak resolution'],
      ['Electrical Work', 'plug', 'Safe residential & commercial wiring'],
      ['Welding', 'flame', 'Precision metal joining & fabrication'],
      ['Painting', 'paint-roller', 'Smooth interior & exterior finishes'],
      ['Masonry', 'brick-wall', 'Brick, stone & concrete craftsmanship'],
      ['Tailoring', 'scissors', 'Custom stitching, fit & alterations'],
      ['Repair & Servicing', 'settings', 'Diagnosing & restoring equipment'],
      ['Computer Repair', 'laptop', 'Hardware upgrades & OS recovery'],
      ['Mobile Repair', 'smartphone', 'Screen, battery & board servicing'],
      ['Automotive Repair', 'car-front', 'Vehicle maintenance & troubleshooting'],
      ['Machine Operation', 'cog', 'Safe, accurate machinery control'],
      ['Handicrafts', 'hand', 'Artisanal handmade creations'],
      ['Textile Work', 'shirt', 'Weaving, fabrics & garment finishing'],
      ['Furniture Making', 'armchair', 'Crafting durable, refined furniture'],
      ['Printing', 'printer', 'Offset, digital & print production']
    ]
  },
  {
    category: 'Hospitality, Tourism & Food',
    type: 'professional',
    skills: [
      ['Cooking', 'cooking-pot', 'Flavorful home & professional cuisine'],
      ['Baking', 'cake', 'Breads, pastries & celebratory desserts'],
      ['Food Preparation', 'chef-hat', 'Clean, efficient kitchen prep'],
      ['Culinary Arts', 'utensils', 'Presentation, pairing & menu craft'],
      ['Hotel Management', 'hotel', 'Warm, seamless guest operations'],
      ['Restaurant Management', 'utensils-crossed', 'Dining service & kitchen coordination'],
      ['Hospitality', 'concierge-bell', 'Making every guest feel welcomed'],
      ['Tourism', 'map', 'Destination planning & local culture'],
      ['Travel Planning', 'plane', 'Smooth itineraries & budget trips'],
      ['Tour Guiding', 'compass', 'Engaging heritage & travel storytelling'],
      ['Catering', 'cooking-pot', 'Reliable food service for gatherings'],
      ['Housekeeping', 'sparkles', 'Clean, orderly & welcoming spaces'],
      ['Food Service', 'coffee', 'Attentive café & dining service'],
      ['Event Management', 'calendar-days', 'Memorable celebrations & conferences'],
      ['Guest Relations', 'handshake', 'Thoughtful care for every visitor']
    ]
  },
  {
    category: 'Sports, Fitness & Wellness',
    type: 'hobby',
    skills: [
      ['Physical Fitness', 'dumbbell', 'Strength, stamina & active living'],
      ['Yoga', 'flower-2', 'Flexibility, breath & mindful balance'],
      ['Meditation', 'leaf', 'Daily calm, focus & inner clarity'],
      ['Running', 'footprints', 'Endurance pacing & outdoor runs'],
      ['Cycling', 'bike', 'Distance riding & active commuting'],
      ['Swimming', 'waves', 'Water confidence & full-body fitness'],
      ['Football', 'goal', 'Team play, agility & strategy'],
      ['Cricket', 'trophy', 'Timing, focus & sportsmanship'],
      ['Basketball', 'circle', 'Court vision, teamwork & stamina'],
      ['Badminton', 'trophy', 'Reflexes, footwork & precision'],
      ['Martial Arts', 'swords', 'Discipline, focus & self-defense'],
      ['Sports Coaching', 'medal', 'Developing athletes with encouragement'],
      ['Athletics', 'timer', 'Track, field & competitive discipline'],
      ['Hiking', 'mountain', 'Trail navigation & mountain endurance'],
      ['Outdoor Activities', 'tent', 'Exploring nature safely & actively'],
      ['Personal Training', 'activity', 'Tailored workouts & progress tracking'],
      ['Sports Leadership', 'flag', 'Motivating teams on & off the field']
    ]
  },
  {
    category: 'Home, Family & Everyday Life',
    type: 'personal',
    skills: [
      ['Household Management', 'house', 'Running a calm, organized home'],
      ['Family Care', 'heart-handshake', 'Supporting loved ones every day'],
      ['Parenting', 'baby', 'Nurturing with patience & guidance'],
      ['Childcare', 'baby', 'Safe, attentive care for children'],
      ['Home Budgeting', 'wallet', 'Smart monthly household planning'],
      ['Meal Planning', 'calendar-days', 'Nutritious, stress-free weekly meals'],
      ['Home Organization', 'boxes', 'Tidy, functional everyday spaces'],
      ['Home Decoration', 'armchair', 'Warm, inviting interior touches'],
      ['Sewing', 'scissors', 'Mending & creative fabric work'],
      ['Grocery Planning', 'shopping-basket', 'Thoughtful, waste-free shopping'],
      ['Elderly Care', 'hand-heart', 'Dignified, compassionate senior support'],
      ['Home Gardening', 'sprout', 'Growing herbs, veggies & plants'],
      ['Everyday Problem Solving', 'puzzle', 'Practical fixes for daily life'],
      ['Personal Finance', 'coins', 'Saving, budgeting & smart habits'],
      ['Driving', 'car-front', 'Safe, confident road driving']
    ]
  },
  {
    category: 'Hobbies & Personal Interests',
    type: 'hobby',
    skills: [
      ['Reading', 'book-open', 'Books, biographies & lifelong learning'],
      ['Traveling', 'plane', 'Discovering new places & cultures'],
      ['Blogging', 'notebook-pen', 'Sharing reflections & guides online'],
      ['Painting', 'palette', 'Expressive canvas & watercolor art'],
      ['Sketching', 'pencil', 'Observational drawing & quick ideas'],
      ['Music', 'music', 'Appreciating & exploring melodies'],
      ['Playing Guitar', 'guitar', 'Acoustic & rhythm guitar playing'],
      ['Playing Piano', 'piano', 'Expressive keys & musicality'],
      ['Gaming', 'gamepad-2', 'Strategy & cooperative digital games'],
      ['Collecting', 'package', 'Curating keepsakes & memorabilia'],
      ['Camping', 'tent', 'Simple, mindful nights outdoors'],
      ['Trekking', 'mountain', 'Scenic ridge trails & adventure'],
      ['Chess', 'crown', 'Tactical foresight & calm strategy'],
      ['DIY Projects', 'hammer', 'Hands-on building & creative fixes'],
      ['Calligraphy', 'feather', 'Graceful lettering & ink art'],
      ['Poetry', 'book-heart', 'Writing heartfelt verse & rhythm'],
      ['Astronomy', 'telescope', 'Stargazing & cosmic curiosity'],
      ['Birdwatching', 'bird', 'Observing wildlife & quiet nature']
    ]
  },
  {
    category: 'Community & Social Impact',
    type: 'personal',
    skills: [
      ['Volunteering', 'hand-heart', 'Giving time to meaningful causes'],
      ['Community Leadership', 'users-round', 'Bringing neighbors together for good'],
      ['Social Work', 'heart-handshake', 'Helping people thrive with dignity'],
      ['Fundraising', 'hand-coins', 'Rallying support for community needs'],
      ['Charity', 'heart', 'Compassionate giving & service'],
      ['Community Outreach', 'megaphone', 'Sharing helpful programs locally'],
      ['Environmental Awareness', 'leaf', 'Encouraging eco-friendly habits'],
      ['Animal Welfare', 'paw-print', 'Caring for & protecting animals'],
      ['Youth Development', 'sprout', 'Guiding & inspiring young minds'],
      ['Accessibility Advocacy', 'accessibility', 'Championing inclusive spaces'],
      ['Cultural Activities', 'landmark', 'Celebrating heritage & traditions'],
      ['Social Awareness', 'earth', 'Staying informed on civic issues'],
      ['Peer Support', 'messages-square', 'Encouraging friends & teammates']
    ]
  }
];

// Flat master list for fast search, recommendation & deduplication
export const ALL_CATALOG_SKILLS = SKILL_CATALOG.flatMap(group =>
  group.skills.map(([title, icon, desc]) => ({
    title,
    icon,
    desc,
    category: group.category,
    type: group.type
  }))
);

// 22 Ready-Made Profession / Background Skill Templates
export const SKILL_TEMPLATES = [
  { id: 'general', label: 'General Users', desc: 'Balanced everyday & personal strengths', titles: ['Communication', 'Problem Solving', 'Creativity', 'Time Management', 'Teamwork', 'Computer Literacy'] },
  { id: 'student', label: 'Students', desc: 'Study, teamwork & foundational growth', titles: ['Learning', 'Time Management', 'Presentation Skills', 'Research', 'Teamwork', 'Computer Literacy'] },
  { id: 'fresher', label: 'Freshers', desc: 'Career-ready attitude & adaptability', titles: ['Adaptability', 'Communication', 'Problem Solving', 'Microsoft Office', 'Teamwork', 'Learning Agility'] },
  { id: 'jobseeker', label: 'Job Seekers', desc: 'Stand-out workplace & reliability traits', titles: ['Professionalism', 'Communication', 'Time Management', 'Problem Solving', 'Attention to Detail', 'Self-Discipline'] },
  { id: 'developer', label: 'Developers', desc: 'Modern software & full-stack craft', titles: ['Full-Stack Development', 'Web Development', 'Programming', 'Database Management', 'API Development', 'Cloud Computing'] },
  { id: 'engineer', label: 'Engineers', desc: 'Technical systems & structured rigor', titles: ['Mechanical Engineering', 'CAD Design', 'Problem Solving', 'Quality Control', 'Safety Management', 'Project Management'] },
  { id: 'designer', label: 'Designers', desc: 'Digital product & visual storytelling', titles: ['UI/UX Design', 'Graphic Design', 'Prototyping', 'Branding', 'Typography', 'Design Thinking'] },
  { id: 'teacher', label: 'Teachers', desc: 'Mentoring, clarity & classroom craft', titles: ['Teaching', 'Mentoring', 'Lesson Planning', 'Classroom Management', 'Public Speaking', 'Patience'] },
  { id: 'doctor', label: 'Doctors', desc: 'Clinical precision & compassionate care', titles: ['Medical Knowledge', 'Patient Care', 'Clinical Research', 'Emergency Care', 'Communication', 'Empathy'] },
  { id: 'nurse', label: 'Nurses', desc: 'Bedside care, calm & teamwork', titles: ['Nursing', 'Patient Care', 'First Aid', 'Emergency Care', 'Compassion', 'Teamwork'] },
  { id: 'business', label: 'Business Owners', desc: 'Leadership, growth & operations', titles: ['Entrepreneurship', 'Business Strategy', 'Leadership', 'Negotiation', 'Financial Management', 'Client Management'] },
  { id: 'retailer', label: 'Retailers', desc: 'Sales, inventory & customer service', titles: ['Retail Management', 'Sales', 'Inventory Management', 'POS & Billing', 'Customer Service', 'Merchandising'] },
  { id: 'accountant', label: 'Accountants', desc: 'Finance, compliance & accuracy', titles: ['Accounting', 'Bookkeeping', 'Tax Management', 'Auditing', 'Financial Reporting', 'Spreadsheet Management'] },
  { id: 'farmer', label: 'Farmers', desc: 'Sustainable farming & land stewardship', titles: ['Farming', 'Organic Farming', 'Water Management', 'Soil Management', 'Animal Husbandry', 'Environmental Conservation'] },
  { id: 'freelancer', label: 'Freelancers', desc: 'Independent delivery & client trust', titles: ['Client Management', 'Time Management', 'Project Management', 'Communication', 'Negotiation', 'Initiative'] },
  { id: 'homemaker', label: 'Homemakers', desc: 'Care, budgeting & home leadership', titles: ['Household Management', 'Family Care', 'Home Budgeting', 'Meal Planning', 'Cooking', 'Home Organization'] },
  { id: 'artist', label: 'Artists', desc: 'Fine art, craft & creative vision', titles: ['Painting', 'Sketching', 'Illustration', 'Creativity', 'Visual Communication', 'Calligraphy'] },
  { id: 'photographer', label: 'Photographers', desc: 'Visual craft, lighting & editing', titles: ['Photography', 'Photo Editing', 'Image Retouching', 'Videography', 'Storytelling', 'Creative Direction'] },
  { id: 'athlete', label: 'Athletes', desc: 'Fitness, resilience & sports mindset', titles: ['Physical Fitness', 'Sports Leadership', 'Perseverance', 'Self-Discipline', 'Running', 'Teamwork'] },
  { id: 'government', label: 'Government Employees', desc: 'Civic service, policy & governance', titles: ['Public Administration', 'Governance', 'Documentation', 'Policy Analysis', 'Compliance Management', 'Integrity'] },
  { id: 'skilled', label: 'Skilled Workers', desc: 'Hands-on trades & practical mastery', titles: ['Repair & Servicing', 'Electrical Work', 'Plumbing', 'Carpentry', 'Welding', 'Safety Management'] },
  { id: 'retired', label: 'Retired Professionals', desc: 'Wisdom, mentoring & community impact', titles: ['Mentoring', 'Volunteering', 'Reading', 'Gardening', 'Community Leadership', 'Storytelling'] }
];

// Keyword synonym map for icon recommendation & search
const ICON_SYNONYMS = {
  code: ['dev', 'developer', 'program', 'software', 'coding', 'js', 'python', 'html', 'css', 'script'],
  globe: ['web', 'website', 'internet', 'online', 'site', 'world'],
  'pen-tool': ['ui', 'ux', 'design', 'logo', 'vector', 'draw', 'figma'],
  palette: ['art', 'color', 'paint', 'graphic', 'creative', 'visual'],
  camera: ['photo', 'photography', 'picture', 'shot', 'lens', 'dslr'],
  video: ['film', 'movie', 'cinema', 'reel', 'shoot', 'youtube'],
  'message-circle': ['chat', 'talk', 'speak', 'communication', 'social'],
  brain: ['ai', 'think', 'mind', 'smart', 'logic', 'psychology', 'ml'],
  sparkles: ['ai', 'genai', 'magic', 'clean', 'fresh', 'featured'],
  heart: ['love', 'care', 'kind', 'empathy', 'charity', 'health'],
  users: ['team', 'group', 'leader', 'people', 'community', 'hr'],
  wallet: ['money', 'finance', 'budget', 'pay', 'cash', 'income'],
  calculator: ['math', 'account', 'tax', 'stat', 'number', 'finance'],
  'graduation-cap': ['teach', 'study', 'school', 'college', 'student', 'edu'],
  'book-open': ['read', 'book', 'learn', 'story', 'study', 'library'],
  rocket: ['startup', 'launch', 'business', 'growth', 'entrepreneur'],
  megaphone: ['market', 'ads', 'promo', 'social', 'outreach', 'pr'],
  'shopping-cart': ['sale', 'shop', 'ecommerce', 'buy', 'store', 'retail'],
  wrench: ['fix', 'repair', 'plumb', 'tool', 'maintenance', 'mechanic'],
  hammer: ['build', 'carpentry', 'wood', 'diy', 'craft', 'construct'],
  'cooking-pot': ['cook', 'food', 'chef', 'kitchen', 'meal', 'recipe', 'cater'],
  sprout: ['farm', 'garden', 'plant', 'organic', 'grow', 'agri', 'youth'],
  leaf: ['eco', 'green', 'nature', 'stress', 'meditation', 'yoga'],
  dumbbell: ['gym', 'fit', 'workout', 'exercise', 'muscle', 'strength'],
  music: ['song', 'audio', 'sound', 'melody', 'instrument'],
  plane: ['travel', 'trip', 'flight', 'tour', 'aero'],
  house: ['home', 'family', 'household', 'domestic'],
  'shield-check': ['safe', 'security', 'trust', 'honest', 'cyber', 'insurance'],
  lightbulb: ['idea', 'creative', 'innovate', 'think', 'invent']
};

export function normalizeIconName(name) {
  const raw = String(name || '').trim().toLowerCase();
  if (!raw) return 'sparkles';
  return LEGACY_ICON_MAP[raw] || raw;
}

export function recommendIcons(title) {
  const q = String(title || '').toLowerCase().trim();
  if (!q) return ['sparkles', 'pen-tool', 'code', 'camera', 'users', 'lightbulb'];
  const tokens = q.split(/\s+/).filter(Boolean);
  const scores = new Map();

  ALL_CATALOG_SKILLS.forEach(sk => {
    const t = sk.title.toLowerCase();
    if (t === q) scores.set(sk.icon, (scores.get(sk.icon) || 0) + 10);
    else if (t.includes(q) || q.includes(t)) scores.set(sk.icon, (scores.get(sk.icon) || 0) + 5);
    tokens.forEach(tok => {
      if (tok.length >= 2 && t.includes(tok)) scores.set(sk.icon, (scores.get(sk.icon) || 0) + 3);
    });
  });

  Object.entries(ICON_SYNONYMS).forEach(([icon, words]) => {
    tokens.forEach(tok => {
      if (icon.includes(tok)) scores.set(icon, (scores.get(icon) || 0) + 4);
      if (words.some(w => w.includes(tok) || tok.includes(w))) {
        scores.set(icon, (scores.get(icon) || 0) + 3);
      }
    });
  });

  const sorted = Array.from(scores.entries()).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  return sorted.slice(0, 8);
}

// Convert kebab-case lucide icon name to PascalCase for window.lucide.icons lookup
export function kebabToPascal(name) {
  return String(name || '')
    .split('-')
    .filter(Boolean)
    .map(p => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');
}

// Render any Lucide icon name as clean inline SVG string (100% crash-proof fallback)
export function getLucideSvg(name, fallback = 'sparkles') {
  const defaultSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>';
  try {
    const lucide = typeof window !== 'undefined' ? window.lucide : null;
    const icons = lucide?.icons;
    if (!icons) return defaultSvg;

    const normalized = normalizeIconName(name);
    const pascal = kebabToPascal(normalized);
    const fbPascal = kebabToPascal(fallback);
    const pick = icons[pascal] || icons[normalized] || icons[fbPascal] || icons.CircleDot || icons.Sparkles;
    if (!pick) return defaultSvg;

    // Lucide v0.4+ UMD can expose either:
    //  A) iconNode array: [ [tag, attrs], ... ]
    //  B) wrapper object/array with [tag, attrs, children]
    const nodes = Array.isArray(pick)
      ? pick
      : (Array.isArray(pick?.iconNode) ? pick.iconNode : null);

    if (nodes && nodes.length) {
      const inner = nodes.map(node => {
        if (!Array.isArray(node)) return '';
        const tag = String(node[0] || '');
        const attrs = node[1] && typeof node[1] === 'object' ? node[1] : {};
        if (!tag || !/^[a-z0-9-]+$/i.test(tag)) return '';
        const attrStr = Object.entries(attrs)
          .filter(([, v]) => v != null)
          .map(([k, v]) => `${k}="${String(v).replace(/"/g, '&quot;')}"`)
          .join(' ');
        return `<${tag} ${attrStr}></${tag}>`;
      }).join('');
      if (inner) {
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
      }
    }

    // Fallback: use lucide.createElement(pick) if available
    if (typeof lucide.createElement === 'function') {
      const el = lucide.createElement(pick);
      if (el && el.outerHTML) {
        el.setAttribute('aria-hidden', 'true');
        return el.outerHTML;
      }
    }
    return defaultSvg;
  } catch {
    return defaultSvg;
  }
}

// Strict SVG sanitizer for custom uploaded SVG icons
export function sanitizeSvg(rawSvg) {
  if (!rawSvg || typeof rawSvg !== 'string') return '';
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg || doc.querySelector('parsererror')) return '';

    const blockedTags = new Set(['script', 'style', 'foreignobject', 'iframe', 'object', 'embed', 'link', 'meta']);
    svg.querySelectorAll('*').forEach(el => {
      if (blockedTags.has(el.tagName.toLowerCase())) {
        el.remove();
        return;
      }
      Array.from(el.attributes).forEach(attr => {
        const name = attr.name.toLowerCase();
        const val = attr.value.trim().toLowerCase();
        if (name.startsWith('on') || val.startsWith('javascript:') || val.includes('data:text/html')) {
          el.removeAttribute(attr.name);
        }
      });
    });

    svg.removeAttribute('width');
    svg.removeAttribute('height');
    if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    return svg.outerHTML;
  } catch {
    return '';
  }
}

export function makeSkillId(prefix = 'sk') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

// Normalize a single skill record (migrating legacy icon names & missing fields safely)
export function normalizeSkill(raw, index = 0) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const title = String(s.title || '').trim();
  const now = Date.now();
  return {
    id: String(s.id || makeSkillId('sk')),
    title,
    desc: String(s.desc || '').trim(),
    category: String(s.category || 'Personal & Soft Skills').trim(),
    subcategory: String(s.subcategory || '').trim(),
    type: ['technical', 'professional', 'personal', 'hobby', 'other'].includes(s.type) ? s.type : 'professional',
    icon: normalizeIconName(s.icon),
    customIcon: typeof s.customIcon === 'string' ? s.customIcon : '',
    proficiency: s.proficiency === '' || s.proficiency == null ? '' : Math.max(0, Math.min(100, Number(s.proficiency) || 0)),
    experience: String(s.experience || '').trim(),
    link: String(s.link || '').trim(),
    featured: Boolean(s.featured),
    visible: s.visible !== false,
    order: typeof s.order === 'number' ? s.order : index,
    createdAt: typeof s.createdAt === 'number' ? s.createdAt : now,
    updatedAt: typeof s.updatedAt === 'number' ? s.updatedAt : now
  };
}

// Expose helper cleanly for non-module script.js
if (typeof window !== 'undefined') {
  window.SkillsCatalog = {
    LEGACY_ICON_MAP,
    DEFAULT_SKILLS_CONFIG,
    normalizeIconName,
    normalizeSkill,
    getLucideSvg,
    sanitizeSvg
  };
}
