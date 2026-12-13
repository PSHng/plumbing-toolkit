// MASTER PLUMBER TECHNICAL REFERENCE — Master Plumber Visual Cartridge Database
// Drop real product photos into ./images/<id>.jpg to override the technical SVG silhouette automatically.
window.CARTRIDGES = [
  // ================= MOEN (12) =================
  {
    id: "moen-1222", brand: "Moen", name: "1222 / 1222B Posi-Temp", partNumber: "1222 / 1222B",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "32mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Very High (Toronto Condos & Homes)",
    retention: "Horseshoe Retaining Clip",
    visualClues: "Cylindrical brass/plastic body with two large black rubber side grommets; single-handle turn-only (no pull-out).",
    symptoms: ["Condo hot/cold crossover", "Lukewarm water", "Dripping spout", "Stiff/jammed handle"],
    tools: "Moen 104421 Puller, needle-nose pliers, silicone grease",
    proTips: "Check H/C notch at top (flip 180° if hot/cold reversed). Flush valve body and grease rubber side grommets with silicone only.",
    gtaPrice: "$295 – $425"
  },
  {
    id: "moen-1225", brand: "Moen", name: "1225 / 1225B Standard & Moentrol", partNumber: "1225 / 1225B",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "25mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "High (1980s–2010s GTA Homes & Condos)",
    retention: "Horseshoe Retaining Clip",
    visualClues: "Pull-out for volume, rotate for temp; white/brass dual-seal cartridge.",
    symptoms: ["Spout drip", "Stiff pull/push handle", "Temperature swings on Moentrol"],
    tools: "Moen 104421 Puller, white twisting cap",
    proTips: "On Moentrol valves with lukewarm water, also pull and replace the separate #1423 balancing spool beside the cartridge.",
    gtaPrice: "$275 – $395"
  },
  {
    id: "moen-1423", brand: "Moen", name: "1423 Moentrol Pressure-Balancing Spool", partNumber: "1423",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Diaphragm / Internal", diameter: "28mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Moentrol Condo Showers)",
    retention: "Large Slotted Brass Cap",
    visualClues: "Separate brass balancing spool located to the right of a 1225 cartridge on Moentrol rough-in valves.",
    symptoms: ["Severe hot/cold crossover", "Sudden scalding or cold shock", "No hot water despite new 1225"],
    tools: "Wide flathead screwdriver, needle-nose pliers, silicone grease",
    proTips: "Shake spool — if internal piston does not rattle freely, it is seized with scale. Replace alongside 1225.",
    gtaPrice: "$295 – $425"
  },
  {
    id: "moen-1200", brand: "Moen", name: "1200 / 1200B Legacy Brass", partNumber: "1200 / 1200B",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "25mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "Medium (1970s–90s Toronto Homes)",
    retention: "Horseshoe Retaining Clip",
    visualClues: "All-brass sleeve version of 1225; notoriously calcified into older brass rough-ins.",
    symptoms: ["Frozen handle", "Continuous spout leak", "O-ring failure"],
    tools: "Heavy-duty ONA Puller, penetrating oil",
    proTips: "1225 drops right in for 1200. Quote extra extraction time on 30+ yr old seized brass sleeves.",
    gtaPrice: "$325 – $475"
  },
  {
    id: "moen-1255", brand: "Moen", name: "1255 Duralast Ceramic Disc", partNumber: "1255",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Modern Kitchen & Lavatory)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "Blue/white ceramic disc cartridge with square lever stem and 3 bottom O-ring ports.",
    symptoms: ["Spout drip", "Leak around handle dome", "Gritty handle"],
    tools: "3/32\" Allen key, deep socket / adjustable wrench",
    proTips: "Snug brass nut + 1/4 turn only — overtightening cracks the ceramic housing.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "moen-1224", brand: "Moen", name: "1224 / 1224B Two-Handle", partNumber: "1224 / 1224B",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (2-Handle Lavatory & Roman Tub)",
    retention: "Threaded Retainer Nut",
    visualClues: "Compact white/gray plastic cartridge with two flat side tabs; universal hot or cold.",
    symptoms: ["Hot or cold side drip", "Handle spinning past stop"],
    tools: "Needle-nose pliers, adjustable wrench",
    proTips: "Always replace hot and cold 1224s as a pair.",
    gtaPrice: "$225 – $310 (pair)"
  },
  {
    id: "moen-1234", brand: "Moen", name: "1234 Duralast Two-Handle Ceramic", partNumber: "1234",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Modern 2-Handle Moen Faucets)",
    retention: "Threaded Brass Nut",
    visualClues: "Modern ceramic disc successor to 1224 with 1/4-turn stop; white/blue body.",
    symptoms: ["Drip from hot or cold handle", "Handle hard to shut off"],
    tools: "Allen key, adjustable wrench",
    proTips: "Direct upgrade in newer Moen 2-handle lavatories; verify stop orientation (CW vs CCW).",
    gtaPrice: "$225 – $315 (pair)"
  },
  {
    id: "moen-1248", brand: "Moen", name: "1248 Two-Handle Roman Tub", partNumber: "1248",
    category: "Roman Tub / Diverter", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (GTA Custom Homes & Condos)",
    retention: "Threaded Brass Retainer Nut",
    visualClues: "Larger high-flow white/brass version of 1224 designed for Moen Roman tub fillers.",
    symptoms: ["Roman tub spout dripping", "Stiff tub handle"],
    tools: "Deep socket / channel locks, pliers",
    proTips: "Do not confuse with smaller 1224 — Roman tub flow requires 1248.",
    gtaPrice: "$285 – $395 (pair)"
  },
  {
    id: "moen-1212", brand: "Moen", name: "1212 M-CORE 2-Series Pressure-Balance", partNumber: "1212",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "38mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Growing (2021+ GTA New Builds & Renos)",
    retention: "Horseshoe Retaining Clip",
    visualClues: "Modern M-CORE platform cartridge (2-Series, no volume control) with integrated test cap compatibility.",
    symptoms: ["Shower drip", "Temperature instability", "Crossover"],
    tools: "Needle-nose pliers, Allen key",
    proTips: "Verify M-CORE 2-Series (1212) vs 3-Series with volume control (1213) before ordering.",
    gtaPrice: "$325 – $450"
  },
  {
    id: "moen-1213", brand: "Moen", name: "1213 M-CORE 3-Series Mixing Cartridge", partNumber: "1213",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "38mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Growing (2021+ GTA Renovations)",
    retention: "Horseshoe Retaining Clip",
    visualClues: "M-CORE 3-Series cartridge offering both pressure-balancing and volume control.",
    symptoms: ["Volume won't hold", "Drip from head", "Temperature fluctuation"],
    tools: "Needle-nose pliers, Allen key",
    proTips: "Includes integrated flow adjustment; check integral stops on U140 rough-in.",
    gtaPrice: "$345 – $475"
  },
  {
    id: "moen-130156", brand: "Moen", name: "130156 ExactTemp 3/4\" Thermostatic", partNumber: "130156",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "42mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Luxury Toronto Showers)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Heavy brass thermostatic wax-element cartridge for Moen ExactTemp 3/4\" systems.",
    symptoms: ["Whole-line crossover", "Lukewarm shower", "Calcified temp dial"],
    tools: "Deep socket, thermometer for 100°F calibration",
    proTips: "Always check ExactTemp check stops too; recalibrate temperature limit ring after install.",
    gtaPrice: "$495 – $695"
  },
  {
    id: "moen-116719", brand: "Moen", name: "116719 Transfer / Diverter Cartridge", partNumber: "116719",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "28mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Custom Multi-Head Showers)",
    retention: "Threaded Brass Nut",
    visualClues: "3-function transfer valve cartridge directing water between showerhead, handheld wand, and rain head.",
    symptoms: ["Water dribbling from both heads simultaneously", "Stuck diverter handle"],
    tools: "Deep socket, Allen key",
    proTips: "Flush debris from rough-in before installing new transfer cartridge.",
    gtaPrice: "$295 – $410"
  },

  // ================= DELTA (11) =================
  {
    id: "delta-rp46074", brand: "Delta", name: "MultiChoice 13/14 Series (2006–Present)", partNumber: "RP46074",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Very High (Post-2006 GTA Condos & Homes)",
    retention: "Large Brass Bonnet Nut (RP22734)",
    visualClues: "White body with GRAY/BLUE collar and shorter bottom legs than pre-2006 RP19804. Fits R10000 rough-in.",
    symptoms: ["Condo hot/cold crossover", "Dripping spout", "Low hot volume"],
    tools: "Strap wrench, Dremel/hacksaw if bonnet seized, spare RP22734 nut",
    proTips: "NEVER force a seized brass bonnet nut — you'll twist the 3 soft copper tubes behind the valve! Cut the nut carefully and replace with RP22734.",
    gtaPrice: "$295 – $425"
  },
  {
    id: "delta-rp19804", brand: "Delta", name: "Monitor 1300/1400 Series (1993–2006)", partNumber: "RP19804",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (1990s–2005 Toronto Condos)",
    retention: "Large Brass Bonnet Nut (RP22734)",
    visualClues: "Blue & white cartridge with LONGER bottom legs than RP46074.",
    symptoms: ["Hot/cold crossover", "Persistent shower drip", "Temperature swings"],
    tools: "Strap wrench, penetrating oil, spare RP22734 bonnet nut",
    proTips: "Verify leg length before ordering — RP19804 (1993–2006) and RP46074 (2006+) do NOT interchange.",
    gtaPrice: "$295 – $425"
  },
  {
    id: "delta-rp46463", brand: "Delta", name: "MultiChoice 17 Series Dual-Function (2006+)", partNumber: "RP46463",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium-High (Renovated GTA Bathrooms)",
    retention: "Large Brass Bonnet Nut (RP22734)",
    visualClues: "GRAY cap dual-function cartridge (outer volume lever + inner temperature dial) for 2006+ R10000 valves.",
    symptoms: ["Temp won't adjust independently", "Crossover", "Spout drip"],
    tools: "Allen keys, strap wrench, spare RP22734 nut",
    proTips: "Gray cap = RP46463 (2006+); White cap = RP32104 (pre-2006). Same seized-bonnet-nut warning applies.",
    gtaPrice: "$345 – $475"
  },
  {
    id: "delta-rp32104", brand: "Delta", name: "Monitor 1700 Series Dual-Function (1998–2005)", partNumber: "RP32104",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium (Late-90s/Early-2000s GTA Condos)",
    retention: "Large Brass Bonnet Nut (RP22734)",
    visualClues: "WHITE cap dual-function cartridge with longer legs than RP46463.",
    symptoms: ["Hot/cold crossover", "Stuck volume/temp dials", "Shower drip"],
    tools: "Allen keys, strap wrench, spare RP22734 nut",
    proTips: "Double-check whether screw on top of stem is recessed or protruding.",
    gtaPrice: "$345 – $475"
  },
  {
    id: "delta-rp70", brand: "Delta", name: "Single-Handle Ball Valve + RP4993 Seats", partNumber: "RP70 / RP212 + RP4993",
    category: "Kitchen / Lav Faucet", valveType: "Ball Valve", stemType: "Square / Lever", diameter: "28mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Older Kitchen, Lavatory & Utility)",
    retention: "Chrome Dome Cap + Cam Ring",
    visualClues: "Stainless steel slotted ball (RP70 diamond or RP212 cam stem) sitting over two black rubber seats & springs (RP4993).",
    symptoms: ["Leak around handle dome", "Spout drip", "Loose handle"],
    tools: "Delta adjusting ring spanner, small screwdriver",
    proTips: "90% of leaks are solved by fresh RP4993 seats & springs + snugging the plastic adjusting ring.",
    gtaPrice: "$195 – $285"
  },
  {
    id: "delta-rp50587", brand: "Delta", name: "RP50587 Diamond Seal (DST) 36mm Ceramic", partNumber: "RP50587",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "36mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Modern Delta Pull-Down Kitchens)",
    retention: "Threaded Bonnet Nut",
    visualClues: "White/gray 36mm DST cartridge with orange/red temperature limit ring on top.",
    symptoms: ["Kitchen faucet spout drip", "Weeping under lever", "Low hot flow"],
    tools: "1/8\" Allen key, adjustable wrench",
    proTips: "Check red limit ring setting if customer complains hot water isn't hot enough.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "delta-rp25513", brand: "Delta", name: "RP25513 Two-Handle Stem + RP4993 Seats", partNumber: "RP25513",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "D-Stem / Flat", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (2-Handle Delta Lavatory/Kitchen)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "White plastic stem with brass tip and quarter-turn stop; fits hot or cold side.",
    symptoms: ["Drip from hot or cold handle", "Handle rotates past off"],
    tools: "Allen key, adjustable wrench",
    proTips: "Always replace RP4993 seat & spring underneath when swapping RP25513.",
    gtaPrice: "$215 – $295 (pair)"
  },
  {
    id: "delta-rp70538", brand: "Delta", name: "RP70538 Single-Handle Pressure-Balance", partNumber: "RP70538",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium-High (Delta Foundations & Peerless)",
    retention: "Threaded Bonnet Nut",
    visualClues: "Compact gray/white single-piece cartridge used in Delta Foundations / Peerless builder-grade tub/showers.",
    symptoms: ["Tub spout drip", "Crossover", "Temp fluctuation"],
    tools: "Allen key, strap wrench",
    proTips: "Common in budget condo renos and rental properties; verify check valve RP73625 if crossover persists.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "delta-rp51919", brand: "Delta", name: "RP51919 6-Setting Integrated Diverter", partNumber: "RP51919",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "32mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Custom Multi-Function Showers)",
    retention: "Brass Bonnet Nut",
    visualClues: "6-setting diverter cartridge (3 individual + 3 shared positions) for Delta R11000 / R22000 rough-ins.",
    symptoms: ["Both heads drip", "Diverter handle stuck"],
    tools: "Deep socket, Allen key",
    proTips: "Confirm 6-setting (RP51919) vs 3-setting (RP51918) before ordering.",
    gtaPrice: "$295 – $410"
  },
  {
    id: "delta-rp51918", brand: "Delta", name: "RP51918 3-Setting Integrated Diverter", partNumber: "RP51918",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "32mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (2-Outlet Custom Showers)",
    retention: "Brass Bonnet Nut",
    visualClues: "3-setting diverter cartridge (2 individual + 1 shared) for Delta R11000 rough-in.",
    symptoms: ["Diverter bypass leak", "Stiff selector"],
    tools: "Deep socket, Allen key",
    proTips: "Flush rough-in body to remove tile grout/debris that scores diverter seals.",
    gtaPrice: "$285 – $395"
  },
  {
    id: "delta-rp1740", brand: "Delta", name: "RP1740 Legacy Delex Two-Handle Stem", partNumber: "RP1740",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "D-Stem / Flat", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Older 1980s–90s Homes)",
    retention: "Brass Bonnet Nut",
    visualClues: "White plastic stem with stainless steel plate at bottom; pairs with RP4993 seat & spring.",
    symptoms: ["Two-handle drip", "Weeping around stem"],
    tools: "Adjustable wrench, needle-nose pliers",
    proTips: "Direct swap with RP25513 in many Delex bodies; always replace seat & spring.",
    gtaPrice: "$215 – $295 (pair)"
  },

  // ================= SYMMONS (4) =================
  {
    id: "symmons-ta10", brand: "Symmons", name: "Temptrol TA-10 Spindle + TA-4 Seats", partNumber: "TA-10 + TA-4",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spindle / Compression", diameter: "34mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Very High (1970s–2000s Toronto High-Rise Condos)",
    retention: "Threaded Brass Cap Assembly",
    visualClues: "Heavy commercial brass spindle with internal rattling piston. Iconic in older Toronto condo/apartment towers (Scarlett Rd, Midtown, Etobicoke).",
    symptoms: ["#1 Condo hot/cold crossover culprit", "Lukewarm water across vertical riser", "Spout drip"],
    tools: "Symmons T-35A & T-35B Seat Removal Tools, large wrench",
    proTips: "Shake TA-10 — if piston doesn't rattle freely, it's seized and causing crossover! ALWAYS replace TA-10 AND TA-4 seats together.",
    gtaPrice: "$350 – $495"
  },
  {
    id: "symmons-t12a", brand: "Symmons", name: "T-12A Temptrol Cap Assembly", partNumber: "T-12A",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spindle / Compression", diameter: "34mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Temptrol Shower Valves)",
    retention: "Threaded Outer Brass Nut",
    visualClues: "Large hex brass cap housing the packing nut & washer around the TA-10 spindle.",
    symptoms: ["Water leaking out behind shower handle into wall cavity"],
    tools: "Large adjustable wrench",
    proTips: "Keep T-12A cap gaskets on the truck — cracked cap gaskets cause hidden behind-escutcheon condo leaks.",
    gtaPrice: "$245 – $350"
  },
  {
    id: "symmons-ta25", brand: "Symmons", name: "TA-25A / TA-25B Temptrol Diverter Spindle", partNumber: "TA-25A / TA-25B",
    category: "Roman Tub / Diverter", valveType: "Compression / Spindle", stemType: "Spindle / Compression", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Temptrol Tub/Shower Combos)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Small secondary brass diverter spindle mounted above/beside the main Temptrol handle.",
    symptoms: ["Water runs from tub spout while shower is on", "Diverter handle leaks"],
    tools: "Adjustable wrench, Allen key",
    proTips: "TA-25A = tub/shower diverter; TA-25B = volume control. Always inspect nylon diverter seat.",
    gtaPrice: "$250 – $350"
  },
  {
    id: "symmons-kn4", brand: "Symmons", name: "KN-4 Ceramic Hot/Cold Cartridge", partNumber: "KN-4",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Symmons Commercial & Condo Lavs)",
    retention: "Threaded Brass Body",
    visualClues: "1/4-turn commercial brass ceramic cartridge for Symmons two-handle faucets.",
    symptoms: ["Commercial sink drip", "Loose lever"],
    tools: "Adjustable wrench, Allen key",
    proTips: "Heavy-duty commercial brass body; check red/blue rotation direction.",
    gtaPrice: "$245 – $345"
  },

  // ================= KOHLER (8) =================
  {
    id: "kohler-gp876851", brand: "Kohler", name: "Rite-Temp Mixer Cap + Pressure Balancing Unit", partNumber: "GP876851 (GP77759 + GP500520)",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "44mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (GTA Custom Homes & Upscale Condos)",
    retention: "4 Machine Screws",
    visualClues: "Two-piece assembly: black square-flanged mixer cap (GP77759) bolted over cylindrical PBU (GP500520).",
    symptoms: ["Severe hot/cold crossover", "Only hot or only cold water", "Spout drip"],
    tools: "Phillips screwdriver, needle-nose pliers",
    proTips: "ALWAYS install combo kit GP876851 (both cap + PBU). A ruptured GP500520 diaphragm causes massive condo crossover.",
    gtaPrice: "$350 – $495"
  },
  {
    id: "kohler-gp800881", brand: "Kohler", name: "Rite-Temp Next-Gen (K-8304 Rough-In)", partNumber: "GP800881 / 1288794",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "42mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Growing (2018+ GTA Renovations)",
    retention: "2 Mounting Screws",
    visualClues: "Single-piece modular pressure-balance cartridge for newer Kohler K-8304 brass valve.",
    symptoms: ["Spout drip", "Temperature swings", "Crossover"],
    tools: "Phillips screwdriver, Allen key",
    proTips: "NOT backwards-compatible with older K-304 valves — verify rough-in first.",
    gtaPrice: "$325 – $450"
  },
  {
    id: "kohler-gp77005", brand: "Kohler", name: "GP77005-RP Ceramic Valving (Hot / CCW)", partNumber: "GP77005-RP",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Kohler 2-Handle Widespread/Centerset)",
    retention: "Threaded Brass Cartridge",
    visualClues: "Solid brass 1/4-turn ceramic valve (counter-clockwise close = Hot side in most trims).",
    symptoms: ["Hot side dripping", "Stiff widespread handle"],
    tools: "17mm/deep socket, Allen key",
    proTips: "Pair with GP77006-RP (Cold). Verify CW vs CCW before tightening trim.",
    gtaPrice: "$250 – $350 (pair)"
  },
  {
    id: "kohler-gp77006", brand: "Kohler", name: "GP77006-RP Ceramic Valving (Cold / CW)", partNumber: "GP77006-RP",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Kohler 2-Handle Widespread/Centerset)",
    retention: "Threaded Brass Cartridge",
    visualClues: "Solid brass 1/4-turn ceramic valve (clockwise close = Cold side).",
    symptoms: ["Cold side dripping", "Handle play"],
    tools: "17mm/deep socket, Allen key",
    proTips: "Always quote replacing both GP77005-RP and GP77006-RP together.",
    gtaPrice: "$250 – $350 (pair)"
  },
  {
    id: "kohler-gp1016515", brand: "Kohler", name: "GP1016515 UltraGlide Ceramic Disc", partNumber: "GP1016515",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Modern Kohler 2-Handle Faucets)",
    retention: "Threaded Brass Collar",
    visualClues: "Dry-stem ceramic valve with blue/red O-ring seal; zero contact between water and stem threads.",
    symptoms: ["Faucet drip", "Hard-to-turn handle"],
    tools: "Adjustable wrench, Allen key",
    proTips: "Universal for many post-2010 Kohler 2-handle lavatories; verify spline height.",
    gtaPrice: "$245 – $335 (pair)"
  },
  {
    id: "kohler-gp1092204", brand: "Kohler", name: "GP1092204 1/2\" Thermostatic Cartridge", partNumber: "GP1092204",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "36mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Luxury Kohler Showers)",
    retention: "Threaded Brass Nut",
    visualClues: "Brass wax-element thermostatic cartridge for K-2972 / K-2975 Kohler thermostatic rough-ins.",
    symptoms: ["Lukewarm shower", "Crossover", "Temp dial frozen"],
    tools: "Deep socket, digital thermometer",
    proTips: "Clean integral check valves on rough-in body and recalibrate to 100°F (38°C).",
    gtaPrice: "$495 – $695"
  },
  {
    id: "kohler-gp30413", brand: "Kohler", name: "GP30413 1/2\" High-Flow Ceramic Valve", partNumber: "GP30413",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Kohler Roman Tubs & Volume Controls)",
    retention: "Threaded Brass Body",
    visualClues: "Heavy 1/2\" high-flow ceramic cartridge used in Kohler K-300 Roman tubs and volume controls.",
    symptoms: ["Roman tub drip", "Volume valve weeping"],
    tools: "Deep socket, Allen key",
    proTips: "Check whether CW (GP30413) or CCW (GP30412) is needed.",
    gtaPrice: "$295 – $410"
  },
  {
    id: "kohler-gp76851", brand: "Kohler", name: "GP76851 Rite-Temp Mixer Cap Only", partNumber: "GP76851 / GP77759",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "D-Stem / Flat", diameter: "44mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "High (Older K-304 Valves)",
    retention: "4 Machine Screws",
    visualClues: "Black square-flanged cap only (front half of GP876851).",
    symptoms: ["Drip when shut off"],
    tools: "Phillips screwdriver",
    proTips: "Only use solo if the rear GP500520 PBU was recently replaced; otherwise install full GP876851.",
    gtaPrice: "$275 – $385"
  },

  // ================= RIOBEL (6) =================
  {
    id: "riobel-400403", brand: "Riobel", name: "R23 Coaxial Pressure-Balance Cartridge", partNumber: "400403",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Very High (Toronto Luxury Condos & Custom Homes)",
    retention: "Threaded Brass Retaining Nut",
    visualClues: "Quebec-designed coaxial cartridge for Riobel R23 1/2\" rough-in (up to 3 functions).",
    symptoms: ["Lukewarm shower", "Hot/cold crossover", "Stiff handle"],
    tools: "Deep thin-wall socket / strap wrench, Allen keys",
    proTips: "Snap a photo of the rough-in body before calling Noble. Clean R23 integral check screens!",
    gtaPrice: "$395 – $550"
  },
  {
    id: "riobel-400399", brand: "Riobel", name: "R23 / R45 1/2\" Thermostatic Cartridge", partNumber: "400399",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "38mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Very High (Toronto Custom Renos)",
    retention: "Threaded Brass Nut",
    visualClues: "Brass wax-element thermostatic cartridge for Riobel R23/R45 coaxial thermostatic trims.",
    symptoms: ["Condo crossover", "Won't reach full hot", "Calcified temp dial"],
    tools: "Deep socket, thermometer for 38°C calibration",
    proTips: "Inspect and replace Riobel check valves (400435) whenever replacing a thermostatic cartridge.",
    gtaPrice: "$450 – $625"
  },
  {
    id: "riobel-400400", brand: "Riobel", name: "R45 / R51 3/4\" High-Flow Thermostatic", partNumber: "400400",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "42mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Luxury GTA Custom Showers)",
    retention: "Threaded Brass Nut",
    visualClues: "Larger 3/4\" high-flow thermostatic cartridge serving multi-head / body-spray Riobel showers.",
    symptoms: ["Temperature drift", "Crossover", "Low hot flow"],
    tools: "Deep socket, digital thermometer",
    proTips: "Verify 1/2\" (400399) vs 3/4\" (400400) rough-in size before ordering from Noble.",
    gtaPrice: "$495 – $695"
  },
  {
    id: "riobel-400406", brand: "Riobel", name: "400406 2/3-Way Ceramic Diverter", partNumber: "400406",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "32mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Riobel Coaxial Showers)",
    retention: "Threaded Retaining Nut",
    visualClues: "Ceramic diverter cartridge inside Riobel R23/R45 valves switching between rain head, handheld, and spout.",
    symptoms: ["Water leaking from both outlets", "Stiff diverter"],
    tools: "Deep socket, Allen key",
    proTips: "Flush rough-in lines before installing to protect ceramic plates.",
    gtaPrice: "$325 – $445"
  },
  {
    id: "riobel-400422", brand: "Riobel", name: "400422 35mm Single-Lever Ceramic", partNumber: "400422",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Riobel Kitchen & Lavatory Faucets)",
    retention: "Threaded Brass Nut",
    visualClues: "Standard 35mm blue/white ceramic cartridge used across Riobel Equinox, Zendo, and Venty faucets.",
    symptoms: ["Spout drip", "Leak around lever collar"],
    tools: "2.5mm Allen key, adjustable wrench",
    proTips: "Measure cartridge diameter (25mm vs 35mm) — Riobel slim lavs sometimes use 25mm.",
    gtaPrice: "$265 – $365"
  },
  {
    id: "riobel-400435", brand: "Riobel", name: "400435 Integral Check Valve Pair", partNumber: "400435",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Diaphragm / Internal", diameter: "16mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Very High (All Riobel R23/R45 Valves)",
    retention: "Threaded Brass Plugs",
    visualClues: "Pair of spring-loaded check valves with fine mesh strainers inside the hot/cold service stops.",
    symptoms: ["Hot/cold crossover on condo riser", "Low pressure on one side"],
    tools: "Flathead screwdriver, needle-nose pliers",
    proTips: "Always inspect these first on Riobel lukewarm-water calls — often fixes crossover in 20 minutes.",
    gtaPrice: "$245 – $350"
  },

  // ================= GROHE (6) =================
  {
    id: "grohe-47439000", brand: "Grohe", name: "47439000 TurboStat 1/2\" Thermostatic", partNumber: "47439000",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "34mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Downtown Toronto Luxury Condos)",
    retention: "34mm Hex Nut / Circlip",
    visualClues: "German wax-element thermostatic cartridge with fine mesh screens around brass/polymer body.",
    symptoms: ["Whole-line condo crossover", "Won't reach full hot", "Calcified temp knob"],
    tools: "34mm deep socket, snap-ring pliers, thermometer",
    proTips: "ALWAYS check/replace Grohe integral check valves (47189000) too. Recalibrate 38°C safety stop.",
    gtaPrice: "$495 – $725"
  },
  {
    id: "grohe-47450000", brand: "Grohe", name: "47450000 TurboStat 3/4\" Thermostatic", partNumber: "47450000",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "38mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Luxury Custom Showers)",
    retention: "34mm/38mm Retaining Nut",
    visualClues: "High-flow 3/4\" Grohe TurboStat thermostatic cartridge for multi-outlet custom showers.",
    symptoms: ["Temperature won't hold", "Crossover", "Low hot flow"],
    tools: "Deep socket, thermometer",
    proTips: "Verify 1/2\" (47439000) vs 3/4\" (47450000) before ordering.",
    gtaPrice: "$550 – $795"
  },
  {
    id: "grohe-47189000", brand: "Grohe", name: "47189000 Integral Check Valves (Pair)", partNumber: "47189000",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Diaphragm / Internal", diameter: "15mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Grohe Thermostatic Condos)",
    retention: "Threaded Check Housings",
    visualClues: "Compact brass/plastic check valves installed behind Grohe trim plates.",
    symptoms: ["Cold water bleeding into hot riser", "Lukewarm condo stack"],
    tools: "Socket / flathead screwdriver",
    proTips: "Failed 47189000 checks are one of the stealthiest condo crossover culprits in downtown Toronto.",
    gtaPrice: "$275 – $395"
  },
  {
    id: "grohe-46048000", brand: "Grohe", name: "46048000 SilkMove 46mm Ceramic Disc", partNumber: "46048000",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "46mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Grohe Ladylux / Europlus Kitchens)",
    retention: "Two Vertical Mounting Screws",
    visualClues: "Large 46mm blue/black polymer body held by two screws under chrome dome cap.",
    symptoms: ["Spout drip", "Leak around lever collar", "Stiff handle"],
    tools: "3mm Allen key, Phillips screwdriver",
    proTips: "Measure diameter (46mm vs 35mm) — tighten both screws evenly to compress bottom O-rings.",
    gtaPrice: "$295 – $410"
  },
  {
    id: "grohe-46374000", brand: "Grohe", name: "46374000 SilkMove 35mm Ceramic Disc", partNumber: "46374000",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Grohe Concetto / Eurosmart Lavs)",
    retention: "Two Vertical Mounting Screws",
    visualClues: "Compact 35mm version of the SilkMove ceramic cartridge.",
    symptoms: ["Lavatory spout drip", "Stiff lever"],
    tools: "3mm Allen key, Phillips screwdriver",
    proTips: "Very common in modern Toronto condo bathrooms; stock 1–2 on the truck.",
    gtaPrice: "$285 – $395"
  },
  {
    id: "grohe-45882000", brand: "Grohe", name: "45882000 1/2\" 90° Ceramic Headpart", partNumber: "45882000 / 45883000",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Grohe 2-Handle Widespreads)",
    retention: "Threaded Brass Cartridge",
    visualClues: "1/2\" brass ceramic cartridge (45882000 right-close / 45883000 left-close).",
    symptoms: ["2-handle drip", "Weeping around stem"],
    tools: "17mm socket, Allen key",
    proTips: "Confirm left vs right rotation before ordering.",
    gtaPrice: "$275 – $385"
  },

  // ================= HANSGROHE (5) =================
  {
    id: "hansgrohe-94282000", brand: "Hansgrohe", name: "94282000 iBox MTC Thermostatic", partNumber: "94282000",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "36mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Downtown Toronto Luxury Condos)",
    retention: "Threaded Brass Retaining Ring",
    visualClues: "Installed inside green circular Hansgrohe iBox Universal rough-in; brass hex nut & fluted spline.",
    symptoms: ["Hot/cold crossover", "Lukewarm shower", "Seized temp dial"],
    tools: "24mm–32mm deep socket, Allen keys, thermometer",
    proTips: "Inspect iBox integral service stops and backflow check cartridges for scale.",
    gtaPrice: "$475 – $695"
  },
  {
    id: "hansgrohe-88627000", brand: "Hansgrohe", name: "88627000 iBox Pressure-Balance", partNumber: "88627000",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Square / Lever", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (iBox Condo Showers)",
    retention: "Threaded Brass Collar",
    visualClues: "Single-handle pressure-balance cartridge for Hansgrohe iBox Universal rough-in.",
    symptoms: ["Spout drip", "Crossover", "Stiff lever"],
    tools: "Allen key, deep socket",
    proTips: "Check red safety limit ring position before reassembling handle.",
    gtaPrice: "$375 – $525"
  },
  {
    id: "hansgrohe-96362000", brand: "Hansgrohe", name: "96362000 iBox Shutoff / Diverter", partNumber: "96362000",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "28mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (iBox Thermostatic Trims)",
    retention: "Threaded Brass Body",
    visualClues: "Upper shutoff/diverter cartridge paired above the 94282000 thermostatic cartridge.",
    symptoms: ["Showerhead drips when shut off", "Won't divert cleanly"],
    tools: "Deep socket, Allen key",
    proTips: "If a thermostatic iBox shower drips when OFF, replace THIS shutoff cartridge — not the thermostatic cartridge!",
    gtaPrice: "$325 – $450"
  },
  {
    id: "hansgrohe-92730000", brand: "Hansgrohe", name: "92730000 M2 / M3 35mm Ceramic Disc", partNumber: "92730000",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Hansgrohe Talis / Metris Faucets)",
    retention: "Threaded Brass Nut",
    visualClues: "35mm ceramic cartridge with joystick lever stem and red/blue hot-limit ring.",
    symptoms: ["Spout drip", "Leak under handle cap"],
    tools: "3mm Allen key, adjustable wrench",
    proTips: "Direct OEM replacement for older 92730000/95658000 M2/M3 single-hole faucets.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "hansgrohe-94008000", brand: "Hansgrohe", name: "94008000 / 94009000 90° Ceramic Pair", partNumber: "94008000 (Cold) / 94009000 (Hot)",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Hansgrohe Widespread Lavs)",
    retention: "Threaded Brass Body",
    visualClues: "90° ceramic cartridges (94008000 cold / 94009000 hot).",
    symptoms: ["Widespread faucet drip", "Loose handle"],
    tools: "17mm socket, Allen key",
    proTips: "Replace hot and cold together.",
    gtaPrice: "$285 – $395 (pair)"
  },

  // ================= AMERICAN STANDARD (7) =================
  {
    id: "amstd-023529", brand: "American Standard", name: "R110/R120 Pressure Balance Unit + Ceramic", partNumber: "023529-0070A + M952100-0070A",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Square / Lever", diameter: "47mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Very High (GTA Builder Condos & Commercial)",
    retention: "3 Mounting Screws + Pull-Out PBU",
    visualClues: "Two-piece assembly: white/blue ceramic disc cartridge screwed onto rear gray/black PBU (023529-0070A).",
    symptoms: ["Hot/cold crossover", "Spout drip", "Stuck balancing spool"],
    tools: "Phillips screwdriver, needle-nose pliers",
    proTips: "Replace BOTH ceramic cartridge and rear PBU together — leaving an old PBU guarantees a callback.",
    gtaPrice: "$325 – $450"
  },
  {
    id: "amstd-994053", brand: "American Standard", name: "994053-0070A Reliant / Colony Ceramic", partNumber: "994053-0070A",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Residential & Condo Rental Suites)",
    retention: "Threaded Collar / Retainer",
    visualClues: "White ceramic disc cartridge used across Colony, Reliant, and Cadet 2-handle/single faucets.",
    symptoms: ["Slow spout drip", "Water weeping under handle"],
    tools: "Allen key, adjustable pliers",
    proTips: "Verify stem tip (broached vs square) before ordering.",
    gtaPrice: "$215 – $295"
  },
  {
    id: "amstd-m962160", brand: "American Standard", name: "M962160-0070A Modern Single-Lever 35mm", partNumber: "M962160-0070A",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Modern American Standard Kitchens)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "35mm ceramic cartridge with square lever stem for newer pull-down kitchen faucets.",
    symptoms: ["Kitchen spout drip", "Gritty handle"],
    tools: "2.5mm Allen key, adjustable wrench",
    proTips: "Flush supply lines when swapping to prevent grit from scoring new ceramic discs.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "amstd-a954440", brand: "American Standard", name: "A954440-0070A 47mm Ceramic Disc", partNumber: "A954440-0070A",
    category: "Tub / Shower", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "47mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "High (Reliant / Ceramix Tub & Shower)",
    retention: "3 Mounting Screws",
    visualClues: "Wide 47mm ceramic disc cartridge with 3-bolt flange and red hot-limit stop.",
    symptoms: ["Tub spout drip", "Leak around trim plate"],
    tools: "Phillips screwdriver, Allen key",
    proTips: "Inspect rubber seals on the back of the 47mm base before bolting down.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "amstd-m952120", brand: "American Standard", name: "M952120-0070A Flash Rough-In PB Cartridge", partNumber: "M952120-0070A",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Square / Lever", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Growing (Newer Flash RU101 Rough-In)",
    retention: "3 Screws / Retaining Ring",
    visualClues: "One-piece ceramic pressure-balance cartridge for newer American Standard Flash rough-ins.",
    symptoms: ["Crossover", "Temperature drift", "Shower drip"],
    tools: "Phillips screwdriver, Allen key",
    proTips: "Flash rough-in uses one-piece cartridge unlike older two-piece R110/R120.",
    gtaPrice: "$315 – $435"
  },
  {
    id: "amstd-m964405", brand: "American Standard", name: "M964405-0070A Thermostatic Wax Element", partNumber: "M964405-0070A",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "36mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Upscale American Standard Showers)",
    retention: "Threaded Brass Collar",
    visualClues: "Brass wax-element thermostatic cartridge for R510/R520 rough-in valves.",
    symptoms: ["Lukewarm water", "Crossover", "Stuck dial"],
    tools: "Deep socket, thermometer",
    proTips: "Clean integral check screens and calibrate to 38°C.",
    gtaPrice: "$450 – $625"
  },
  {
    id: "amstd-m962131", brand: "American Standard", name: "M962131-0070A Commercial Metering/Ceramic", partNumber: "M962131-0070A",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Commercial Plazas & Office Washrooms)",
    retention: "Threaded Brass Body",
    visualClues: "Heavy commercial quarter-turn ceramic cartridge for American Standard Monterey/Heritage commercial sinks.",
    symptoms: ["Commercial lavatory drip", "Handle spinning"],
    tools: "Adjustable wrench, Allen key",
    proTips: "Verify CW vs CCW (red vs blue ring).",
    gtaPrice: "$235 – $335"
  },

  // ================= PFISTER (6) =================
  {
    id: "pfister-974-042", brand: "Pfister", name: "974-042 / 974-5319 0X8 / JX8 Pressure-Balance", partNumber: "974-042 / 974-5319",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "44mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium-High (1990s–2015 GTA Condos)",
    retention: "4 Corner Screws",
    visualClues: "Square-flanged white/gray cartridge held by 4 screws; 974-5319 replaces older 2-piece 0X8 cartridges.",
    symptoms: ["Hot/cold crossover", "Tub spout drip", "Stiff handle"],
    tools: "Phillips screwdriver, Allen key",
    proTips: "Verify 'UP' marking on flange — upside down reverses hot/cold. Flush 0X8 body before seating.",
    gtaPrice: "$295 – $410"
  },
  {
    id: "pfister-974-074", brand: "Pfister", name: "974-074 Ceramic Disc Single-Control", partNumber: "974-074",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "40mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Pfister Single-Handle Kitchens/Lavs)",
    retention: "Threaded Retaining Ring",
    visualClues: "White ceramic disc cartridge with 2 locating pins on bottom.",
    symptoms: ["Spout drip", "Leak around lever base"],
    tools: "Allen key, adjustable pliers",
    proTips: "Check rubber bottom seals for grit before reassembling.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "pfister-910-030", brand: "Pfister", name: "910-030 Legacy Compression Stem (Hot/Cold)", partNumber: "910-030",
    category: "Tub / Shower", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (1970s–80s Older GTA Homes)",
    retention: "Threaded Brass Stem",
    visualClues: "Classic 12-spline brass compression stem (approx 5-9/16\" long) for old 3-handle Price Pfister tub/showers.",
    symptoms: ["Tub spout dripping", "Need to crank handle hard to shut off"],
    tools: "Shower socket wrench set, seat wrench",
    proTips: "Always replace the brass seat (#970-500) inside the valve body too — a new washer on a nicked seat drips in a week.",
    gtaPrice: "$285 – $425 (3-stem rebuild)"
  },
  {
    id: "pfister-910-900", brand: "Pfister", name: "910-900 Ceramic 2-Handle Cartridge", partNumber: "910-900",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Pfister 2-Handle Lavs & Roman Tubs)",
    retention: "Threaded Brass Body",
    visualClues: "12-spline brass ceramic 1/4-turn cartridge; reversible for hot or cold.",
    symptoms: ["Lavatory drip", "Stiff handle"],
    tools: "Deep socket / adjustable wrench",
    proTips: "Flip the white stop washer under the C-clip to switch between hot and cold rotation.",
    gtaPrice: "$225 – $315 (pair)"
  },
  {
    id: "pfister-974-321", brand: "Pfister", name: "974-321 Single-Control Kitchen 35mm", partNumber: "974-321",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (Modern Pfister Kitchens)",
    retention: "Threaded Bonnet Nut",
    visualClues: "35mm gray/white ceramic disc cartridge for Pfister Marielle, Pasadena, and Pfirst series.",
    symptoms: ["Kitchen drip", "Weeping under handle"],
    tools: "Allen key, adjustable wrench",
    proTips: "Inspect O-rings on spout hub at the same time if kitchen faucet leaks at base.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "pfister-974-291", brand: "Pfister", name: "974-291 Legacy 0X8 Pressure-Balance Sub-Assembly", partNumber: "974-291",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Diaphragm / Internal", diameter: "42mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium (1990s Pfister Showers)",
    retention: "Seated Behind Front Cap",
    visualClues: "Rear pressure-balancing unit in older two-piece Pfister 0X8 valves.",
    symptoms: ["Hot/cold crossover", "No hot water"],
    tools: "Phillips screwdriver, needle-nose pliers",
    proTips: "Upgrading the entire stack to single-piece 974-5319 is usually faster and more reliable.",
    gtaPrice: "$295 – $410"
  },

  // ================= WALTEC (CANADA) (4) =================
  {
    id: "waltec-96101", brand: "Waltec", name: "96101 / RP96101LF (W-21X) Cold Stem", partNumber: "96101 / W-21X",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (1970s–90s Ontario Homes & Apartments)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Classic Canadian Waltec 2-handle cold-side cartridge/stem (Master Plumber cross-ref W-21X).",
    symptoms: ["Cold side dripping", "Weeping around handle"],
    tools: "Adjustable wrench, seat wrench",
    proTips: "Waltec is everywhere in older Toronto apartments — always inspect/replace rubber seat & spring underneath.",
    gtaPrice: "$215 – $295 (pair)"
  },
  {
    id: "waltec-w20x", brand: "Waltec", name: "Waltec Hot Side Stem (W-20X)", partNumber: "W-20X",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Older Ontario Apartments & Homes)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Hot-side counterpart to W-21X for classic Canadian Waltec two-handle faucets.",
    symptoms: ["Hot side dripping", "Stiff handle"],
    tools: "Adjustable wrench",
    proTips: "Always carry both W-20X and W-21X — Noble & Master Plumber stock them across the GTA.",
    gtaPrice: "$215 – $295 (pair)"
  },
  {
    id: "waltec-76900", brand: "Waltec", name: "76900 / 76100 Two-Handle Brass Stem (Hot / Cold)", partNumber: "76900 / 76100",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (1970s–2000s Ontario Homes & Condos)",
    retention: "Threaded Brass Hex Bonnet",
    visualClues: "Solid-brass Waltec / Moen Canada two-handle stem cartridge (independent hot or cold side) with broached spline stem.",
    symptoms: ["Hot or cold side dripping", "Stiff handle", "Weeping around stem"],
    tools: "Adjustable wrench, deep socket, seat wrench",
    proTips: "Two-handle independent stem (no internal crossover). Always inspect/replace the seat and replace hot and cold stems as a pair.",
    gtaPrice: "$215 – $295 (pair)"
  },
  {
    id: "waltec-w3x", brand: "Waltec", name: "W-3X Legacy Tub/Shower Stem", partNumber: "W-3X",
    category: "Tub / Shower", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (1960s–80s Toronto Homes)",
    retention: "Threaded Brass Stem",
    visualClues: "Longer Canadian Waltec brass compression stem for 2- and 3-handle tub/shower valves.",
    symptoms: ["Tub spout running", "Packing leak"],
    tools: "Shower socket wrench set, seat wrench",
    proTips: "Replace the renewable brass seat while the stem is out.",
    gtaPrice: "$285 – $410"
  },

  // ================= EMCO (CANADA) (4) =================
  {
    id: "emco-1057", brand: "Emco", name: "1057 / 1057N-LF (E-1X) Classic Hot/Cold Stem", partNumber: "1057 / 1057N-LF (E-1X)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (1960s–90s Toronto Homes & Condos)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Iconic Canadian Emco brass compression stem (Master Plumber ref E-1X).",
    symptoms: ["Two-handle drip", "Hard to shut off", "Stem packing leak"],
    tools: "Adjustable wrench, Emco seat wrench",
    proTips: "E-1X is one of the highest-volume legacy Canadian stems in Toronto — replace washer and seat together.",
    gtaPrice: "$215 – $295 (pair)"
  },
  {
    id: "emco-4157", brand: "Emco", name: "54-195223 / 4157 (E-4X) Laundry / Utility", partNumber: "54-195223 / 4157 (E-4X)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Toronto Basement Laundry Tubs)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Short brass stem used on classic Canadian Emco wall-mount laundry tray faucets.",
    symptoms: ["Laundry faucet dripping", "Packing leak"],
    tools: "Adjustable wrench",
    proTips: "Check whether swapping the whole laundry faucet is cleaner if the brass body is corroded.",
    gtaPrice: "$195 – $275"
  },
  {
    id: "emco-diverter", brand: "Emco", name: "51-194025 Tub/Shower Diverter Stem", partNumber: "51-194025 (E-3X)",
    category: "Roman Tub / Diverter", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Older Toronto 3-Handle Tubs)",
    retention: "Threaded Brass Stem",
    visualClues: "Center diverter stem for older Canadian Emco 3-handle tub/shower valves.",
    symptoms: ["Water pours from spout during shower"],
    tools: "Shower socket wrench set",
    proTips: "Inspect the white nylon diverter washer at the rear of the stem.",
    gtaPrice: "$265 – $375"
  },
  {
    id: "emco-e10x", brand: "Emco", name: "E-10X Ceramic Quarter-Turn Conversion", partNumber: "E-10X",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "18mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Upgraded Emco Faucets)",
    retention: "Threaded Brass Body",
    visualClues: "Quarter-turn ceramic cartridge used in later Emco faucets.",
    symptoms: ["Drip when closed", "Loose handle"],
    tools: "Adjustable wrench",
    proTips: "Verify spline count before ordering.",
    gtaPrice: "$225 – $315"
  },

  // ================= BÉLANGER (CANADA) (4) =================
  {
    id: "belanger-fc9ac", brand: "Bélanger", name: "FC9AC010 / FC9AC006 40mm Pressure-Balance (JH04BD)", partNumber: "FC9AC010 / FC9AC006 (Hain-Yo JH04BD)",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Square / Lever", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Very High (Quebec/Ontario Condos & Hardware)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "40mm blue/white Bélanger pressure-balanced ceramic cartridge used widely in Canadian multi-res buildings.",
    symptoms: ["Condo shower crossover", "Drip from spout", "Stiff lever"],
    tools: "2.5mm Allen key, adjustable wrench",
    proTips: "Huge in GTA condos and RONA/Home Hardware builds — Noble stocks FC9AC series.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "belanger-fc9m6", brand: "Bélanger", name: "FC9M6 Quik Single-Lever Cartridge", partNumber: "FC9M6",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Canadian Kitchen & Lavatory Faucets)",
    retention: "Threaded Nut",
    visualClues: "Compact 35mm single-lever ceramic cartridge for Bélanger Quik series.",
    symptoms: ["Faucet drip", "Handle collar weep"],
    tools: "Allen key, adjustable wrench",
    proTips: "Clean valve seat before installing new FC9M6.",
    gtaPrice: "$215 – $295"
  },
  {
    id: "belanger-fc9ac008", brand: "Bélanger", name: "FC9AC008 35mm Ceramic Disc", partNumber: "FC9AC008",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Bélanger Lavatories & Kitchens)",
    retention: "Threaded Brass Bonnet",
    visualClues: "35mm flat-base ceramic cartridge with two locating pins.",
    symptoms: ["Spout drip", "Gritty operation"],
    tools: "Allen key, wrench",
    proTips: "Check diameter (35mm vs 40mm) before ordering.",
    gtaPrice: "$215 – $295"
  },
  {
    id: "belanger-fc9t010", brand: "Bélanger", name: "FC9T010 Thermostatic Shower Cartridge", partNumber: "FC9T010",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "34mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Bélanger Thermostatic Showers)",
    retention: "Threaded Collar / Set Screw",
    visualClues: "Brass wax-element thermostatic cartridge for Bélanger shower columns and concealed trims.",
    symptoms: ["Lukewarm water", "Crossover", "Temp dial stuck"],
    tools: "Allen key, deep socket, thermometer",
    proTips: "Clean check-valve screens in the rough-in body to prevent repeat scale fouling.",
    gtaPrice: "$375 – $525"
  },

  // ================= CRANE (CANADA) (3) =================
  {
    id: "crane-354001", brand: "Crane", name: "354001 / 039038 (CR-1) Dialese Hot Stem", partNumber: "354001 / CR-1 (PS701X)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (1960s–90s Toronto Homes & Schools)",
    retention: "Threaded Brass Cartridge",
    visualClues: "Classic Canadian Crane Dialese hot-side cartridge (Master Plumber CR-1 / PlumbShop PS701X).",
    symptoms: ["Hot side dripping", "Stem weeping"],
    tools: "Adjustable wrench, screwdriver",
    proTips: "Dialese cartridges close WITH water pressure — replace CR-1 and CR-2 together.",
    gtaPrice: "$225 – $315 (pair)"
  },
  {
    id: "crane-354002", brand: "Crane", name: "354002 / 039037 (CR-2) Dialese Cold Stem", partNumber: "354002 / CR-2 (PS702X)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Older Toronto Homes & Institutions)",
    retention: "Threaded Brass Cartridge",
    visualClues: "Cold-side Crane Dialese cartridge (CR-2 / PS702X).",
    symptoms: ["Cold side dripping", "Stiff handle"],
    tools: "Adjustable wrench",
    proTips: "Always inspect the Crane seat sleeve inside the brass body.",
    gtaPrice: "$225 – $315 (pair)"
  },
  {
    id: "crane-cr5", brand: "Crane", name: "CR-5 Crane Tub/Shower Diverter", partNumber: "CR-5",
    category: "Roman Tub / Diverter", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Vintage Toronto Tubs)",
    retention: "Threaded Brass Stem",
    visualClues: "Long brass Dialese-style diverter stem for 3-handle Crane tubs.",
    symptoms: ["Tub spout won't divert fully to shower"],
    tools: "Shower socket wrench set",
    proTips: "Keep Crane Dialese washers on hand for heritage Toronto homes.",
    gtaPrice: "$265 – $375"
  },

  // ================= AQUABRASS & RUBINET (CANADA) (4) =================
  {
    id: "aquabrass-30911", brand: "Aquabrass", name: "ABCA30911 Quarter-Turn Ceramic (Hot)", partNumber: "ABCA30911",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Toronto Designer Condos & Custom Homes)",
    retention: "Threaded Brass Body",
    visualClues: "Montreal luxury brand 1/4-turn hot-side ceramic cartridge (20-spline).",
    symptoms: ["Designer lavatory drip", "Handle play"],
    tools: "17mm socket, Allen key",
    proTips: "Pair with ABCA30921 (Cold). Noble & Taps/Ginger's carry Aquabrass OEM parts.",
    gtaPrice: "$275 – $385 (pair)"
  },
  {
    id: "aquabrass-30921", brand: "Aquabrass", name: "ABCA30921 Quarter-Turn Ceramic (Cold)", partNumber: "ABCA30921",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Toronto Designer Condos)",
    retention: "Threaded Brass Body",
    visualClues: "Cold-side 1/4-turn ceramic cartridge for Aquabrass widespreads.",
    symptoms: ["Cold drip", "Stiff handle"],
    tools: "17mm socket, Allen key",
    proTips: "Confirm spline count (20-tooth vs 24-tooth) and overall height in mm.",
    gtaPrice: "$275 – $385 (pair)"
  },
  {
    id: "aquabrass-thermo", brand: "Aquabrass", name: "ABCA04000 / Vernet Thermostatic", partNumber: "ABCA04000",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "34mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium-High (Luxury GTA Showers)",
    retention: "Threaded Brass Nut",
    visualClues: "French Vernet wax-element thermostatic cartridge used in Aquabrass concealed showers.",
    symptoms: ["Lukewarm shower", "Crossover", "Frozen temp dial"],
    tools: "Deep socket, thermometer",
    proTips: "Take clear photos + caliper measurements (length & O-ring positions) — Aquabrass uses several Vernet sizes.",
    gtaPrice: "$475 – $675"
  },
  {
    id: "rubinet-pb", brand: "Rubinet", name: "Rubinet Canadian Custom PB & 1/2\" Ceramic", partNumber: "Rubinet R-PB / 1/2\" Ceramic",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (Vaughan/Toronto Custom Homes — Made in Woodbridge!)",
    retention: "Threaded Brass Nut",
    visualClues: "Woodbridge, Ontario luxury manufacturer; uses Flühs brass ceramic stems & Vernet/pressure-balance cartridges.",
    symptoms: ["Shower drip", "Crossover", "Temp drift"],
    tools: "Allen keys, deep socket",
    proTips: "Rubinet factory is right in Woodbridge (GTA!) — call their tech desk with a photo for same-day exact OEM ID.",
    gtaPrice: "$375 – $550"
  },

  // ================= DANZE / GERBER (4) =================
  {
    id: "danze-da507348n", brand: "Danze / Gerber", name: "DA507348N Pressure-Balance Shower", partNumber: "DA507348N",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium (GTA Condo Renos)",
    retention: "Threaded Bonnet Nut",
    visualClues: "Ceramic pressure-balance cartridge with ribbed stem for Danze Parma / Opulence trims.",
    symptoms: ["Shower drip", "Temp fluctuation", "Stiff handle"],
    tools: "Allen key, strap wrench",
    proTips: "Count splines and measure total height (mm) — Danze changed OEM cartridge specs across years.",
    gtaPrice: "$285 – $395"
  },
  {
    id: "danze-da507074", brand: "Danze / Gerber", name: "DA507074 35mm Ceramic Disc", partNumber: "DA507074",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Danze Kitchen & Lav Faucets)",
    retention: "Threaded Brass Bonnet",
    visualClues: "35mm single-lever ceramic cartridge with square stem.",
    symptoms: ["Spout drip", "Leak around lever base"],
    tools: "Allen key, wrench",
    proTips: "Check locating pin spacing on the bottom.",
    gtaPrice: "$225 – $325"
  },
  {
    id: "gerber-ga510015", brand: "Danze / Gerber", name: "GA510015 Treysta Pressure-Balance", partNumber: "GA510015",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Square / Lever", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Growing (Newer Gerber Treysta Rough-Ins)",
    retention: "Threaded Bonnet Ring",
    visualClues: "Modern ceramic disc pressure-balance cartridge for Gerber Treysta rough-in valve.",
    symptoms: ["Crossover", "Spout drip", "Low hot flow"],
    tools: "Allen key, strap wrench",
    proTips: "Has integrated quarter-turn stops on the Treysta valve body — shut off right at the valve.",
    gtaPrice: "$295 – $410"
  },
  {
    id: "danze-da603568", brand: "Danze / Gerber", name: "DA603568 3-Way Diverter Cartridge", partNumber: "DA603568",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "30mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Custom Condo Showers)",
    retention: "Threaded Nut",
    visualClues: "Compact ceramic diverter for Danze multi-head shower valves.",
    symptoms: ["Both heads drip", "Stuck selector"],
    tools: "Deep socket, Allen key",
    proTips: "Verify 2-way vs 3-way diverter trim before ordering.",
    gtaPrice: "$285 – $395"
  },

  // ================= T&S BRASS (COMMERCIAL) (4) =================
  {
    id: "ts-012443", brand: "T&S Brass", name: "012443-40NS Eterna Hot Cartridge w/ Spring Check", partNumber: "012443-40NS",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "Very High (#1 Commercial Restaurant Pre-Rinse in Toronto)",
    retention: "Threaded Brass Spindle",
    visualClues: "Heavy solid-brass commercial spindle with integrated spring check. Two-handle valve — only crosses over if BOTH handles are left open behind a closed pre-rinse spray valve and the spring check fails.",
    symptoms: ["Commercial kitchen pre-rinse dripping", "Hot/cold crossover when spray valve closed!"],
    tools: "Adjustable wrench, Phillips screwdriver",
    proTips: "Restaurant pre-rinse sprayers left ON at the mixing handles are a MASSIVE commercial crossover cause — ALWAYS install the spring-check (-40NS) version!",
    gtaPrice: "$245 – $350"
  },
  {
    id: "ts-002712", brand: "T&S Brass", name: "002712-40NS Eterna Hot w/ Lever & Red Index", partNumber: "002712-40NS",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "Very High (Toronto Restaurants & Commercial Kitchens)",
    retention: "Threaded Brass Spindle",
    visualClues: "Complete hot-side Eterna spindle with spring check, chrome lever handle, and red 'H' index button.",
    symptoms: ["Stripped restaurant handle", "Pre-rinse drip", "Crossover"],
    tools: "Adjustable wrench",
    proTips: "Pair with 002711-40NS (Cold) for a 15-minute commercial kitchen overhaul.",
    gtaPrice: "$265 – $375"
  },
  {
    id: "ts-002711", brand: "T&S Brass", name: "002711-40NS Eterna Cold w/ Lever & Blue Index", partNumber: "002711-40NS",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "Very High (Toronto Restaurants)",
    retention: "Threaded Brass Spindle",
    visualClues: "Complete cold-side (left-to-close) Eterna spindle with spring check, lever handle, and blue 'C' index.",
    symptoms: ["Cold drip", "Pre-rinse crossover"],
    tools: "Adjustable wrench",
    proTips: "Always keep a pair of 002711-40NS & 002712-40NS on commercial service vans.",
    gtaPrice: "$265 – $375"
  },
  {
    id: "ts-011276", brand: "T&S Brass", name: "011276-45 Cerama 1/4-Turn Ceramic (Hot)", partNumber: "011276-45",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "24mm",
    crossoverRisk: "MEDIUM", gtaPrevalence: "High (Upgraded Commercial Kitchens)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Quarter-turn ceramic upgrade for T&S Brass commercial faucets (also available with check valve).",
    symptoms: ["Commercial sink drip", "Worn ceramic seal"],
    tools: "Adjustable wrench",
    proTips: "Great commercial upsell over standard rubber-washer Eterna stems for high-volume kitchens.",
    gtaPrice: "$255 – $360"
  },

  // ================= CHICAGO FAUCETS (COMMERCIAL) (4) =================
  {
    id: "chicago-1099", brand: "Chicago Faucets", name: "1-099XTJKABNF Quaturn Cold (Right-Hand)", partNumber: "1-099XTJKABNF (1-099)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Toronto Schools, Hospitals, Labs & Offices)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Iconic solid-brass Quaturn 1/4-turn compression cartridge (right-hand / cold). Closes WITH water pressure.",
    symptoms: ["Commercial lavatory/lab faucet drip", "Water hammer"],
    tools: "Adjustable wrench, flathead screwdriver",
    proTips: "The whole Quaturn unit is completely rebuildable or swaps in 5 minutes — replace 1-099 and 1-100 as a pair.",
    gtaPrice: "$235 – $335 (pair)"
  },
  {
    id: "chicago-1100", brand: "Chicago Faucets", name: "1-100XTJKABNF Quaturn Hot (Left-Hand)", partNumber: "1-100XTJKABNF (1-100)",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Institutional & Commercial)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Left-hand (hot) Quaturn 1/4-turn brass compression cartridge.",
    symptoms: ["Hot side commercial drip", "Stiff handle"],
    tools: "Adjustable wrench",
    proTips: "Low-lead compliant suffix JKABNF is standard for all Ontario potable water installs.",
    gtaPrice: "$235 – $335 (pair)"
  },
  {
    id: "chicago-245", brand: "Chicago Faucets", name: "1-099-245JKABNF Control-A-Flo Adjustable", partNumber: "1-099-245JKABNF",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (Commercial Labs & Washrooms)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Quaturn cartridge with built-in adjustable flow-control sleeve to stop high-pressure splashing.",
    symptoms: ["Excessive commercial sink splash", "Drip"],
    tools: "Adjustable wrench",
    proTips: "Great problem-solver for high-pressure downtown Toronto commercial washrooms.",
    gtaPrice: "$245 – $345"
  },
  {
    id: "chicago-ceramic", brand: "Chicago Faucets", name: "1-099XK / 1-100XK Ceramic 1/4-Turn Pair", partNumber: "1-099XKJKABNF / 1-100XKJKABNF",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Modern Commercial Upgrades)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Ceramic disc version of the classic Quaturn — drops straight into existing Chicago Faucets bodies.",
    symptoms: ["Commercial drip", "Frequent washer wear"],
    tools: "Adjustable wrench",
    proTips: "Pitch this ceramic upgrade to commercial PMs tired of replacing rubber seat washers.",
    gtaPrice: "$265 – $375 (pair)"
  },

  // ================= SPEAKMAN (COMMERCIAL) (3) =================
  {
    id: "speakman-0532", brand: "Speakman", name: "RPG05-0532-CA Commander Perfect Valve", partNumber: "RPG05-0532-CA",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "22mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (Commercial & Institutional Washrooms)",
    retention: "Threaded Brass Body",
    visualClues: "Red/blue commercial 1/4-turn ceramic Perfect Valve for Speakman Commander series.",
    symptoms: ["Commercial lavatory drip", "Handle spinning past stop"],
    tools: "Adjustable wrench, Allen key",
    proTips: "Verify short vs long stem and red (hot) vs blue (cold).",
    gtaPrice: "$245 – $345"
  },
  {
    id: "speakman-121049", brand: "Speakman", name: "RPG05-121049 Commercial Retrofit Cartridge", partNumber: "RPG05-121049",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium (Gyms, Hotels & Institutional Showers)",
    retention: "Retaining Ring / Screws",
    visualClues: "Black retrofit pressure-balance cartridge replacing older tan Speakman Sentinel Mark II cartridges.",
    symptoms: ["Gym/hotel shower crossover", "Temperature drift", "Spout drip"],
    tools: "Phillips screwdriver, Allen key",
    proTips: "Direct OEM upgrade for older tan Sentinel Mark II cartridges.",
    gtaPrice: "$345 – $475"
  },
  {
    id: "speakman-108762", brand: "Speakman", name: "RPG05-108762 Widespread / Centerset", partNumber: "RPG05-108762",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Speakman Commercial Suites)",
    retention: "Threaded Brass Nut",
    visualClues: "Ceramic cartridge for Speakman SB-2141 / Chelsea commercial lavatories.",
    symptoms: ["Lavatory drip"],
    tools: "Adjustable wrench",
    proTips: "Flush supply lines before installing.",
    gtaPrice: "$235 – $335"
  },

  // ================= TOTO (4) =================
  {
    id: "toto-thp5626", brand: "TOTO", name: "THP5626 Single-Handle Ceramic Cartridge", partNumber: "THP5626",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (TOTO GS / Luxury Condos)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Precision TOTO single-handle ceramic disc cartridge for GS series (TLG03301U).",
    symptoms: ["Lavatory drip", "Stiff lever"],
    tools: "Allen key, deep socket",
    proTips: "TOTO parts are model-specific — confirm faucet model code stamped on supply tag.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "toto-thp4504", brand: "TOTO", name: "THP4504 Soirée Single-Handle Ceramic", partNumber: "THP4504",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Upscale Toronto Homes)",
    retention: "Threaded Bonnet Nut",
    visualClues: "Ceramic disc cartridge for TOTO Soirée / Guinevere single-handle lavatories.",
    symptoms: ["Spout drip", "Leak around lever"],
    tools: "Allen key, adjustable wrench",
    proTips: "Lubricate bonnet threads lightly to avoid galling.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "toto-thp4865", brand: "TOTO", name: "THP4865 (Hot) & THP4864 (Cold) Widespread", partNumber: "THP4865 / THP4864",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Luxury Condo Lavatories)",
    retention: "Threaded Brass Body",
    visualClues: "1/4-turn brass ceramic valves for TOTO widespread bathroom faucets.",
    symptoms: ["Widespread drip", "Loose handle"],
    tools: "Deep socket, Allen key",
    proTips: "Always quote replacing hot (THP4865) and cold (THP4864) together.",
    gtaPrice: "$285 – $395 (pair)"
  },
  {
    id: "toto-thp4446", brand: "TOTO", name: "THP4446 ABS Single-Handle Ceramic", partNumber: "THP4446",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (TOTO Commercial/Res Lavs)",
    retention: "Threaded Retaining Nut",
    visualClues: "35mm ceramic disc cartridge for TOTO contemporary single-hole faucets.",
    symptoms: ["Drip when closed", "Weeping around collar"],
    tools: "Allen key, wrench",
    proTips: "Check base O-rings for compression damage.",
    gtaPrice: "$265 – $375"
  },

  // ================= SLOAN (COMMERCIAL FLUSHOMETERS) (4) =================
  {
    id: "sloan-a38a", brand: "Sloan", name: "A-38-A / A-41-A Royal 1.6 GPF Diaphragm Kit", partNumber: "A-38-A / A-41-A",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "70mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (#1 Commercial Flushometer in Toronto)",
    retention: "Top Chrome Cover + Inside Plastic Cover",
    visualClues: "Black rubber diaphragm with BLACK relief valve (1.6 GPF toilet) or WHITE (3.5 GPF). Drop-in rebuild kit.",
    symptoms: ["Toilet runs continuously", "Short/weak flush", "Water hammer on shutoff"],
    tools: "Smooth-jaw wrench (never pipe wrench on chrome!), flathead screwdriver",
    proTips: "A tiny speck of scale in the bypass orifice causes continuous running. Inspect V-551-A vacuum breaker at the same time.",
    gtaPrice: "$245 – $350"
  },
  {
    id: "sloan-a42a", brand: "Sloan", name: "A-42-A Royal 1.0 GPF Urinal Diaphragm Kit", partNumber: "A-42-A",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "70mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Commercial Offices, Plazas & Restaurants)",
    retention: "Top Chrome Cover + Inside Cover",
    visualClues: "Black rubber diaphragm with GREEN relief valve (1.0 GPF urinal).",
    symptoms: ["Urinal runs continuously", "Over-flushing / splashing", "Weak flush"],
    tools: "Smooth-jaw wrench, flathead screwdriver",
    proTips: "Never put a 1.6 GPF (black) kit into a 1.0 GPF urinal — it can overflow a slow urinal drain!",
    gtaPrice: "$245 – $350"
  },
  {
    id: "sloan-b50a", brand: "Sloan", name: "B-50-A Flushometer Handle Repair Kit", partNumber: "B-50-A",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "24mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Every Sloan Royal/Regal)",
    retention: "Chrome Handle Coupling Nut",
    visualClues: "Spring, plunger, bushing, and hycar rubber seal inside the chrome flush handle.",
    symptoms: ["Water squirting from handle during flush", "Handle sticks down"],
    tools: "Smooth-jaw wrench",
    proTips: "Keep 5–10 B-50-A kits on every service truck — 5-minute high-margin commercial fix.",
    gtaPrice: "$175 – $250"
  },
  {
    id: "sloan-v551a", brand: "Sloan", name: "V-551-A Vacuum Breaker + A-156-A Diaphragm", partNumber: "V-551-A / A-156-A",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "38mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (All Commercial Flushometers)",
    retention: "Chrome Vacuum Breaker Coupling Nut",
    visualClues: "Black rubber duckbill vacuum breaker sleeve inside the vertical tailpiece below the flushometer.",
    symptoms: ["Water spraying from bottom of flushometer during flush", "Sewer odour"],
    tools: "Smooth-jaw wrench",
    proTips: "Always bundle V-551-A with a diaphragm kit for a complete commercial flushometer rebuild.",
    gtaPrice: "$185 – $265"
  },

  // ================= ZURN (COMMERCIAL FLUSHOMETERS) (3) =================
  {
    id: "zurn-p6000-16", brand: "Zurn", name: "P6000-ECR-WS1 1.6 GPF GO BLUE Diaphragm", partNumber: "P6000-ECR-WS1",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "70mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Commercial Plazas, Offices & Schools)",
    retention: "Top Chrome Cover + Inside Cover",
    visualClues: "Distinctive BLUE chloramine-resistant thermoplastic diaphragm (Zurn GO BLUE).",
    symptoms: ["Continuous running", "Weak flush", "Chloramine rubber breakdown"],
    tools: "Smooth-jaw wrench, flathead screwdriver",
    proTips: "Zurn GO BLUE resists Toronto municipal chloramines far longer than black rubber — and cross-fits Sloan Royal bodies!",
    gtaPrice: "$245 – $350"
  },
  {
    id: "zurn-p6000-10", brand: "Zurn", name: "P6000-ECA-WS1 1.0 GPF Urinal GO BLUE", partNumber: "P6000-ECA-WS1",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "70mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Commercial Washrooms)",
    retention: "Top Chrome Cover + Inside Cover",
    visualClues: "Blue chloramine-resistant 1.0 GPF urinal rebuild kit.",
    symptoms: ["Urinal running continuously", "Weak flush"],
    tools: "Smooth-jaw wrench, flathead screwdriver",
    proTips: "Verify 1.0 GPF vs 0.5 GPF (P6000-EUA-EWS) on newer low-flow commercial urinals.",
    gtaPrice: "$245 – $350"
  },
  {
    id: "zurn-handle", brand: "Zurn", name: "P6000-M-ADA Handle Repair Kit", partNumber: "P6000-M-ADA",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Diaphragm / Internal", diameter: "24mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Zurn Flushometers)",
    retention: "Chrome Handle Nut",
    visualClues: "Blue thermoplastic seal + spring handle repair kit for Zurn AquaVantage/AquaFlush.",
    symptoms: ["Leaking at flush handle", "Sticking handle"],
    tools: "Smooth-jaw wrench",
    proTips: "Fast, reliable commercial add-on while rebuilding the diaphragm.",
    gtaPrice: "$175 – $250"
  },

  // ================= MASTER & POU MIXING VALVES (4) =================
  {
    id: "powers-leonard-master", brand: "Powers / Leonard", name: "High-Rise Master Thermostatic Mixing Valve Kit", partNumber: "Powers e480 / Leonard TM-800",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "50mm+",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Very High (Every Toronto High-Rise Boiler Room)",
    retention: "Bolted Cover / Union Body",
    visualClues: "Large 1-1/2\" to 3\" bronze master mixing valve in condo mechanical room feeding all DHW risers.",
    symptoms: ["ENTIRE building lukewarm water", "Wild temp swings across all risers", "Cold recirc loop"],
    tools: "Socket set, calibrated thermometer, OEM wax-motor & check-stop kit",
    proTips: "Before cutting condo walls for multi-line lukewarm water, ALWAYS check boiler room master mixing valve outlet temp & check stops first!",
    gtaPrice: "$850 – $2,200+"
  },
  {
    id: "watts-honeywell-pou", brand: "Watts / Honeywell", name: "Point-of-Use Anti-Scald Tempering Valve", partNumber: "Watts MMV-M1 / Honeywell AM101R",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "20mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (Daycares, Seniors, Commercial Sinks & HWTs)",
    retention: "Threaded Unions / Compression",
    visualClues: "Compact 1/2\" or 3/4\" bronze 3-port valve (H, C, Mix) capping outlet temp at ≤43°C (daycare/healthcare) or ≤49°C (OBC residential).",
    symptoms: ["Hot/cold crossover in nearby fixtures", "Outlet too cold", "Calcified shutoff"],
    tools: "Adjustable wrenches, digital thermometer",
    proTips: "Mandatory in Ontario daycares & seniors facilities (43°C / 110°F max). Internal check valves foul after 3–5 years.",
    gtaPrice: "$325 – $495"
  },
  {
    id: "symmons-7200", brand: "Symmons", name: "7-200 TempControl Commercial Mixing Valve", partNumber: "7-200 / TT-100",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "38mm+",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Toronto Condos, Schools & Gyms)",
    retention: "Bolted Bronze Cover",
    visualClues: "Commercial bronze master tempering valve feeding group showers or condo zones.",
    symptoms: ["Zone-wide lukewarm water", "Failed check stops", "Stuck thermal element"],
    tools: "Socket set, thermometer, OEM Symmons rebuild kit",
    proTips: "Always inspect both inlet check stops and strainer screens during annual PM.",
    gtaPrice: "$750 – $1,650"
  },
  {
    id: "armstrong-rada", brand: "Armstrong / Rada", name: "Rada 320 / 320X Commercial Master Mixing", partNumber: "Rada 320 / 320X",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "38mm+",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Toronto Institutional & Condo Boiler Rooms)",
    retention: "Bolted Flange Cover",
    visualClues: "Heavy commercial master mixing valve with removable cartridge assembly and inlet check strainers.",
    symptoms: ["Building-wide temp drop", "Fluctuating hot water under peak load"],
    tools: "Socket set, thermometer, OEM cartridge kit",
    proTips: "Verify inlet differential pressure and recirculation return tie-in per Armstrong piping diagram.",
    gtaPrice: "$850 – $1,950"
  },

  // ================= DEC 11 EXPANSION: ZURN TEMP-GARD, VALLEY, MIXET, CENTRAL BRASS, BLANCO, BRIZO, FRANKE (7) =================
  {
    id: "zurn-rk7300", brand: "Zurn", name: "Temp-Gard III RK7300-CART-3P Pressure-Balance", partNumber: "RK7300-CART-3P",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "40mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (Commercial Gyms, Hotels, Schools & Condos)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "Heavy commercial Zurn Temp-Gard III pressure-balancing shower cartridge with ceramic disc & anti-scald limit stop.",
    symptoms: ["Commercial shower crossover", "Temperature drift", "Spout/head drip"],
    tools: "Allen key, adjustable wrench",
    proTips: "Inspect integral service stops & check seats inside the Temp-Gard III brass body when replacing.",
    gtaPrice: "$345 – $475"
  },
  {
    id: "valley-v6680", brand: "Valley", name: "V6680 / V6680BG (VA-1) Single-Lever Cartridge", partNumber: "V6680 / VA-1",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "32mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (1980s–90s Older GTA Homes & Apartments)",
    retention: "Chrome Retainer Nut",
    visualClues: "Classic white/gray Valley single-lever washerless cartridge (aftermarket VA-1) seating over two rubber seats & springs.",
    symptoms: ["Faucet drip", "Leak around handle dome"],
    tools: "Allen key, needle-nose pliers",
    proTips: "Always replace the rubber seats & springs underneath when installing V6680.",
    gtaPrice: "$215 – $295"
  },
  {
    id: "mixet-ms5at", brand: "Mixet", name: "MS5AT-C (MX-1) 4-1/2\" Dual-Control Tub/Shower", partNumber: "MS5AT-C / MX-1 (SLD1350)",
    category: "Tub / Shower", valveType: "Pressure-Balance", stemType: "Spline / Broach", diameter: "26mm",
    crossoverRisk: "HIGH", gtaPrevalence: "Medium-High (1970s–90s Apartments & Condos)",
    retention: "Chrome Retainer Nut",
    visualClues: "4-1/2\" long brass/PTFE stem assembly with concentric outer temp lever + inner volume knob (Danco MX-1).",
    symptoms: ["Apartment hot/cold crossover", "Tub spout dripping", "Temp won't regulate"],
    tools: "Deep socket / wrench, Phillips screwdriver",
    proTips: "Verify post-1968 (MS5AT-C, 4-1/2\" with retainer nut) vs pre-1968 non-PB stem before ordering.",
    gtaPrice: "$295 – $425"
  },
  {
    id: "central-brass-g113", brand: "Central Brass", name: "G-113 Commercial Two-Handle Stem", partNumber: "G-113",
    category: "Kitchen / Lav Faucet", valveType: "Compression / Spindle", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Commercial Utility & Mop Sinks)",
    retention: "Threaded Brass Bonnet",
    visualClues: "Heavy-duty brass commercial compression stem for Central Brass two-handle utility, bar, and mop-sink faucets.",
    symptoms: ["Utility/mop sink drip", "Hard to shut off"],
    tools: "Adjustable wrench, seat wrench",
    proTips: "Replace the brass seat inside the valve body while the stem is out.",
    gtaPrice: "$215 – $295"
  },
  {
    id: "blanco-119363", brand: "Blanco", name: "119363 / 122604 / 121894 Kitchen Ceramic Disc", partNumber: "119363 / 122604",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (Toronto Condos & Custom Kitchens)",
    retention: "Threaded Brass Nut",
    visualClues: "German-engineered 35mm ceramic disc cartridge used across Blanco Culina, Empressa, and Panera-S pull-down kitchen faucets.",
    symptoms: ["Kitchen spout drip", "Weeping under handle collar", "Stiff lever"],
    tools: "2.5mm/3mm Allen key, deep socket",
    proTips: "Blanco frequently supersedes 119363 to 122604/121894 — check underside locating pins and overall height.",
    gtaPrice: "$265 – $375"
  },
  {
    id: "brizo-rp71718", brand: "Brizo", name: "RP71718 3-Setting Non-Shared Diverter", partNumber: "RP71718",
    category: "Roman Tub / Diverter", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "32mm",
    crossoverRisk: "LOW", gtaPrevalence: "High (Luxury Toronto Custom Showers — Delta Luxury Line)",
    retention: "Brass Bonnet Nut",
    visualClues: "3-setting non-shared diverter cartridge for Brizo/Delta R11000 integrated diverter rough-ins.",
    symptoms: ["Water leaking from inactive showerhead", "Stuck diverter handle"],
    tools: "Deep socket, Allen key",
    proTips: "Non-shared (RP71718) runs 1 outlet at a time; confirm if client wants shared positions (RP51918/RP51919).",
    gtaPrice: "$315 – $435"
  },
  {
    id: "franke-1330197942", brand: "Franke", name: "133.0197.942 / F5319 Kitchen Ceramic Disc", partNumber: "133.0197.942 / F5319",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (Upscale Toronto Kitchens)",
    retention: "Threaded Brass Retaining Ring",
    visualClues: "European 35mm single-lever ceramic disc cartridge for Franke pull-down and bar kitchen faucets.",
    symptoms: ["Kitchen spout drip", "Stiff joystick lever"],
    tools: "2.5mm Allen key, adjustable wrench",
    proTips: "Verify Franke model tag on the cold supply hose — Franke uses multiple 35mm and 40mm European cartridges.",
    gtaPrice: "$275 – $385"
  },

  // ================= DEC 12 EXPANSION: DELTA 17T, ROHL PERRIN & ROWE, DORNBRACHT, BRADLEY, LAWLER, HANSA, SLOAN STOP (9) =================
  {
    id: "delta-rp47201", brand: "Delta", name: "RP47201 TempAssure 17T Dual-Function Thermostatic", partNumber: "RP47201",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "48mm",
    crossoverRisk: "HIGH", gtaPrevalence: "High (2006+ MultiChoice Custom Showers in GTA)",
    retention: "Threaded Brass Bonnet Nut",
    visualClues: "MultiChoice 17T dual-dial thermostatic cartridge (separate volume outer lever + inner temp knob) with explicit H/C housing markings.",
    symptoms: ["Lukewarm shower / temp drift", "Scale-seized thermostat", "Spout/head drip"],
    tools: "Strap wrench or smooth-jaw pliers, Allen key, silicone grease",
    proTips: "Do NOT confuse with 17-Series pressure-balance RP46463. Align H and C markings strictly to valve body inlets; soak bonnet in vinegar before forcing.",
    gtaPrice: "$395 – $545"
  },
  {
    id: "rohl-913195", brand: "Rohl / Perrin & Rowe", name: "9.13195 (Cold) / 9.13196 (Hot) 1/2\" Ceramic Disc Pair", partNumber: "9.13195 / 9.13196",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium-High (Luxury Yorkville/Rosedale Kitchens & Bridge Faucets)",
    retention: "Threaded Brass Collar / Nut",
    visualClues: "Brass 1/4-turn ceramic disc stems for Perrin & Rowe bridge and deck-mount faucets (e.g., U.4761). 9.13195 = Cold (CW open); 9.13196 = Hot (CCW open).",
    symptoms: ["Bridge faucet spout drip", "Weeping under cross/lever handle"],
    tools: "17mm deep socket / box wrench, small screwdriver",
    proTips: "Cross handles typically use two 9.13196 stems, while lever handles require left/right handed 9.13195 (Cold) + 9.13196 (Hot). Always quote as a pair.",
    gtaPrice: "$325 – $445 (pair)"
  },
  {
    id: "dornbracht-9015020650090", brand: "Dornbracht", name: "9015020650090 3/4\" xTOOL Thermostatic Cartridge", partNumber: "9015020650090 (replaces 09150206590)",
    category: "Tub / Shower", valveType: "Thermostatic", stemType: "Spline / Broach", diameter: "44mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "Medium (Luxury Toronto Custom Homes & Penthouse Condos)",
    retention: "Threaded Brass Retaining Sleeve",
    visualClues: "German precision brass 3/4\" xTOOL thermostatic regulating unit used in Tara, Symetrics, and Lulu concealed shower valves.",
    symptoms: ["Shower stuck lukewarm or too hot", "Temperature swings", "Stiff temp dial"],
    tools: "Deep thin-wall socket, Allen key, thermometer",
    proTips: "Pull old cartridge and match Dornbracht technical drawing (td.dornbracht.com) before ordering — luxury OEM lead times and pricing are steep.",
    gtaPrice: "$695 – $995+"
  },
  {
    id: "dornbracht-9090031510090", brand: "Dornbracht", name: "9090031510090 1/2\" Ceramic Disc Headpart", partNumber: "9090031510090",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Spline / Broach", diameter: "20mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (Luxury Toronto Tara & META Faucets)",
    retention: "Threaded Brass Bonnet",
    visualClues: "1/2\" German brass ceramic disc valve headpart used in Tara, Tara.Logic, and META two-handle basin mixers and wall valves.",
    symptoms: ["Designer basin spout drip", "Stiff 1/4-turn handle"],
    tools: "17mm socket, Allen key",
    proTips: "Verify spline count, overall length, and CW/CCW close direction against the extracted headpart.",
    gtaPrice: "$325 – $450"
  },
  {
    id: "bradley-s65-254", brand: "Bradley", name: "S65-254 Navigator S59-2005 Thermostatic Valve Kit", partNumber: "S65-254",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "45mm",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (Toronto Schools, Gyms, Factories & Industrial Washrooms)",
    retention: "Threaded Brass Cap / Bonnet",
    visualClues: "Complete OEM replacement/retrofit cartridge kit for Bradley Navigator Model S59-2005 commercial/individual thermostatic mixing valves.",
    symptoms: ["Commercial gang-shower lukewarm water", "Scald-limit failure", "Calcified thermal piston"],
    tools: "Adjustable wrench, Allen key, calibrated thermometer",
    proTips: "Flush supply strainers and inspect integral check stops whenever rebuilding Bradley Navigator valves.",
    gtaPrice: "$650 – $950"
  },
  {
    id: "lawler-79978", brand: "Lawler", name: "79978-02 / 79978-08 Model 805 Master Controller Kit", partNumber: "79978-02 / 79978-08 (+ 79911-02 Checks)",
    category: "Mixing / Tempering Valve", valveType: "Master / POU Mixing", stemType: "Diaphragm / Internal", diameter: "50mm+",
    crossoverRisk: "CRITICAL", gtaPrevalence: "High (GTA Industrial Plants, Hospitals & Institutional Boiler Rooms)",
    retention: "Bolted Bronze Bonnet",
    visualClues: "Heavy industrial Lawler Model 805 internal controller rebuild kit (thermostat, piston, springs, O-rings); 79978-02 = 90–120°F, 79978-08 = 110–140°F.",
    symptoms: ["Plant/building-wide temp instability", "Emergency eyewash/shower tepid water fault", "Failed check stops"],
    tools: "Socket set, strap wrench, calibrated digital thermometer",
    proTips: "Read stamped temperature range on the Lawler brass nameplate before ordering; pair with stop-and-check kit 79911-02.",
    gtaPrice: "$850 – $1,450"
  },
  {
    id: "hansa-59913075", brand: "Hansa", name: "59913075 35mm Classic Control Ceramic Cartridge", partNumber: "59913075",
    category: "Kitchen / Lav Faucet", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "35mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (European-Spec Toronto Condos & Custom Baths)",
    retention: "Threaded Brass Retaining Ring",
    visualClues: "Hansa 3.5 Classic 35mm blue/white ceramic cartridge with integrated hot-water temperature limiter (Polo, Neuro, Vantis, Stela).",
    symptoms: ["Faucet spout drip", "Leak around lever collar", "Stiff single-lever action"],
    tools: "2.5mm Allen key, deep socket",
    proTips: "Measure cartridge OD carefully — Hansa uses 35mm (59913075) vs 46mm (59904601) bodies.",
    gtaPrice: "$275 – $385"
  },
  {
    id: "hansa-59904601", brand: "Hansa", name: "59904601 46mm Hansaeco Control Ceramic Cartridge", partNumber: "59904601",
    category: "Tub / Shower", valveType: "Ceramic Disc", stemType: "Square / Lever", diameter: "46mm",
    crossoverRisk: "LOW", gtaPrevalence: "Medium (European-Spec GTA Showers & Kitchen Mixers)",
    retention: "Threaded Brass Retaining Ring",
    visualClues: "Larger 46mm Hansaeco ceramic disc cartridge with water-saving flow brake and adjustable hot-limit ring.",
    symptoms: ["Mixer dripping", "Reduced flow from stuck eco-brake", "Gritty handle"],
    tools: "3mm Allen key, deep socket",
    proTips: "Do not force the eco-click stop; inspect brass body O-ring seats before dropping in the new 46mm cartridge.",
    gtaPrice: "$295 – $415"
  },
  {
    id: "sloan-h541asd", brand: "Sloan", name: "H-541-ASD (3308853) Bak-Chek Control Stop Repair Kit", partNumber: "H-541-ASD / 3308853",
    category: "Commercial Flushometer", valveType: "Diaphragm Flushometer", stemType: "Compression / Spindle", diameter: "25mm",
    crossoverRisk: "LOW", gtaPrevalence: "Very High (All Commercial Sloan Royal & Regal Flushometers)",
    retention: "Threaded Brass Stop Bonnet",
    visualClues: "Complete internal rebuild kit (stem, packing, spring, Bak-Chek seat) for 1\" and 3/4\" H-700-A & H-600-A screwdriver control stops.",
    symptoms: ["Control stop won't shut off water for diaphragm service", "Water weeping from stop bonnet"],
    tools: "Flathead screwdriver, smooth-jaw adjustable wrench",
    proTips: "Essential truck stock — avoids shutting down an entire commercial washroom bank when a flushometer control stop fails to isolate.",
    gtaPrice: "$185 – $265"
  }
];
