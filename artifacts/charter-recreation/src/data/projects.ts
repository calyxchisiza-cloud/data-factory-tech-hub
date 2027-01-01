/** Every project on the Projects page, the menu and the footer comes from this list.
 *  To add one: put its picture in public/projects and add an entry here. */
export type Project = {
  slug: string;
  name: string;
  tag: string;
  /** Where the project really is today, in a word or two. */
  status: 'Live' | 'In testing' | 'Preview';
  copy: string;
  features: string[];
  img: string;
  /** Leave out while the project is not online: the pages then show no Open button. */
  url?: string;
  overview: string;
  highlights: { title: string; copy: string }[];
};

export const projects: Project[] = [
  {
    slug: 'shopfactorium',
    name: 'ShopFactorium',
    tag: 'SHOPS',
    status: 'In testing',
    copy: 'Runs a whole shop from a phone or computer, including sales, stock, credit, expenses and staff.',
    features: ['Keeps selling without internet', 'Stock and customer credit', 'A separate PIN for each person'],
    img: '/projects/shopfactorium.webp',
    url: 'https://shopfactorium.vercel.app',
    overview:
      'ShopFactorium replaces the notebook and calculator. Sell from a phone or computer, see what is left on the shelf, know who owes you, and check how the business did today or this month.',
    highlights: [
      { title: 'Works offline', copy: 'Sales are kept on the phone when the internet is off, then sent when it returns.' },
      { title: 'Made for the counter', copy: 'Find or scan a product, take the payment and give a receipt.' },
      { title: 'The owner stays in control', copy: 'Owner, manager and cashier each see only what their work needs.' },
    ],
  },
  {
    slug: 'formtally',
    name: 'Formtally',
    tag: 'SCHOOLS',
    status: 'In testing',
    copy: 'Keeps a private secondary school’s fees, registers, marks and report cards in one place.',
    features: ['Fees, receipts and balances', 'Daily registers on a phone', 'Marks that become report cards'],
    img: '/projects/formtally.webp',
    url: 'https://formtally.vercel.app',
    overview:
      'Formtally brings the bursar’s book, the class register and the mark sheets together, so nobody copies from one to another. A school can open its own account, add its staff and keep permanent records. It is still being tested.',
    highlights: [
      { title: 'Report cards from the marks', copy: 'Teachers type each mark once. Totals, grades and positions are worked out for the whole class.' },
      { title: 'Everyone sees their part', copy: 'Teachers do not see fees, and the bursar does not see marks.' },
      { title: 'Clear fee balances', copy: 'Each payment gets a receipt, and the family’s balance changes straight away.' },
    ],
  },
  {
    slug: 'duewright',
    name: 'Duewright',
    tag: 'INVOICES',
    status: 'In testing',
    copy: 'Makes quotes, invoices and receipts that look right, go out on WhatsApp and show who still owes you.',
    features: ['Quotes the customer can accept online', 'Invoices, part payments and receipts', 'Who owes you, and how late'],
    img: '/projects/duewright.webp',
    url: 'https://duewright.vercel.app',
    overview:
      'Duewright works like the duplicate book you already know: a white quote, a yellow invoice and a pink receipt. Details are typed once, and each paper follows from the one before it. Its papers are not MRA tax invoices, but the MRA number can be written on them.',
    highlights: [
      { title: 'The customer answers online', copy: 'They open a link, see the quote and say yes or no. They do not need an account.' },
      { title: 'Nothing typed twice', copy: 'An accepted quote becomes the invoice, and each payment makes its own receipt.' },
      { title: 'Works offline', copy: 'Papers made without internet are kept on the phone and get their numbers when it returns.' },
    ],
  },
  {
    slug: 'latchbook',
    name: 'Latchbook',
    tag: 'LODGES',
    status: 'In testing',
    copy: 'Keeps a lodge’s rooms, bookings, bills and payments in one book that cannot book a room twice.',
    features: ['Every room and night on one board', 'A booking page with free nights', 'Bills, receipts and cash up'],
    img: '/projects/latchbook.webp',
    url: 'https://latchbook.vercel.app',
    overview:
      'Latchbook replaces the booking book and the key board behind reception. It shows which rooms are free, who is arriving, what needs cleaning and who still has to pay. A lodge can open its own account and keep permanent records. It is still being tested, and its bills are not MRA tax invoices.',
    highlights: [
      { title: 'One room, one guest', copy: 'If two people book the same room at the same moment, only one booking is kept and the other person is told.' },
      { title: 'Guests ask from their phone', copy: 'The lodge gets its own page with photos, prices and free nights. Nothing is booked until the lodge says yes.' },
      { title: 'Works offline', copy: 'Check guests in and take payments without internet. Everything is sent when it returns.' },
    ],
  },
  {
    slug: 'gablehand',
    name: 'Gablehand',
    tag: 'RENT',
    status: 'In testing',
    copy: 'Shows landlords and agents every home, who has paid, who owes, and what needs repair.',
    features: ['Rent, part payments and receipts', 'A private page for each tenant', 'Monthly statements for landlords'],
    img: '/projects/gablehand.webp',
    url: 'https://gablehand.vercel.app',
    overview:
      'Gablehand keeps the records of a rented property from the day someone moves in to the day they leave. The dashboard shows each building, and a window lights up when the rent is paid. An office can open its own account and keep permanent records. It is still being tested, and a lawyer has not yet checked the agreement and letters it prepares.',
    highlights: [
      { title: 'See who has paid', copy: 'Rent is added on rent day. A part payment leaves the rest owing, with the number of days it is late.' },
      { title: 'Tenants see their own record', copy: 'What they owe, every receipt and every repair, in one private link. They can report a repair from there.' },
      { title: 'Works offline', copy: 'Record a payment without internet. It is sent when the connection returns.' },
    ],
  },
  {
    slug: 'shelfscript',
    name: 'Shelfscript',
    tag: 'PHARMACIES',
    status: 'In testing',
    copy: 'Keeps a pharmacy’s stock, prescriptions, sales and register in one place, down to the batch.',
    features: ['Every box by batch and expiry date', 'Prescriptions checked by a pharmacist', 'Labels, receipts and medical aid claims'],
    img: '/projects/shelfscript.webp',
    url: 'https://shelfscript.vercel.app',
    overview:
      'Shelfscript follows each medicine from the supplier to the patient. It shows what is about to expire, what to order, and which prescriptions wait for the pharmacist. A pharmacy can open its own account and keep permanent records. It is still being tested, a practising pharmacist has not checked it yet, and it does not replace the paper register.',
    highlights: [
      { title: 'The oldest box goes first', copy: 'Batches are sold in the order they expire. An expired batch, or one on hold, cannot be sold.' },
      { title: 'The pharmacist decides', copy: 'Prescription medicines wait until a registered pharmacist has checked them. The system gives no medical advice.' },
      { title: 'Works offline', copy: 'Sell and receive stock without internet. Everything is sent when it returns.' },
    ],
  },
  {
    slug: 'wardtally',
    name: 'Wardtally',
    tag: 'CLINICS',
    status: 'In testing',
    copy: 'Gives every room of a private clinic the same patient record, from the front desk to the pharmacy.',
    features: ['Patients, notes and test results', 'Pharmacy stock and expiry dates', 'Bills, payments and scheme claims'],
    img: '/projects/wardtally.webp',
    url: 'https://wardtally.vercel.app',
    overview:
      'Wardtally follows a patient through the clinic, so details are typed once and nobody carries slips between rooms. It is a test version today: accounts and online records work, but it is for made-up patients only until a clinician has checked it. Next comes a small computer that keeps the records inside the clinic.',
    highlights: [
      { title: 'Allergies come first', copy: 'A medicine that matches a recorded allergy is stopped until the clinician writes a reason.' },
      { title: 'Everyone sees their part', copy: 'The cashier sees the bill, not the notes. Each time a clinical record is opened, it is written down.' },
      { title: 'The bill builds itself', copy: 'Visits, tests and medicines add their own prices, and the medical scheme’s share is worked out.' },
    ],
  },
  {
    slug: 'figurewell',
    name: 'Figurewell',
    tag: 'AI INVOICES',
    status: 'Live',
    copy: 'Reads supplier invoices from a photo or PDF, checks the sums, and asks a person when it is not sure.',
    features: ['Catches wrong totals and repeat invoices', 'Shows where each figure stands on the page', 'Saves everything to Excel'],
    img: '/projects/figurewell.webp',
    url: 'https://figurewell.vercel.app',
    overview:
      'Figurewell turns a photographed invoice into figures you can use. A small neural network reads the words, then ordinary arithmetic checks every line, the VAT and the total. In a test on 60 computer-made invoices it had never seen, it read every total correctly and caught all 7 with a wrong sum. Results on real paper will be lower. It is a free demo with no account.',
    highlights: [
      { title: 'Proves the sums', copy: 'Each line, the amount before tax, VAT and the total must agree. If they do not, it says which one is wrong.' },
      { title: 'Asks instead of guessing', copy: 'What it cannot prove goes to a person, next to the part of the page in question.' },
      { title: 'Keeps pages private', copy: 'Reading happens on our own server. Pages are deleted a week after the last visit.' },
    ],
  },
  {
    slug: 'folioask',
    name: 'Folioask',
    tag: 'AI DOCUMENTS',
    status: 'Live',
    copy: 'Answers questions about Malawian law in everyday words, and shows the exact page of the Act the answer is on.',
    features: ['Seven Acts, or your own PDF', 'Marks the sentence on the printed page', 'Says "I don’t know" instead of guessing'],
    img: '/projects/folioask.webp',
    url: 'https://folioask.vercel.app',
    overview:
      'Folioask never writes an answer. It finds the sentence already printed in the Act and shows the page. In a test on 74 new questions, 56 had an answer in the Acts and it found the right sentence and page for 46. It gave a wrong sentence for 8, so the page should always be read. The other 18 were not covered by these Acts, and it said "I don’t know" to all of them. It is not legal advice.',
    highlights: [
      { title: 'The page is the proof', copy: 'Every answer opens the page of the Act with the sentence marked, so anyone can check it.' },
      { title: 'Ask in your own words', copy: 'Ask about your "boss" and it also looks for "employer", the word the law uses.' },
      { title: 'Questions stay with us', copy: 'The models run on our own server. No outside AI company sees a question or a document.' },
    ],
  },
  {
    slug: 'proofmarker',
    name: 'Proofmarker',
    tag: 'AI TESTING',
    status: 'Live',
    copy: 'Tests an AI system before people rely on it: marks its answers, compares versions, and says if it is ready.',
    features: ['Right, wrong and no answer counted apart', 'Shows what each change made better or worse', 'Works for any AI system'],
    img: '/projects/proofmarker.webp',
    url: 'https://proofmarker.vercel.app',
    overview:
      'Give Proofmarker the questions and the right answers, then paste what your system said. It marks every answer with fixed rules, so the same answer always gets the same mark. We use it on our own work: every test question for Figurewell and Folioask is there, including the ones they got wrong.',
    highlights: [
      { title: 'A wrong answer is worse than none', copy: 'They are counted apart, and so are mistakes that came with no warning.' },
      { title: 'Could it be luck?', copy: 'It says how sure a result is, and whether a small gain could have happened by chance.' },
      { title: 'Checks a release by itself', copy: 'A program can send its answers and get ready or not ready back.' },
    ],
  },
  {
    slug: 'find-mabuku',
    name: 'Find Mabuku',
    tag: 'EDUCATION',
    status: 'Live',
    copy: 'Malawi’s textbooks, past papers and revision guides, free to read in one place.',
    features: ['Textbooks for Form 1 to 4', 'MANEB past papers', 'Read online or save for later'],
    img: '/projects/find-mabuku.webp',
    url: 'https://findmabuku.online',
    overview:
      'Find Mabuku brings textbooks, past papers, syllabi and revision guides together, so learners can search by subject or form and start reading straight away.',
    highlights: [
      { title: 'Easy to search', copy: 'Look up a subject, form or title and open the book in the browser.' },
      { title: 'Past papers included', copy: 'MANEB papers sit next to the books learners use to revise.' },
      { title: 'Study offline', copy: 'Save books and keep reading when there is no internet.' },
    ],
  },
  {
    slug: 'sauti',
    name: 'Sauti',
    tag: 'MUSIC',
    status: 'Preview',
    copy: 'Helps independent artists in Malawi get their music ready for release.',
    features: ['Release details and artwork', 'Singles, EPs and albums', 'For solo artists and groups'],
    img: '/projects/sauti.webp',
    url: 'https://sauti-alpha.vercel.app',
    overview:
      'Sauti gives artists and their managers one place to prepare a release: the song details, the credits and the artwork. It is a preview today, and music delivery comes next.',
    highlights: [
      { title: 'Prepare first', copy: 'Draft the release and check the credits before paying for anything.' },
      { title: 'Room for a team', copy: 'Planned for solo artists, bands and the managers who work with them.' },
      { title: 'Local payments', copy: 'Plans are priced in kwacha and designed for Airtel Money, TNM Mpamba and cards.' },
    ],
  },
];

export const getProject = (slug: string | undefined) => projects.find((project) => project.slug === slug);
export const projectPath = (slug: string) => `/projects/${slug}`;
