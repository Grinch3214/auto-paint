import type { Content } from '@/types/content'

export default {
  items: {
    bumper: {
      title: 'Bumper',
      text: 'Our most common job: parking scratches, scuffed corners, cracks from minor accidents. We [repair the bumper](bumperPaint#bumperPlastic) ourselves: weld and level the plastic, apply a dedicated plastic primer and only then paint. Parking sensors are removed and painted to match.',
    },
    hood: {
      title: 'Hood',
      text: 'The hood is the first to catch stone chips on the highway. We sand chips back to a sound layer, level the surface and paint the whole panel. A shade difference shows immediately on a hood, so we check the color especially carefully.',
    },
    fender: {
      title: 'Fender',
      text: 'The front fender is usually bolted on, so we remove it and paint it separately. The rear quarter panel is part of the body: we work out dents, [remove rust near the arch](fenderPaint#fenderArch) and paint it on the car, blending into the neighboring panels.',
    },
    door: {
      title: 'Door and door opening',
      text: 'We paint the outside of the door, or the inside too if it is a new panel. Handles and moldings come off so the paint does not stop at their edges. The door opening and pillars are painted separately when needed.',
    },
    roof: {
      title: 'Roof and trunk',
      text: 'The roof fades and cracks in the sun more than any other panel. We strip the old finish where it is peeling, prime and paint the whole roof. The trunk lid is painted on the outside or on both sides.',
    },
    sill: {
      title: 'Sills',
      text: 'Metal sills are the most likely to rust: we strip corrosion back to bare metal, treat it, level and paint. Plastic sill covers are painted separately.',
    },
    small: {
      title: 'Small parts',
      text: 'Mirror covers, handles, moldings, spoilers. Painted in the body color or a contrast, for example gloss black.',
    },
    bumperPlastic: {
      title: 'Plastic bumper repair and welding',
      text: 'A crack, a torn-off mount or a broken corner does not always mean a new part. We check the marking on the back to identify the plastic, most often PP or ABS, and weld the crack with a rod of the same material. We restore broken mounting tabs, straighten dented plastic, level it with plastic filler and paint it.',
    },
    bumperPaint: {
      title: 'Painting the whole bumper',
      text: 'We paint the whole front or rear bumper when there is a lot of damage or after welding. We remove the bumper, wash, degrease and sand it, apply plastic primer, paint it in the body colour and clear-coat it in the paint booth. An old bumper needs more preparation, so it costs more than a new one.',
    },
    bumperLocal: {
      title: 'Spot repair on a bumper',
      text: 'If only a corner is scuffed or there is a parking scratch, the whole bumper does not need painting. We do a [spot repair](spotRepair): restore the finish on the damaged area and blend it in so the edge of the repair does not stand out. This works when the plastic is intact and the damage is small.',
    },
    bumperNew: {
      title: 'Painting a new bumper',
      text: 'A new bumper arrives in transport primer, a used one in someone else\'s colour. We prepare it the way plastic needs: wash, degrease, sand and prime, then [match the colour by VIN](colorMatch) and against your car so it does not differ from the fenders and the hood. The price is the bumper painting price, "New" column.',
    },
    bumperSensors: {
      title: 'Parking sensors and trims',
      text: 'Before painting we remove the parking sensors, trims and mouldings. Sensors are painted in the bumper colour so they blend in, then refitted.',
    },
    fenderFront: {
      title: 'Front fender',
      text: 'On most cars the front fender is bolted on. We remove it, prep and paint it separately, so the paint covers the edges too. Then we refit it and set the gaps to the hood, door and bumper.',
    },
    fenderRear: {
      title: 'Rear fender',
      text: "The rear fender is part of the body and can't be removed. We paint it on the car: mask everything around it, prep the panel and blend into the pillar and roof where the fender joins them without a seam. If the damage reaches the door, we paint the door too.",
    },
    fenderDents: {
      title: 'Dents and straightening',
      text: "We pull and straighten a dent from an impact or parking close to the factory shape, then level small irregularities with a thin coat of filler. [Straightening](bodyRepair) is the first stage of painting: we fix the panel and paint it right here, so you don't have to take the car to different shops.",
    },
    fenderArch: {
      title: 'Rust on the wheel arch',
      text: 'Rear wheel arches rust the most: dirt, salt and moisture collect there. We clean the corrosion down to bare metal. If the metal has rotted through, we cut it out and weld in a repair patch. Then anti-corrosion treatment, filler, primer and paint. Rust that is simply painted over soon comes back.',
    },
    fenderColor: {
      title: 'Colour and blending',
      text: "The fender sits next to the door, hood and bumper, so any shade difference shows right away. We [get the paint code from the VIN](colorMatch), do a test spray-out and compare it with the car in daylight. If the old paint has faded, we blend the colour or clear coat onto the edge of the neighbouring panel so the transition isn't visible.",
    },
    fenderNew: {
      title: 'New or used fender',
      text: "A new fender arrives in transport primer, a used one in someone else's colour. We sand, prime and paint it in your car's colour, including the inner side. The price is the same as painting a front fender.",
    },
    fullWhen: {
      title: 'When a full respray makes sense',
      text: 'A full respray is better value when there is damage across the whole body: faded clear coat on the roof and hood, chips on every side, traces of poor earlier repaints. If the problem is on one or two panels, [painting just those](panelPaint) is cheaper, and we will tell you so at the inspection.',
    },
    fullOpenings: {
      title: 'Exterior only or with door jambs',
      text: 'Exterior only means we paint all outer body panels, which is enough if the color stays the same. With door jambs we also paint the door, hood and trunk openings. That is needed for a color change, so the old color does not show when a door is open.',
    },
    fullColorChange: {
      title: 'Color change',
      text: 'We can repaint in any color: a factory color from another model or your own. We [match the shade](colorMatch) and do a test spray-out so you can see the color in real life. A color change includes the door jambs. Check in advance whether the new color needs to be registered in the car’s documents.',
    },
    fullPrep: {
      title: 'Disassembly and prep',
      text: 'We remove moldings, handles, lights and mirrors where possible, so the paint does not stop at their edges. Each panel is prepared separately: dents worked out, rust removed, filler, primer and sanding. Prep is most of the work, and it decides how the car will look.',
    },
    spotPolishOrPaint: {
      title: 'Polish or paint: how to tell',
      text: 'Run a fingernail across the scratch. If it does not catch, the scratch is in the top layer of clear coat and [polishing](polishing) usually removes it. If it catches, or you can see primer or metal, polishing will not do: it needs spot repair. We can tell for sure from a photo.',
    },
    spotChips: {
      title: 'Stone chips',
      text: 'A chip is small damage down to the primer or metal, usually on the hood and front bumper from stones. We clean it, prime it and fill it with matching paint so the metal does not start to rust.',
    },
    spotScratches: {
      title: 'Scratches and scuffs',
      text: 'We paint only the damaged area and blend the color and clear coat into the surrounding area, so the edge of the repair is invisible. This is how we fix scratches on doors, scuffed bumper corners and parking marks.',
    },
    spotLimits: {
      title: 'When spot repair is not enough',
      text: 'If the damage covers most of the panel, or there is a dent or rust under the paint, it is more reliable to [paint the whole panel](panelPaint). The price difference is small and the result is better. Send us a photo and we will tell you which option is better value.',
    },
    polishBody: {
      title: 'Body polishing',
      text: 'A light polish removes car wash swirls and restores gloss on a car in good condition. A deep, abrasive polish takes off a thin layer of clear coat along with scratches and holograms, for dull, worn paint. We can also polish a single panel.',
    },
    headlights: {
      title: 'Headlight polishing',
      text: 'Cloudy, yellowed plastic headlights give less light and make a car look older. Polishing removes the hazy outer layer and makes them clear again. If a headlight has condensation inside or is cracked, polishing will not help, and we will tell you at the inspection.',
    },
    dents: {
      title: 'Dent repair and pulling',
      text: 'We remove dents on doors, fenders, hood and roof: pushing them out from inside or pulling from outside, then leveling the surface. After dent repair the panel is primed and painted, so the metal does not rust and the repair cannot be seen.',
    },
    frame: {
      title: 'Frame jig and body geometry',
      text: 'After a serious impact the body can be pulled out of shape: doors and hood close unevenly and the gaps differ. On the frame jig we measure the geometry against reference points, pull the body back into place, and only then paint.',
    },
    welding: {
      title: 'Welding and rust-through',
      text: 'We cut out rotten metal and weld in new, and repair cracks and damaged body parts. Welds are ground, treated against corrosion and sealed, then primed and painted.',
    },
    sills: {
      title: 'Sills and wheel arches',
      text: 'Sills and [wheel arches](fenderPaint#fenderArch) are the first to rust. We strip them to bare metal, weld in patches or replace the sill if needed, treat against corrosion and paint in the body color.',
    },
    plastic: {
      title: 'Plastic bumpers',
      text: 'We [weld cracks](bumperPaint#bumperPlastic), restore broken mounts and straighten deformed plastic. Then a dedicated plastic primer and color-matched paint: the bumper looks like new.',
    },
    rustproofing: {
      title: 'Rustproofing',
      text: 'After welding and dent repair we treat the metal against corrosion and seal cavities and seams, so rust does not come through the new paint.',
    },
    wheelPaint: {
      title: 'Wheel painting in the booth',
      text: 'We use liquid paint in the paint booth, just like the body: primer, color and clear coat. The price is per wheel and depends on its size.',
    },
    curbRash: {
      title: 'Curb rash and corrosion',
      text: 'Before painting we strip the old paint and corrosion, smooth out curb rash, degrease and prime. Prep decides how long the finish will last, and we never cut corners on it.',
    },
    wheelColors: {
      title: 'Choosing a color',
      text: 'Anything: factory silver, graphite, black, bronze or the body color. Clear coat in gloss or matte. Send us a photo of the car and we will suggest options and do a test spray-out.',
    },
    calipers: {
      title: 'Brake calipers',
      text: 'We paint calipers in the color of your choice: red, yellow, blue or to match the wheels. A visible detail behind the spokes that instantly changes the look of the car.',
    },
    tireService: {
      title: 'Tires off and on, done here',
      text: 'We remove the wheels, take off the tires, paint the wheels and put everything back together, all in-house with no trips between garages. Tire fitting is charged separately.',
    },
    preSale: {
      title: 'Pre-sale polishing',
      text: 'A well-kept car looks better in listing photos and when a buyer comes to see it. Before a sale we polish the body and headlights and remove car wash marks and fine scratches. We match the scope to the car and your budget and agree the price after an inspection.',
    },
    ppfFull: {
      title: 'Paint protection film (PPF)',
      text: 'Clear polyurethane film takes the chips, sand, fine scratches and road salt so the paint underneath stays intact. Most people protect the front end, which takes stones from the road. Wrapping the whole body makes sense on a new car or after a full respray. Gloss film is almost invisible on the car; matte film turns gloss paint into a satin finish.',
    },
    ppfParts: {
      title: 'Film on individual parts',
      text: 'You can protect just the areas that suffer most: hood and bumper against chips, sills and arches against stones thrown up by the wheels, handle cups against scratches from nails and keys, and the bumper loading area against bags and suitcases.',
    },
    ppfAfterPaint: {
      title: 'Film after our paint job',
      text: 'We apply film to fresh paint no sooner than 20 days later. The clear coat dries on the surface quickly, but underneath it keeps curing for several weeks and releasing solvents. Wrap it too early and the solvents are trapped: bubbles form under the film, the adhesive weakens and marks are left on the clear coat. So we [paint](panelPaint), hand the car back and wrap it here 20 days later, with no trip to another shop. If the panel was painted long ago or elsewhere, we check it with a paint thickness gauge first: on a weak layer, the film can pull paint off when it is removed.',
    },
    wrap: {
      title: 'Color change with film',
      text: 'Colored polyurethane or vinyl changes the color of the car without touching the factory paint: if you get tired of it, the film comes off. Polyurethane is thicker and handles chips better; vinyl is cheaper but protects less. If the paint is already chipped or rusty, film will not hide it, and a respray is the better option. We will advise at the inspection.',
    },
    lightsFilm: {
      title: 'Headlight tint and protection',
      text: 'Tint film makes headlights and taillights darker and changes the look of the car. Clear film protects headlight plastic from chips and hazing. If the headlights are already cloudy, we [polish them](polishing#headlights) first and then apply the film.',
    },
    ppfCare: {
      title: 'After the wrap',
      text: 'Do not wash the car for 5–7 days while the adhesive sets. After 10 days there is a required follow-up: you bring the car in, we check the edges and re-stick anything that has lifted. After that, wash as usual, just keep pressure washer jets away from the film edges.',
    },
    leather: {
      title: 'Leather interior cleaning',
      text: 'We clean leather seats or all the leather in the cabin: seats, steering wheel, armrests and door inserts. The price depends on how dirty the interior is; we can quote from photos.',
    },
    flood: {
      title: 'Interior drying after flooding',
      text: 'Has the car been in water, or did water leak in through the sunroof or seals? A damp interior soon starts to smell and mold grows under the carpet. We dry the interior, and ozone treatment kills mold, germs and odors. We price the drying after an inspection: it depends on how much water got in and whether the interior has to come apart.',
    },
    antiRain: {
      title: 'Water spots and rain repellent',
      text: 'We clean water spots off the glass: the whitish stains and streaks from hard water that a car wash will not remove. Then we apply rain repellent: water beads up and runs off the glass on its own at speed, so you see the road better in the rain. Rain repellent goes on the windshield only or on all the glass, including the sunroof. We do not polish glass, so this will not remove scratches or wiper marks.',
    },
    soundproofing: {
      title: 'Sound deadening',
      text: 'We remove the trim and apply two layers to the metal. The first is vibration damping: heavy mastic sheets that stop the panels from droning and rattling. The second is a soft sound-absorbing material that cuts tire, road and wind noise. We do doors, floor, wheel arches, roof and trunk, zone by zone or the whole cabin. Afterwards the doors close with a solid thud and the stock audio sounds cleaner: rattles go away and the bass comes through. Finally we reassemble the interior and check that everything works. The price depends on the car and the zones; we quote after an inspection.',
    },
  },
} satisfies Content['blocks']
