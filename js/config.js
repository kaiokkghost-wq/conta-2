// Everything you are likely to change lives here.
window.SITE = {
  email: 'kaioeduesteraustralia@gmail.com',
  formService: 'formsubmit',            // Sends the form straight to the email above. Set to '' to go back to the visitor's own email app.
  // Paste your payment links here: Stripe (https://buy.stripe.com/...) or PayPal (https://paypal.me/... or https://www.paypal.com/ncp/payment/...).
  // These links are safe to make public.
  // The payment section shows by itself as soon as one link is filled in. Never put card or bank details in this file.
  pay: [
    { name: 'Kickstart', price: 'A$150', note: 'Paid once', link: '' },
    { name: 'Monthly', price: 'A$220', note: 'Every month, cancel any time', link: '' },
    { name: 'Launch, first half', price: 'A$345', note: 'To start the project', link: '' },
    { name: 'Launch, second half', price: 'A$345', note: 'Before handover', link: '' }
  ],
  packages: [
    { id: 'kickstart', name: 'Kickstart', price: 'A$150', unit: 'once', lead: 'A matching set to restart a tired page.',
      items: ['6 Instagram posts', '3 stories', 'Profile image', '1 round of changes', 'Ready 5 working days after your photos arrive'] },
    { id: 'monthly', name: 'Monthly', price: 'A$220', unit: 'a month', lead: 'Your page looked after, month to month.', pick: true,
      items: ['8 Instagram posts', '4 stories', '1 promotion graphic', 'Captions drafted for you to approve', '2 rounds of changes', 'Cancel any month before the next one starts'] },
    { id: 'launch', name: 'Launch', price: 'A$690', unit: 'once', lead: 'A brand and a home for it.',
      items: ['Logo, colours and type', 'One-page website, mobile first', 'Contact or booking link', '3 launch posts', '2 rounds of changes', 'Domain and any paid hosting stay in your name, at cost'] }
  ],
  services: [
    { id: 'social', name: 'Social media content', from: 'from A$150', img: 'CafePost', text: 'Posts and stories built from your own photos, in a look that belongs to you. Sized, named and ready to upload.', gives: ['Post and story sets', 'Captions', 'Editable templates'] },
    { id: 'web', name: 'Website development', from: 'from A$490', img: 'CleaningWeb', text: 'Fast one-page and small sites that answer the three questions customers have: what, how much, and where.', gives: ['Design and build', 'Search basics', 'Handover notes'] },
    { id: 'thumbs', name: 'YouTube thumbnails', from: 'from A$25 each', img: 'BarberThumb', text: 'One idea, one picture, a few words. Checked at phone size before you see it.', gives: ['1280 × 720 files', 'Two directions on the first one', 'A reusable layout'] },
    { id: 'ads', name: 'Advertising graphics', from: 'from A$60 a set', img: 'ServicesPost', text: 'Offers, openings and seasonal promotions for Meta, Google and the front window.', gives: ['Three sizes per set', 'Print version on request', 'Clear terms on the artwork'] },
    { id: 'brand', name: 'Branding and identity', from: 'from A$320', img: 'cards', text: 'A mark, a palette, type and the rules to keep them together when we are not in the room.', gives: ['Logo files', 'One-page guide', 'Social starter set'] }
  ],
  work: [
    { id: 'half-past', name: 'Half Past', kind: 'Café', tags: ['social', 'brand'], k: 'Cafe', c: ['#F0C53C', '#C4260F', '#1F4FC4', '#F7F4EC'], face: 'Rethink Sans', wt: 800,
      brief: 'A corner café that opens before the trains start.', idea: 'Everything is timed to the half hour, so the type is set tight like a clock face with no room to spare. Tomato on butter yellow can be read from a passing car.', system: 'Three flat colours, one typeface, and a rounded bar that always carries the offer.' },
    { id: 'saltbush', name: 'Saltbush', kind: 'Restaurant', tags: ['social', 'ads'], k: 'Restaurant', c: ['#2B1119', '#F3DDD0', '#D8402C', '#5B6B3A'], face: 'Bodoni Moda', wt: 400, it: 1,
      brief: 'A small dinner room with a menu that changes when the produce does.', idea: 'One dish, lit low, on a dark table. The writing is as short as the menu, set in an italic that feels handwritten without pretending to be.', system: 'One plate per post. Aubergine ground. Hours always in the lower corner.' },
    { id: 'number-two', name: 'Number Two', kind: 'Barbershop', tags: ['thumbs', 'brand'], k: 'Barber', c: ['#16243F', '#C5281C', '#D4D0CA', '#E9E2D3'], face: 'Big Shoulders', wt: 900,
      brief: 'A walk-in shop that also posts how-to videos.', idea: 'The name is a clipper guard. The type is cut just as close, stacked with barely a gap between lines, and sized to survive as a thumbnail.', system: 'Two words at most. Prices in a ruled list. Red only for what matters.' },
    { id: 'clearday', name: 'Clearday', kind: 'Cleaning', tags: ['web', 'ads'], k: 'Cleaning', c: ['#1746C9', '#CFEAF2', '#FFD23C', '#2F9E8F'], face: 'Onest', wt: 700,
      brief: 'A home cleaning team whose customers want a price before a phone call.', idea: 'We sell the time back, not the mop. The site leads with the free Saturday and puts the price button beside it.', system: 'Rounded blue panels, a sunny yellow action, plain sentences.' },
    { id: 'offcut', name: 'Offcut', kind: 'Clothing store', tags: ['social', 'thumbs'], k: 'Clothing', c: ['#B9A8E8', '#1C1B22', '#D7462F', '#E8C53A'], face: 'Archivo', wt: 800, wide: 1,
      brief: 'Knitwear made in short runs from mill ends.', idea: 'The stack is the logo. Wide letters sit like folded cloth and the garments bring the colour, so the brand can stay lilac and black.', system: 'Wide capitals for names, small text in the margins, one stack per season.' },
    { id: 'handrail', name: 'Handrail', kind: 'Home repairs', tags: ['web', 'brand'], k: 'Services', c: ['#F26A1B', '#23262A', '#E6E4DF', '#C9CCD0'], face: 'Zilla Slab', wt: 700,
      brief: 'One tradesperson for the jobs too small for anyone else.', idea: 'A job card, filled in. Every layout borrows the ruled form that customers already trust, with real prices in it.', system: 'Slab type, ruled rows, safety orange.' }
  ],
  faq: [
    ['Is the work shown here for real clients?', 'No. Southlit is new, so every project here is a studio concept and is labelled that way. It shows the standard you can expect. Real client work will replace it, with permission.'],
    ['What do you need from me to start?', 'Your logo if you have one, five to ten photos taken in daylight, your opening hours and prices, and one page or business whose look you admire.'],
    ['How do payments work?', 'Kickstart is paid up front. Monthly is paid at the start of each month. Launch is half to start and half before handover. You get an invoice for each. Nothing is charged through this website.'],
    ['Will this bring me more customers?', 'We won’t promise a number, because nobody honest can. Good design makes you easier to find, understand and trust. We’ll agree on one simple thing to watch, such as calls or bookings, and look at it with you.'],
    ['Do you use AI?', 'Yes, for drafts, resizing and rough ideas. A person chooses the direction, checks every word and price, and signs off each file.'],
    ['Who owns the files?', 'You do, once the invoice is paid. You receive finished files and an editable version.']
  ]
};
