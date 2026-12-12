import serviceMobileWelding from '../assets/gallery/service-mobile-welding.jpg';
import trailerGussetAfterWelded from '../assets/gallery/trailer-gusset-after-welded.jpg';
import truckFrameAfterComplete from '../assets/gallery/truck-frame-after-complete.jpg';
import imgSkidSteer from '../assets/gallery/img-skid-steer.jpg';
import skegAfterRepaired from '../assets/gallery/skeg-after-repaired.jpg';
import stainlessFlangeWeldment from '../assets/gallery/stainless-flange-weldment.jpg';
import precisionMiterWeld from '../assets/gallery/precision-miter-weld.jpg';
import imgHandrail from '../assets/gallery/img-handrail.jpg';
import imgDamagedBumper from '../assets/gallery/img-damaged-bumper.jpg';

export const services = [
  {
    id: 'mobile-welding',
    title: 'MOBILE WELDING REPAIR',
    description: 'Bringing industrial-grade welding directly to your location. Our fully equipped mobile rigs are prepared for emergency structural repairs or scheduled maintenance without the need for hauling equipment.',
    bullets: [
      'Emergency structural frame repair and reinforcement',
      'On-site heavy equipment bucket and arm crack repair',
      'Fixed structure and agricultural equipment maintenance'
    ],
    image: serviceMobileWelding
  },
  {
    id: 'trailer-repair',
    title: 'TRAILER REPAIR',
    description: 'Complete overhaul and structural restoration for utility, dump, RV, and commercial trailers. We focus on DOT compliance and long-term durability for heavy-haul conditions.',
    bullets: [
      'Axle replacement and leaf-spring hanger gusset reinforcement',
      'Jack, coupler, and safety chain installation',
      'Deck replacement and cross-member reinforcement'
    ],
    image: trailerGussetAfterWelded
  },
  {
    id: 'truck-vehicle',
    title: 'TRUCK AND VEHICLE BODY',
    description: 'Structural reinforcement and custom fabrication for work trucks, fleet vehicles, and specialized rigs. Every weld meets DOT and safety compliance standards.',
    bullets: [
      'Frame rail splicing, fishplating, and chassis boxing',
      'Custom toolbox, propane rack, and bumper mounts',
      'Rust repair and body panel replacement'
    ],
    image: truckFrameAfterComplete
  },
  {
    id: 'equipment-machinery',
    title: 'EQUIPMENT AND MACHINERY',
    description: 'Hardfacing, wear plate replacement, and structural repair for construction, agricultural, and industrial equipment. Fast turnaround to minimize downtime.',
    bullets: [
      'Excavator and skid steer bucket crack repair',
      'Wear plate and cutting edge replacement',
      'Hydraulic cylinder mount repair'
    ],
    image: imgSkidSteer
  },
  {
    id: 'aluminum-welding',
    title: 'ALUMINUM WELDING',
    description: 'Precision aluminum welding for marine, automotive, and fabrication applications. We handle thin sheet through cast aluminum lower units and structural plate.',
    bullets: [
      'Marine outdrive skegs, fuel tanks, and hull repair',
      'Aluminum trailer and utility body work',
      'Custom aluminum bracket fabrication'
    ],
    image: skegAfterRepaired
  },
  {
    id: 'stainless-steel',
    title: 'STAINLESS STEEL WELDING',
    description: 'Sanitary, food-grade, and architectural stainless welding with back-purged processes for code-compliant results. Suitable for commercial kitchens, railings, and pipeline work.',
    bullets: [
      'Pipe-to-flange weldments and tank repairs',
      'Architectural railings and guards',
      'Chemical-resistant enclosures'
    ],
    image: stainlessFlangeWeldment
  },
  {
    id: 'custom-fabrication',
    title: 'CUSTOM FABRICATION',
    description: 'Engineering custom solutions from raw steel, aluminum, and stainless. From blueprint to final finish, we execute one-off prototypes or production runs with absolute accuracy.',
    bullets: [
      'Custom brackets, mounts, and structural supports',
      'Specialized industrial tooling and workstations',
      'Marine-grade components and mounting solutions'
    ],
    image: precisionMiterWeld
  },
  {
    id: 'railings-gates',
    title: 'RAILINGS AND GATES',
    description: 'Ornamental and functional railings, gates, and guard rails for residential, commercial, and industrial sites. Built to code and built to last.',
    bullets: [
      'Custom driveway and security gates',
      'Handrails and guard rails to OSHA spec',
      'Decorative fence and ornamental work'
    ],
    image: imgHandrail
  },
  {
    id: 'cutting-drilling',
    title: 'CUTTING AND DRILLING',
    description: 'Precision plasma cutting, oxy-fuel cutting, and metal drilling services for raw material prep and on-site modifications.',
    bullets: [
      'Plasma and oxy-fuel plate cutting',
      'Precision hole drilling and reaming',
      'On-site modification and fitting'
    ],
    image: imgDamagedBumper
  }
];
