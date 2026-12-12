import imgMarineDock from '../assets/gallery/img-marine-dock.jpg';
import imgDamagedBumper from '../assets/gallery/img-damaged-bumper.jpg';
import imgAluminumFabrication from '../assets/gallery/img-aluminum-fabrication.jpg';
import imgHandrail from '../assets/gallery/img-handrail.jpg';
import imgTruckBumperCracked from '../assets/gallery/img-truck-bumper-repaired.jpg';
import imgPlateWeld1 from '../assets/gallery/img-plate-weld-1.jpg';
import imgPlateWeld2 from '../assets/gallery/img-plate-weld-2.jpg';
import imgPropaneRacks from '../assets/gallery/img-propane-racks.jpg';
import imgSkidSteer from '../assets/gallery/img-skid-steer.jpg';

// New field & shop photos
import skegBrokenOverview from '../assets/gallery/skeg-broken-overview.jpg';
import skegBeforePrepped from '../assets/gallery/skeg-before-prepped.jpg';
import skegFragmentsBeveled from '../assets/gallery/skeg-fragments-beveled.jpg';
import skegTackedClamped from '../assets/gallery/skeg-tacked-clamped.jpg';
import skegAfterRepaired from '../assets/gallery/skeg-after-repaired.jpg';

import truckFrameBeforeSplit from '../assets/gallery/truck-frame-before-split.jpg';
import truckFrameFitupTacked from '../assets/gallery/truck-frame-fitup-tacked.jpg';
import truckFrameVerticalWeld from '../assets/gallery/truck-frame-vertical-weld.jpg';
import truckFrameInnerSeam from '../assets/gallery/truck-frame-inner-seam.jpg';
import truckFrameFishplateCut from '../assets/gallery/truck-frame-fishplate-cut.jpg';
import truckFrameChannelPlate from '../assets/gallery/truck-frame-channel-plate.jpg';
import truckFrameBoxedCloseup from '../assets/gallery/truck-frame-boxed-closeup.jpg';
import truckFrameTopPlates from '../assets/gallery/truck-frame-top-plates.jpg';
import truckFrameAfterComplete from '../assets/gallery/truck-frame-after-complete.jpg';
import truckFrameAfterSideview from '../assets/gallery/truck-frame-after-sideview.jpg';

import trailerFrameBeforePrepped from '../assets/gallery/trailer-frame-before-prepped.jpg';
import trailerGussetsCut from '../assets/gallery/trailer-gussets-cut.jpg';
import trailerGussetAfterWelded from '../assets/gallery/trailer-gusset-after-welded.jpg';

import precisionMiterWeld from '../assets/gallery/precision-miter-weld.jpg';
import stainlessFlangeWeldment from '../assets/gallery/stainless-flange-weldment.jpg';

export type ProjectCategory = 'trailers' | 'trucks' | 'equipment' | 'fabrication' | 'before-after';

export interface ProcessPhoto {
  src: string;
  label: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  categories: ProjectCategory[];
  material: string;
  descriptor: string;
  location: string;
  image: string;
  beforeImage?: string;
  processPhotos?: ProcessPhoto[];
  objectPosition?: string;
  jobType: 'repair' | 'trailer' | 'truck' | 'equipment' | 'gate' | 'brackets' | 'fabrication' | 'other';
  problem: string;
  solution: string;
  result: string;
}

export const gallery: GalleryProject[] = [
  {
    id: '6210',
    title: 'COMMERCIAL TRUCK CHASSIS REBUILD & BOXING',
    categories: ['trucks', 'before-after'],
    material: 'STEEL',
    descriptor: 'Frame Rail Splice & Fishplate Boxing',
    location: 'Toledo, OH',
    image: truckFrameAfterComplete,
    beforeImage: truckFrameBeforeSplit,
    objectPosition: 'object-center',
    jobType: 'truck',
    processPhotos: [
      { src: truckFrameBeforeSplit, label: '1. Severed Rail' },
      { src: truckFrameFitupTacked, label: '2. Aligned & Tacked' },
      { src: truckFrameVerticalWeld, label: '3. Vertical Splice' },
      { src: truckFrameInnerSeam, label: '4. Inner Structural Weld' },
      { src: truckFrameFishplateCut, label: '5. Custom Fishplate' },
      { src: truckFrameChannelPlate, label: '6. Channel Reinforcement' },
      { src: truckFrameBoxedCloseup, label: '7. Boxed Hanger Plate' },
      { src: truckFrameTopPlates, label: '8. Top & Side Boxing' },
      { src: truckFrameAfterSideview, label: '9. Full Side Rail' },
      { src: truckFrameAfterComplete, label: '10. Finished Chassis' }
    ],
    problem: 'A heavy commercial work truck suffered a complete split across the main chassis rail right next to the rear leaf-spring suspension.',
    solution: 'Pulled the severed rails back into true alignment, ran full-penetration multi-pass splice welds inside and out, and custom-cut heavy steel fishplates to fully box both sides of the frame.',
    result: 'A rock-solid, fully reinforced rear chassis stronger than factory — saving the owner from scrapping a work truck.'
  },
  {
    id: '6211',
    title: 'MARINE OUTDRIVE ALUMINUM SKEG REPAIR',
    categories: ['fabrication', 'before-after'],
    material: 'ALUMINUM',
    descriptor: 'Lower Unit Cast Aluminum Rebuild',
    location: 'Toledo, OH',
    image: skegAfterRepaired,
    beforeImage: skegBeforePrepped,
    objectPosition: 'object-center',
    jobType: 'repair',
    processPhotos: [
      { src: skegBrokenOverview, label: '1. Broken Off Transom' },
      { src: skegBeforePrepped, label: '2. Ground & Beveled' },
      { src: skegFragmentsBeveled, label: '3. Prepped Pieces' },
      { src: skegTackedClamped, label: '4. Clamped & Tacked' },
      { src: skegAfterRepaired, label: '5. Welded & Contoured' }
    ],
    problem: 'An underwater impact snapped the cast-aluminum skeg clean off an OMC Cobra sterndrive lower unit right in the boat shed.',
    solution: 'Cleaned and beveled the broken aluminum sections to bright metal, clamped and tacked the geometry true on site, welded full-penetration passes, and contoured the fin flush.',
    result: 'Original skeg profile and steering stability restored on site — avoiding a costly full lower-unit replacement.'
  },
  {
    id: '6212',
    title: 'RV & TRAILER FRAME GUSSET REINFORCEMENT',
    categories: ['trailers', 'before-after'],
    material: 'STEEL',
    descriptor: 'Leaf-Spring Hanger Corner Gussets',
    location: 'Northwest Ohio',
    image: trailerGussetAfterWelded,
    beforeImage: trailerFrameBeforePrepped,
    objectPosition: 'object-center',
    jobType: 'trailer',
    processPhotos: [
      { src: trailerFrameBeforePrepped, label: '1. Prepped Frame Corner' },
      { src: trailerGussetsCut, label: '2. Hand-Beveled Gussets' },
      { src: trailerGussetAfterWelded, label: '3. Welded Reinforcement' }
    ],
    problem: 'High stress right above the tandem leaf-spring hanger on a travel trailer frame was flexing the main cross-member junction.',
    solution: 'Ground the underbody rails down to clean steel, fabricated four beveled triangular steel gusset plates, and welded full continuous beads tying the frame rail into the cross-member.',
    result: 'Eliminated frame flex at the suspension mounts so the trailer tracks true and safely under full road weight.'
  },
  {
    id: '6202',
    title: 'SEMI BUMPER IMPACT REPAIR',
    categories: ['trucks', 'before-after'],
    material: 'STEEL',
    descriptor: 'Before & After Structural Repair',
    location: 'Toledo, OH',
    image: imgDamagedBumper,
    beforeImage: imgTruckBumperCracked,
    objectPosition: 'object-center',
    jobType: 'truck',
    processPhotos: [
      { src: imgTruckBumperCracked, label: '1. Impact Crack' },
      { src: imgDamagedBumper, label: '2. Completed Repair' }
    ],
    problem: 'Heavy impact cracked the steel front bumper completely through at the tow-hook corner, leaving the truck sidelined and out of DOT compliance.',
    solution: 'Clamped and realigned the bent plate on site, ground out the crack to clean steel, and ran multi-pass structural welds front and back.',
    result: 'Full structural strength restored right in the yard — back on the road the same day without buying a replacement bumper.'
  },
  {
    id: '6213',
    title: 'STAINLESS PIPE-TO-FLANGE WELDMENT',
    categories: ['fabrication'],
    material: 'STAINLESS',
    descriptor: '360° Structural Mounting Base',
    location: 'Toledo, OH',
    image: stainlessFlangeWeldment,
    objectPosition: 'object-center',
    jobType: 'fabrication',
    problem: 'A custom industrial assembly required heavy-wall stainless tubing welded squarely to a precision-drilled mounting baseplate per blueprint specs.',
    solution: 'Checked squareness on the layout table and ran a clean, uniform 360-degree circumferential fillet weld with smooth tie-ins all the way around.',
    result: 'Blueprint-accurate weldment with clean bead geometry ready for immediate bolt-up installation.'
  },
  {
    id: '6214',
    title: 'PRECISION STEEL MITER CORNER WELD',
    categories: ['fabrication'],
    material: 'STEEL',
    descriptor: 'Clean Flat-Bar Structural Joint',
    location: 'Toledo, OH',
    image: precisionMiterWeld,
    objectPosition: 'object-center',
    jobType: 'fabrication',
    problem: 'A fabricated steel frame required tight 45-degree mitered flat-bar corners with consistent, clean bead appearance and zero undercut.',
    solution: 'Fit the miter seams tightly with zero gap and laid a straight, uniform structural weld bead across the full joint.',
    result: 'Flat, distortion-free corner joint ready for finishing or powder coat with minimal grinding.'
  },
  {
    id: '6208',
    title: 'FOOD TRUCK PROPANE RACKS',
    categories: ['trucks', 'fabrication'],
    material: 'STEEL',
    descriptor: 'Custom Cages & Rear Deck',
    location: 'Toledo, OH',
    image: imgPropaneRacks,
    objectPosition: 'object-center',
    jobType: 'truck',
    problem: 'A mobile kitchen needed code-compliant dual propane tank enclosures mounted securely to the rear diamond-plate bumper deck.',
    solution: 'Measured, cut, and welded custom square-tube steel cages with lockable hinged doors anchored directly to the rear frame.',
    result: 'Rugged, rattle-free dual tank storage built to handle daily highway miles and pass inspection.'
  },
  {
    id: '6204',
    title: 'INDUSTRIAL SAFETY HANDRAIL',
    categories: ['fabrication'],
    material: 'STEEL',
    descriptor: 'OSHA Guardrail Fabrication',
    location: 'Perrysburg, OH',
    image: imgHandrail,
    objectPosition: 'object-top',
    jobType: 'gate',
    problem: 'An industrial loading step needed a custom angled safety railing with pre-drilled baseplates ready for concrete anchoring.',
    solution: 'Fabricated heavy-wall tubular steel with mitered corners, full wrap-around welds, and ground-smooth transitions.',
    result: 'Clean, rigid shop-built handrail ready to bolt down for immediate OSHA compliance.'
  },
  {
    id: '6203',
    title: 'CUSTOM ALUMINUM BODY FABRICATION',
    categories: ['fabrication', 'trucks'],
    material: 'ALUMINUM',
    descriptor: 'Aluminum Utility Deck & Box',
    location: 'Maumee, OH',
    image: imgAluminumFabrication,
    objectPosition: 'object-center',
    jobType: 'fabrication',
    problem: 'Heavy wear on an aluminum utility bed required new fitted aluminum decking and side-wall seam reinforcement.',
    solution: 'Prepped the oxidized surfaces, fitted custom aluminum sheet panels, and laid clean, consistent aluminum welds across every seam.',
    result: 'Lightweight, corrosion-resistant deck restoration built to stand up to year-round Northwest Ohio weather.'
  },
  {
    id: '6206',
    title: 'HEAVY STRUCTURAL PLATE WELD',
    categories: ['fabrication'],
    material: 'STEEL',
    descriptor: 'Multi-Pass Field Joint',
    location: 'Oregon, OH',
    image: imgPlateWeld1,
    objectPosition: 'object-center',
    jobType: 'fabrication',
    problem: 'Thick structural steel plates required a load-bearing vertical field weld capable of handling continuous vibration and shear stress.',
    solution: 'Beveled and cleaned the joint to bare metal, then stacked uniform multi-pass welds for complete root fusion and tie-in.',
    result: 'Clean, heavy-duty structural weld joint inspected and ready for full load immediately.'
  },
  {
    id: '6209',
    title: 'SKID STEER BUCKET & SITE SUPPORT',
    categories: ['equipment'],
    material: 'STEEL',
    descriptor: 'On-Site Heavy Equipment',
    location: 'Sylvania, OH',
    image: imgSkidSteer,
    objectPosition: 'object-center',
    jobType: 'equipment',
    problem: 'Equipment needed on-site structural welding without the cost and downtime of loading onto a lowboy trailer.',
    solution: 'Brought the fully self-contained mobile welding rig directly to the job site to prep and weld on the spot.',
    result: 'Zero hauling cost and minimal downtime — equipment stayed right where the crew needed it.'
  },
  {
    id: '6201',
    title: 'MARINE PWC PORT & DOCK BRACKETS',
    categories: ['fabrication'],
    material: 'STEEL',
    descriptor: 'Custom Dock & Mooring Mounts',
    location: 'Northwest Ohio',
    image: imgMarineDock,
    objectPosition: 'object-center',
    jobType: 'brackets',
    problem: 'A waterfront dock needed heavy steel stand-off brackets and pipe collars to anchor a floating PWC port securely against wakes.',
    solution: 'Fabricated and welded heavy channel arms with pipe sleeves to lock the floating port cleanly to the existing dock frame.',
    result: 'Solid, wave-ready mooring hardware built for seasons of lakefront use.'
  },
  {
    id: '6207',
    title: 'ON-SITE PLATE FIT-UP & TACK',
    categories: ['fabrication'],
    material: 'STEEL',
    descriptor: 'Field Fitment & Welding',
    location: 'Toledo, OH',
    image: imgPlateWeld2,
    objectPosition: 'object-center',
    jobType: 'repair',
    problem: 'An uneven structural seam needed precise gap prep, wire-brushing, and tight fit-up prior to full-penetration fill passes.',
    solution: 'Ground back old material, aligned the plates cleanly in the field, and established root tacks before running final cap passes.',
    result: 'Tight, distortion-free joint geometry built to hold up under heavy structural loading.'
  }
];
