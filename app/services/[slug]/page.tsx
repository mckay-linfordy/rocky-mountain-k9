import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES, BOARDING_TIERS, LOCATIONS, GINGR_PORTAL, K9_CLUB_MEMBERSHIP } from "@/lib/data";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import BookingCTA from "@/app/components/BookingCTA";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} in Colorado | Rocky Mountain K9`,
    description: `${service.shortDescription} Available at all 5 Rocky Mountain K9 locations in Denver, Boulder, Fort Collins, Colorado Springs, and Aurora. K9 Club members save 20%.`,
  };
}

const SERVICE_CONTENT: Record<string, {
  intro: string[];
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
  highlights: string[];
}> = {
  boarding: {
    intro: [
      "When you need to be away from your dog, Rocky Mountain K9 provides the safest, most comfortable overnight care in Colorado. Our five boarding facilities are staffed around the clock by trained pet care professionals who treat every guest like family.",
      "We understand that leaving your dog is stressful. That's why we've designed our boarding program around transparency, communication, and genuine comfort for your pet. From real-time webcam access to evening check-in updates, you'll always know your dog is thriving.",
      "Rocky Mountain K9 boarding is available across Denver, Boulder, Fort Collins, Colorado Springs, and Aurora — so no matter which location you're closest to, your dog will receive the same exceptional level of care.",
    ],
    sections: [
      {
        heading: "Our 5 Boarding Tiers Explained",
        body: "We offer five distinct boarding tiers to match your dog's needs and your budget. Every tier includes climate-controlled private sleeping space, nutritious meals, fresh water, and daily play sessions. Higher tiers add more space, more handler attention, gourmet meal prep, and luxury amenities like spa treatments and dedicated concierge service. K9 Club members save 20% on every tier automatically.",
      },
      {
        heading: "What to Expect During Your Dog's Stay",
        body: "On arrival, your dog will be welcomed by a certified pet care attendant who reviews feeding schedules, medications, and any behavioral notes. Dogs are grouped by size and temperament for play sessions. Overnight, dogs sleep in their private suites with ambient lighting and optional music for comfort. Our staff does wellness checks throughout the night — we never close.",
      },
      {
        heading: "Feeding, Medications & Special Needs",
        body: "We accommodate all dietary needs and feeding schedules. Bring your dog's own food (highly recommended for sensitive stomachs) or we can provide premium kibble at no extra charge. Oral medications are administered at no additional fee. Injectable medications and complex care require advance consultation. Our team is trained in basic first aid and has veterinary protocols in place for emergencies.",
      },
      {
        heading: "Webcam Access & Daily Updates",
        body: "All Rocky Mountain K9 boarding guests have webcam access so you can check in on your dog any time from our mobile-friendly portal. Standard, Deluxe, and Premium Villa guests receive daily photo updates. Presidential Suite guests receive daily video walkthroughs from their dedicated handler. We believe peace of mind is part of the service.",
      },
      {
        heading: "Vaccination & Health Requirements",
        body: "For the safety of all guests, boarding requires current Rabies, DHPP (Distemper/Parvo), and Bordetella vaccinations. Dogs should be flea and tick treated. We reserve the right to require a negative fecal exam for extended stays. All requirements must be met at least 48 hours before check-in. Your vet can email records directly to your nearest location.",
      },
      {
        heading: "Holiday & Peak Season Boarding",
        body: "Rocky Mountain K9 remains open 365 days a year, including all major holidays. During peak periods (Thanksgiving week, Christmas, New Year's, Spring Break, and summer), space fills quickly. K9 Club members receive priority booking up to 90 days in advance. We strongly recommend booking holiday stays at least 30 days ahead for all clients.",
      },
    ],
    faqs: [
      { q: "What vaccinations does my dog need to board?", a: "Rabies, DHPP, and Bordetella are required for all boarding guests. Records must be on file at least 48 hours before check-in." },
      { q: "Can I bring my dog's own food and toys?", a: "Absolutely — we encourage it. Familiar items from home help dogs settle in faster. Label everything clearly with your dog's name." },
      { q: "Do you offer webcam access during boarding?", a: "Yes! All boarding guests have webcam access through our client portal. Presidential Suite guests also receive daily video updates from their dedicated handler." },
      { q: "What if my dog needs a bath during their stay?", a: "We offer bath add-ons starting at $25. Presidential Suite guests receive a complimentary bath on checkout. K9 Club members receive one free monthly bath." },
      { q: "How far in advance should I book holiday boarding?", a: "We recommend at least 30 days ahead for standard clients and 90 days for K9 Club members who receive priority booking." },
      { q: "Are you open on holidays?", a: "Yes — Rocky Mountain K9 is open 365 days a year, including all major holidays. Staff is always on-site." },
      { q: "What is the check-in and check-out policy?", a: "Check-in is available daily 7am–7pm (8am–5pm/6pm on weekends). Check-out by 12pm avoids a day-rate charge. Extended stays can be arranged in advance." },
      { q: "Can multiple dogs from the same household share a suite?", a: "Yes — our Family Suite is purpose-built for multi-dog households and accommodates up to 3 dogs together at a discounted group rate." },
    ],
    highlights: [
      "24/7 overnight staffing — we never close",
      "5 private suite tiers from $55/night",
      "K9 Club pricing from $44/night",
      "Webcam access for all guests",
      "Climate-controlled private suites",
      "Open 365 days including all holidays",
    ],
  },
  daycare: {
    intro: [
      "Rocky Mountain K9 Dog Daycare is more than supervised play — it's a full day of enrichment, socialization, exercise, and mental stimulation that leaves your dog healthier and happier than when they arrived.",
      "Operating across all five Colorado locations, our daycare program is built on small, carefully matched playgroups, certified supervision, and structured enrichment activities. Dogs go home tired, calm, and fulfilled.",
      "Whether your dog comes once a week or every day, our staff builds real relationships with every guest. We know your dog's personality, preferences, and play style — and we tailor each day accordingly.",
    ],
    sections: [
      {
        heading: "How Our Daycare Playgroups Work",
        body: "Upon your dog's first visit, we conduct a free temperament assessment to understand their play style, energy level, and social preferences. Based on this, we assign them to their ideal playgroup. Groups are kept small (10–12 dogs maximum per handler) and are separated by size and energy level. We never overcrowd our play yards.",
      },
      {
        heading: "A Typical Daycare Day",
        body: "Morning drop-off opens at 7am. After check-in, dogs move to morning playgroup for off-leash social play in our indoor/outdoor yards. Midday includes a structured rest period with water and light snacks. Afternoon playgroups resume with enrichment activities like agility stations, sensory boxes, and puzzle feeders. Pick-up available from 4pm to 7pm.",
      },
      {
        heading: "Enrichment & Stimulation Activities",
        body: "Physical exercise is only part of daycare. Our team provides daily mental enrichment: sniff mats, kong-stuffing stations, agility tunnels, splash pads (seasonal), and group training exercises. Dogs who participate in enrichment daycare consistently show reduced anxiety, decreased destructive behavior at home, and improved sleep.",
      },
      {
        heading: "Daycare Packages & K9 Club Savings",
        body: "Single-day daycare starts at $32/day. Multi-day packages offer significant savings: a 5-day punch card is $145, and a monthly unlimited package is $395. K9 Club members receive 20% off all daycare rates automatically, bringing daily daycare to $25.60 — less than most doggy daycare centers in Colorado. Packages never expire.",
      },
      {
        heading: "Requirements for Daycare",
        body: "All daycare guests must be current on Rabies, DHPP, and Bordetella. Dogs must pass our temperament assessment on their first visit (free of charge). Dogs in heat, under 12 weeks old, or showing signs of illness are not admitted for the safety of the group. We require at least 24 hours notice for cancellations to avoid a late-cancel fee.",
      },
      {
        heading: "Daycare + Boarding Combo",
        body: "Combining daycare and boarding gives your dog the richest possible Rocky Mountain K9 experience. Boarding dogs are automatically enrolled in daytime playgroups at no extra charge — included in all boarding tier rates. This means your dog's boarding nights are restful because they've had a full day of activity.",
      },
    ],
    faqs: [
      { q: "Does my dog need a temperament test before starting daycare?", a: "Yes — all new daycare dogs complete a free 2-hour evaluation on their first visit. This helps us find the right playgroup and ensures a safe, positive experience." },
      { q: "What are the daycare hours?", a: "Drop-off from 7am (8am weekends), pick-up until 7pm (6pm weekends) at most locations. Colorado Springs closes at 5pm on weekends." },
      { q: "How many dogs are in each playgroup?", a: "We maintain a maximum of 10–12 dogs per handler, with groups separated by size and energy level. We never overcrowd our yards." },
      { q: "What vaccinations are required for daycare?", a: "Current Rabies, DHPP, and Bordetella are required. Records must be on file before your dog's first visit." },
      { q: "Can I do a half-day daycare?", a: "Yes — half-day rates are available for pick-up before 1pm. Half-day pricing is 60% of the full-day rate." },
      { q: "What if my dog doesn't get along with others?", a: "We're experienced with all personality types. If group play isn't the right fit, we offer solo enrichment sessions and private yard time as an alternative." },
    ],
    highlights: [
      "Small playgroups — max 10–12 dogs per handler",
      "Free temperament assessment for new dogs",
      "From $32/day — K9 Club members from $25/day",
      "Daily mental enrichment activities included",
      "Morning and afternoon play sessions",
      "Available at all 5 Colorado locations",
    ],
  },
  training: {
    intro: [
      "Rocky Mountain K9's professional dog training program uses exclusively positive-reinforcement methods to build real, lasting obedience — not compliance through fear. Our certified trainers have worked with thousands of Colorado dogs across all breeds, ages, and behavioral histories.",
      "Whether you have a new puppy learning the basics or an adult dog with entrenched problem behaviors, our training curriculum is personalized to your dog's learning style, your family's goals, and your schedule.",
      "Training is available in private sessions, group classes, and as part of our board-and-train intensive program. All training packages include follow-up support and are backed by our behavior guarantee.",
    ],
    sections: [
      {
        heading: "Training Philosophy: Force-Free, Science-Based",
        body: "Every Rocky Mountain K9 trainer is certified in least-intrusive, minimally aversive (LIMA) training methods. We use marker training, clicker methods, and reward-based shaping to teach dogs to make great choices. Prong collars, shock collars, and punishment-based methods are never used in our facilities. This isn't just ethical — it's proven to produce more reliable, durable results.",
      },
      {
        heading: "Private Training Sessions",
        body: "Private sessions are one hour, one-on-one with a certified trainer and your dog. These sessions are ideal for dogs with specific behavioral issues (leash reactivity, resource guarding, separation anxiety), for busy owners who need flexible scheduling, or for dogs who find group environments overstimulating. Sessions start at $85 and K9 Club members pay $68. Packages of 5 or 10 sessions offer deeper discounts.",
      },
      {
        heading: "Group Obedience Classes",
        body: "Our group classes run in 6-week sessions with weekly 45-minute classes. We offer Puppy Foundations (8–16 weeks), Basic Manners (6+ months), Intermediate Obedience, Canine Good Citizen prep, and Advanced Off-Leash Reliability. Group classes are excellent for socialization and are held at all five locations. Class sizes are capped at 6 dog-handler teams.",
      },
      {
        heading: "Board & Train Program",
        body: "Our board-and-train program is the fastest path to transformation for dogs with significant behavioral challenges or for owners with very limited time. Your dog stays at Rocky Mountain K9 for 2–4 weeks, working with a dedicated trainer multiple times daily. The program concludes with a 3-hour owner transfer session to ensure skills transfer to home. Board-and-train includes full boarding accommodations in the Deluxe Suite or above.",
      },
      {
        heading: "Specialty Workshops",
        body: "We regularly offer specialty workshops: Reactive Dog Rehab, Fear & Anxiety Management, Canine Sports Foundations (agility, nose work), and Service Dog Foundations. Workshops are 2–3 hours and held on weekends. Dates and registration are managed through our client portal.",
      },
      {
        heading: "Training at All 5 Locations",
        body: "Every Rocky Mountain K9 location offers the full training curriculum. Private session trainers are assigned by location, and group classes run on rotating schedules at each facility. Our Denver location offers the most frequent class schedule. All trainers share the same certification standards and training philosophy across all locations.",
      },
    ],
    faqs: [
      { q: "What training methods do you use?", a: "Exclusively positive reinforcement — marker training, clicker methods, and reward-based shaping. We never use punishment, prong collars, or shock collars." },
      { q: "How old does my dog need to be to start training?", a: "Puppies can start at 8 weeks with our Puppy Foundations class. There's no upper age limit — old dogs absolutely learn new tricks." },
      { q: "What's included in a private training session?", a: "One hour with a certified trainer, personalized session plan, written follow-up notes, and homework exercises. K9 Club members save 20%." },
      { q: "How does the board-and-train program work?", a: "Your dog stays at our facility for 2–4 weeks and trains multiple times daily. The program ends with a 3-hour owner transfer session to transfer skills to you." },
      { q: "Do you offer a guarantee?", a: "Yes — if your dog doesn't meet the skill benchmarks for their class or private program, we offer complimentary continuation sessions until they do." },
      { q: "Can I observe training sessions?", a: "Yes for private sessions — we encourage owner participation. Group classes require all owners to participate, not observe." },
    ],
    highlights: [
      "100% positive reinforcement — certified trainers",
      "Private sessions from $85 ($68 K9 Club)",
      "Group classes capped at 6 teams",
      "Board & train intensive program",
      "Puppy through advanced levels",
      "Available at all 5 Colorado locations",
    ],
  },
  grooming: {
    intro: [
      "Professional dog grooming at Rocky Mountain K9 goes far beyond a bath and brush. Our certified groomers deliver breed-specific styling, therapeutic treatments, and meticulous finishing that leaves your dog looking, smelling, and feeling their absolute best.",
      "We use only premium, dog-safe products — free from harsh sulfates and artificial fragrances. Our grooming suites are designed to be calm, stress-free environments. No cage dryers, no rush scheduling, no compromises.",
      "Grooming is available at all five Rocky Mountain K9 Colorado locations. Same-day appointments are often available at Denver and Aurora. K9 Club members save 20% on all grooming services.",
    ],
    sections: [
      {
        heading: "Full-Service Grooming: What's Included",
        body: "Our full grooming service includes a pre-bath brush-out, premium shampoo and conditioning treatment, high-velocity blow dry, breed-standard or custom haircut, nail trim and filing, ear cleaning, and finishing spritz. We take our time — no dog is rushed. The result is a complete, show-quality groom every visit.",
      },
      {
        heading: "Bath & Brush Service",
        body: "For dogs who maintain a shorter coat or those who just need freshening up between full grooms, our Bath & Brush service includes shampoo, conditioning rinse, blow dry, brush-out, nail trim, and ear cleaning. No haircut. Perfect for Labs, Goldens, Huskies, and other wash-and-wear breeds. Starts at $45 for small dogs.",
      },
      {
        heading: "Breed-Specific Styling",
        body: "Our groomers are trained and tested on breed standards for over 80 AKC-recognized breeds. Whether your Poodle needs a continental clip or your Shih Tzu needs a topknot and bow, we know your breed. We also specialize in doodle-type coat management — one of the most common grooming challenges in Colorado.",
      },
      {
        heading: "Add-On Services",
        body: "Elevate any groom with premium add-ons: teeth brushing ($12), blueberry facial ($18), deep conditioning mask ($22), pawdicure with balm ($16), flea & tick treatment ($28), deshedding treatment ($35), and skunk odor elimination ($55). Add-ons can be combined and are discounted for K9 Club members.",
      },
      {
        heading: "Grooming for Anxious or Senior Dogs",
        body: "We specialize in stress-free grooming for anxious, reactive, and senior dogs. Our groomers use desensitization techniques, frequent breaks, and no-force handling. For highly anxious dogs, we offer extended sessions with additional breaks at no extra charge. We believe every dog deserves a positive grooming experience.",
      },
      {
        heading: "Grooming Frequency Recommendations",
        body: "Most double-coated breeds benefit from a full groom every 8–12 weeks. Poodles and doodles typically need grooming every 6–8 weeks to prevent matting. Short-coated breeds can go 12–16 weeks between grooms. Our groomers will recommend a schedule based on your dog's coat type during their first appointment.",
      },
    ],
    faqs: [
      { q: "How long does a full grooming appointment take?", a: "Typically 2–4 hours depending on breed, coat condition, and services. Large breeds and those with thick or matted coats take longer. We'll give you an estimated pick-up time at drop-off." },
      { q: "What grooming products do you use?", a: "We use premium professional-grade shampoos and conditioners free from harsh sulfates and artificial dyes. We have hypoallergenic options for sensitive skin. You're welcome to bring your own products." },
      { q: "My dog is anxious about grooming — can you still help?", a: "Absolutely. We specialize in fear-free grooming techniques. Extended sessions are available for anxious dogs, and we use desensitization approaches rather than force." },
      { q: "Do you groom cats?", a: "Currently we focus exclusively on dog grooming at all locations." },
      { q: "What if I'm not happy with the haircut?", a: "We stand behind our work. If you're not satisfied within 48 hours of pickup, contact us and we'll make it right at no charge." },
      { q: "Do I need an appointment?", a: "Yes — we operate by appointment. Same-day availability is common at Denver and Aurora. Book through the client portal." },
    ],
    highlights: [
      "Certified groomers — breed-specific expertise",
      "Premium sulfate-free products",
      "Stress-free approach for anxious dogs",
      "Full grooms from $65 ($52 K9 Club)",
      "Add-on services available",
      "Same-day available at Denver & Aurora",
    ],
  },
  spa: {
    intro: [
      "Your dog works hard at being the best companion in your life. Rocky Mountain K9's Spa & Wellness services are designed to return the favor — with luxurious treatments that address skin health, coat condition, muscle comfort, and total relaxation.",
      "Our spa menu is curated from the finest pet wellness ingredients: organic oatmeal, real blueberries, coconut oil, and aromatherapy-grade essential oils proven safe for dogs. Every treatment is administered by a trained spa technician.",
      "Spa treatments can be added to any grooming appointment, combined for a full spa day package, or booked as standalone sessions. K9 Club members receive 20% off all spa services.",
    ],
    sections: [
      {
        heading: "Signature Spa Treatments",
        body: "Our most popular treatments include: the Blueberry Facial (deep-cleaning brightening mask, $18), the Coconut Oil Deep Conditioning Treatment (intense coat moisture, $22), the Mud Paw Mask (cracked paw relief, $16), the Hot Oil Coat Therapy (shine and softness restoration, $28), and the Aromatherapy Calming Wrap (lavender-infused pressure wrap for anxious dogs, $25). The Presidential Spa Day package includes all of these at a 30% bundled discount.",
      },
      {
        heading: "Pawdicure Service",
        body: "Our premium pawdicure goes beyond a nail trim. It includes nail grinding for smooth edges, moisturizing paw balm application, pad massage, and optional paw wax for protection against Colorado's seasonal extremes — heat, snow, ice, and trail debris. The pawdicure is $25 standalone or $16 as an add-on to any groom. K9 Club rate: $20 / $13.",
      },
      {
        heading: "Deshedding Treatment",
        body: "For heavy-shedding breeds, our deshedding spa treatment can reduce shedding by up to 80%. The service includes a specialized deshedding shampoo, deep conditioning soak, high-velocity blow-dry, and thorough deshedding brush-out. Highly recommended for Huskies, Malamutes, Golden Retrievers, German Shepherds, and Labs. Starts at $35 depending on size.",
      },
      {
        heading: "The Presidential Spa Day",
        body: "Our premium full-day spa experience combines a complete grooming service with the full spa treatment menu: blueberry facial, deep conditioning mask, pawdicure, hot oil therapy, aromatherapy wrap, and a complimentary post-spa treat. Presidential Spa Day starts at $145. K9 Club members receive 20% off. This service must be booked 48 hours in advance.",
      },
      {
        heading: "Therapeutic Add-Ons",
        body: "We also offer warm towel massages, ear aromatherapy drops, and chakra crystal placement sessions (with certified canine massage therapist, available at Denver location). All therapeutic add-ons are gentle, non-invasive, and designed to support overall canine wellbeing.",
      },
      {
        heading: "Wellness Philosophy",
        body: "At Rocky Mountain K9, wellness isn't a luxury — it's part of holistic pet care. Healthy skin and coat directly correlate to a dog's immune health, comfort, and quality of life. Regular spa treatments catch early issues like skin infections, hot spots, and dry pad cracking before they become medical problems.",
      },
    ],
    faqs: [
      { q: "Can I add spa services to a regular grooming appointment?", a: "Yes — all spa services are available as grooming add-ons. Simply mention them when booking or let your groomer know at drop-off." },
      { q: "Is the Aromatherapy Calming Wrap safe for all dogs?", a: "Yes — we use only dog-safe essential oils (lavender, chamomile, and bergamot in diluted concentrations). We'll skip any treatment if your dog shows stress or sensitivity." },
      { q: "How often should I book spa treatments?", a: "Most coat treatments are recommended every 4–6 weeks. Pawdicures are great monthly. The Presidential Spa Day package is perfect as a quarterly treat." },
      { q: "Which spa services are available at all locations?", a: "All core spa services are available at every location. The canine massage therapist is currently Denver-only. We're expanding specialty services across all locations." },
      { q: "Are your spa products safe for sensitive dogs?", a: "Absolutely. All products are veterinarian-approved and hypoallergenic. We'll review any known sensitivities or allergies at booking." },
    ],
    highlights: [
      "Organic, vet-approved ingredients",
      "Blueberry facials, pawdicures, deep conditioning",
      "Standalone or grooming add-on",
      "Presidential Spa Day package from $145",
      "K9 Club: 20% off all spa services",
      "Available at all 5 Colorado locations",
    ],
  },
  transport: {
    intro: [
      "Rocky Mountain K9 Pet Transportation takes the stress out of getting your dog to and from care. Our climate-controlled, GPS-tracked transport vehicles provide safe, comfortable door-to-door service across our Colorado service areas.",
      "Whether you need a daily daycare pickup, a one-time boarding drop-off, or a round-trip for a grooming appointment, our transport service integrates seamlessly with all Rocky Mountain K9 services.",
      "All transport drivers are Rocky Mountain K9 employees — background-checked, pet-first-aid certified, and experienced with dogs of all sizes and temperaments. We never use third-party contractors.",
    ],
    sections: [
      {
        heading: "How Transport Booking Works",
        body: "Book transport through our Gingr client portal when scheduling any service. You'll select your preferred pickup window (typically 30-minute windows) and drop-off preference. Our dispatch team confirms your booking with a vehicle assigned to your neighborhood. On pickup day, you'll receive a notification when your driver is 10 minutes out.",
      },
      {
        heading: "Vehicle Standards & Safety",
        body: "Every Rocky Mountain K9 transport vehicle is a purpose-built pet transport van with individual crates, climate control, non-slip flooring, and live GPS tracking. Crates are secured and size-appropriate. We never transport more than 6 dogs per vehicle. Dogs are sorted by size compatibility, never mixed if there are any behavioral concerns.",
      },
      {
        heading: "Service Areas",
        body: "Our Denver and Aurora locations serve most of the metro area within a 15-mile radius. Boulder serves the Boulder-Longmont corridor. Fort Collins serves the Northern Front Range. Colorado Springs serves southern metro areas. Exact service area boundaries are shown in our booking portal. Extended service areas are available for premium rates.",
      },
      {
        heading: "Transport Rates & Packages",
        body: "Single-trip transport starts at $25 each way. Round-trip rates are $40. Multi-trip subscription packages are available for daily daycare clients: 5 round trips for $150, 20 round trips for $540. K9 Club members receive 20% off all transport services. Transport must be booked at least 12 hours in advance.",
      },
      {
        heading: "Multi-Dog Transport",
        body: "Households with multiple dogs can request simultaneous pickup in the same vehicle. Multi-dog transport is discounted — second dog is 50% off the transport rate. Dogs from the same household are kept in adjacent crates. Please note any inter-dog dynamics when booking so we can plan appropriately.",
      },
      {
        heading: "Late Pickups & Special Requests",
        body: "If you need your dog picked up earlier or later than normal facility hours, contact your location directly. We accommodate medically necessary transports and emergency situations whenever possible. Holiday transport must be booked at least 72 hours in advance and is subject to availability.",
      },
    ],
    faqs: [
      { q: "What areas does pet transport cover?", a: "We serve areas within 15 miles of each location. Exact boundaries are shown in the booking portal. Extended coverage is available for a premium surcharge." },
      { q: "How are dogs transported — are they crated?", a: "Yes — all dogs travel in individual, secured crates sized for their comfort. Vehicles are climate-controlled and GPS-tracked at all times." },
      { q: "Who are the transport drivers?", a: "Rocky Mountain K9 employees only — no contractors. All drivers are background-checked and pet-first-aid certified." },
      { q: "Can I track my dog's transport in real time?", a: "Yes — you'll receive a notification when pickup begins and when your dog arrives at the facility. Live GPS tracking is available through the client portal." },
      { q: "How much advance notice is needed to book transport?", a: "Minimum 12 hours. Holiday periods require 72 hours minimum. Regular daily daycare clients can set up recurring transport schedules." },
      { q: "Is transport available for both pickup and drop-off?", a: "Yes — we offer pickup from home to facility, drop-off from facility to home, and full round-trip service." },
    ],
    highlights: [
      "Climate-controlled, GPS-tracked vehicles",
      "Rocky Mountain K9 employees only",
      "From $25/trip — K9 Club from $20/trip",
      "Real-time pickup notifications",
      "Multi-dog discounts available",
      "Available from Denver, Aurora, Boulder, Fort Collins & Colorado Springs",
    ],
  },
  puppy: {
    intro: [
      "The first six months of a puppy's life are the most critical window for socialization, learning, and behavioral development. Rocky Mountain K9's Puppy Programs are designed to make the most of this window — giving your pup the foundation for a lifetime of confidence, good behavior, and social skill.",
      "Our puppy curriculum covers everything from basic lure-reward training and bite inhibition to carefully structured socialization with dogs, people, surfaces, sounds, and environments. We follow science-based developmental guidelines and coordinate with your veterinarian on vaccination timing.",
      "Puppy Programs are available at Denver, Boulder, Fort Collins, and Aurora locations. Classes are small, fun, and designed for both puppies and their people.",
    ],
    sections: [
      {
        heading: "Puppy Socialization — The Science",
        body: "The puppy socialization window closes at approximately 12–16 weeks of age. During this period, positive exposure to a wide variety of stimuli creates neural pathways that shape your dog's emotional responses for life. Dogs who miss this window are statistically more likely to develop fear-based aggression, anxiety, and reactivity. Our programs are timed to maximize this window safely.",
      },
      {
        heading: "Puppy Preschool (8–12 weeks)",
        body: "Puppy Preschool is our earliest program, available as soon as your pup has their first round of vaccinations. Classes focus on positive human socialization, gentle dog-to-dog introductions, early lure-reward training (sit, down, come, leave it), bite inhibition, and exposure to novel environments and sounds. Classes are 45 minutes weekly for 4 weeks. $160 per 4-week session.",
      },
      {
        heading: "Puppy Foundations (12–20 weeks)",
        body: "Puppy Foundations builds on Preschool with more structured obedience training, leash introduction, crate training guidance, and graduated socialization with dogs, children, and urban environments. This class also addresses common puppy challenges: jumping, nipping, pulling, and chewing. 6-week session, 45 minutes weekly. $240 per session.",
      },
      {
        heading: "Puppy Daycare",
        body: "Puppy Daycare is a special program separate from our adult dog daycare. Puppies 8–16 weeks are in dedicated puppy-only playgroups with enriched environments designed for their developmental stage. Small groups of 4–6 puppies are supervised by two handlers. Daily enrichment activities are calibrated for puppy attention spans and physical development. From $40/day.",
      },
      {
        heading: "Puppy Play Dates & Socialization Events",
        body: "Rocky Mountain K9 hosts free monthly puppy play dates and socialization workshops at our Denver and Boulder locations. These events are open to all enrolled puppy class graduates and provide additional supervised socialization opportunities in novel settings. Check the client portal for upcoming dates and register in advance as spots fill quickly.",
      },
      {
        heading: "Transitioning to Adult Programs",
        body: "Upon completing our Puppy Foundations program, your dog is ready to transition to our adult Basic Manners or Intermediate Obedience group classes. Most dogs complete Puppy Foundations at 5–6 months — the ideal age to begin adult training. Our trainers provide individual transition recommendations for each puppy based on their progress.",
      },
    ],
    faqs: [
      { q: "How old does my puppy need to be to start classes?", a: "We accept puppies as young as 8 weeks in Puppy Preschool, provided they have their first set of vaccinations. We work with your vet to coordinate safe socialization timing." },
      { q: "Are partially vaccinated puppies allowed?", a: "Yes — Puppy Preschool and Puppy Daycare are designed for puppies mid-vaccination series. We take precautions with cleaning protocols and keep puppies off high-traffic floor areas when appropriate." },
      { q: "What vaccinations are required for puppy classes?", a: "First DHPP set required for Puppy Preschool. Rabies and full DHPP series required by 16 weeks to continue in Foundations. Bordetella required for Puppy Daycare." },
      { q: "Can both owners attend puppy class?", a: "Yes — we encourage it! Consistency between family members is key to training success. Extra human attendees are welcome at no additional charge." },
      { q: "What if my puppy doesn't get along with other puppies?", a: "Puppy-on-puppy conflict is extremely rare at this age. Our handlers are skilled at reading puppy body language and will redirect any overstimulation quickly and calmly." },
      { q: "What's the difference between Puppy Preschool and Puppy Foundations?", a: "Preschool (8–12 weeks) focuses on socialization and very basic luring. Foundations (12–20 weeks) builds structured obedience and addresses adolescent behaviors. Most puppies do both in sequence." },
    ],
    highlights: [
      "Classes from 8 weeks old",
      "Science-based socialization curriculum",
      "Small classes — max 6 puppy teams",
      "Puppy daycare in dedicated play groups",
      "From $40/day daycare, $160 for 4-week class",
      "K9 Club members save 20%",
    ],
  },
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const content = SERVICE_CONTENT[slug];
  if (!content) notFound();

  const isBoarding = slug === "boarding";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.name,
    "description": service.shortDescription,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Rocky Mountain K9",
      "url": "https://rockymountaink9.com",
    },
    "areaServed": "Colorado",
    "offers": {
      "@type": "Offer",
      "price": service.startingPrice,
      "priceCurrency": "USD",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <Breadcrumbs crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/boarding" },
          { label: service.name },
        ]} />
      </div>

      {/* Hero */}
      <section className="bg-[#2D5016] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-6xl mb-4">{service.icon}</div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{service.name}</h1>
            <p className="text-xl text-gray-300 mb-6">{service.shortDescription}</p>
            <div className="flex flex-wrap gap-4 items-center mb-8">
              <div className="bg-white/10 rounded-lg px-4 py-2">
                <div className="text-xs text-gray-400">Starting from</div>
                <div className="text-xl font-bold">${service.startingPrice}/day</div>
              </div>
              <div className="bg-[#B87333]/20 border border-[#B87333]/40 rounded-lg px-4 py-2">
                <div className="text-xs text-[#d4894a]">K9 Club Members</div>
                <div className="text-xl font-bold text-[#B87333]">${service.k9ClubStartingPrice}/day</div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className="bg-[#B87333] hover:bg-[#9a5f25] text-white font-bold px-8 py-3 rounded-full transition-all text-center">
                Book Now →
              </a>
              <Link href="/memberships" className="border border-white hover:bg-white hover:text-[#2D5016] text-white font-semibold px-8 py-3 rounded-full transition-all text-center">
                Join K9 Club — Save 20%
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-[#FAF7F2] py-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {content.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-[#2D5016] text-lg font-bold shrink-0">✓</span>
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro paragraphs */}
      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {content.intro.map((p, i) => (
            <p key={i} className="text-gray-700 text-lg leading-relaxed mb-5">{p}</p>
          ))}
        </div>
      </section>

      {/* Boarding Tiers (boarding page only) */}
      {isBoarding && (
        <section className="py-16 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D5016] mb-3">Choose Your Boarding Tier</h2>
              <p className="text-gray-600 text-lg">K9 Club members automatically save 20% on every tier. <Link href="/memberships" className="text-[#B87333] underline">Join K9 Club →</Link></p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {BOARDING_TIERS.map((tier, i) => (
                <div key={i} className={`rounded-2xl border-2 overflow-hidden ${i === 2 ? "border-[#B87333] shadow-2xl" : "border-gray-200 bg-white"}`}>
                  {i === 2 && <div className="bg-[#B87333] text-white text-xs text-center py-2 font-bold uppercase tracking-widest">Most Popular</div>}
                  <div className={`p-6 ${i === 2 ? "bg-[#2D5016] text-white" : ""}`}>
                    <div className="text-4xl mb-3">{tier.icon}</div>
                    <h3 className={`text-lg font-bold mb-2 ${i === 2 ? "text-white" : "text-[#2D5016]"}`}>{tier.name}</h3>
                    <div className="mb-1">
                      <span className={`text-3xl font-bold ${i === 2 ? "text-white" : "text-[#2D5016]"}`}>${tier.regularPrice}</span>
                      <span className={`text-sm ${i === 2 ? "text-white/60" : "text-gray-400"}`}>/night</span>
                    </div>
                    <div className={`text-base font-bold mb-4 ${i === 2 ? "text-[#d4894a]" : "text-[#B87333]"}`}>
                      K9 Club: ${tier.k9ClubPrice}/night
                    </div>
                    <p className={`text-sm leading-relaxed mb-5 ${i === 2 ? "text-white/80" : "text-gray-600"}`}>{tier.description}</p>
                    <ul className="space-y-2 mb-6">
                      {tier.features.map((f, j) => (
                        <li key={j} className={`flex items-center gap-2 text-sm ${i === 2 ? "text-white/90" : "text-gray-700"}`}>
                          <span className={i === 2 ? "text-[#d4894a]" : "text-[#2D5016]"}>✓</span> {f}
                        </li>
                      ))}
                    </ul>
                    <a href={GINGR_PORTAL} target="_blank" rel="noopener noreferrer" className={`block text-center font-semibold py-3 rounded-full transition-all text-sm ${i === 2 ? "bg-[#B87333] hover:bg-[#9a5f25] text-white" : "border-2 border-[#2D5016] text-[#2D5016] hover:bg-[#2D5016] hover:text-white"}`}>
                      Book This Tier →
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-[#B87333]/10 border border-[#B87333]/30 rounded-2xl p-6 text-center">
              <p className="text-[#2D5016] font-semibold text-lg">K9 Club members save 20% on all boarding tiers automatically.</p>
              <p className="text-gray-600 mt-1">At $29/month, membership pays for itself after just 2 boarding nights.</p>
              <Link href="/memberships" className="inline-block mt-4 bg-[#B87333] text-white font-bold px-6 py-3 rounded-full hover:bg-[#9a5f25] transition-all">
                Join K9 Club Now →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Content Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {content.sections.map((section, i) => (
            <div key={i} className="mb-12">
              <h2 className="text-2xl font-bold text-[#2D5016] mb-4">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed text-lg">{section.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Available at all locations */}
      <section className="py-14 bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#2D5016] mb-8 text-center">Available at All 5 Colorado Locations</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LOCATIONS.filter(loc => loc.services.includes(slug as never)).map((loc) => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="bg-white rounded-xl p-5 border border-gray-100 hover:border-[#2D5016]/30 hover:shadow-md transition-all group">
                <h3 className="font-bold text-[#2D5016] group-hover:text-[#B87333] transition-colors mb-1">{loc.name}</h3>
                <p className="text-gray-500 text-sm mb-2">{loc.address}</p>
                <p className="text-[#B87333] text-sm font-semibold">{loc.phone}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#2D5016] mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {content.faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-100 pb-6">
                <h3 className="text-lg font-semibold text-[#2D5016] mb-2">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <BookingCTA
        title={`Book ${service.name} Today`}
        subtitle={`Available at all 5 Rocky Mountain K9 locations across Colorado. K9 Club members save 20%.`}
      />
    </>
  );
}
