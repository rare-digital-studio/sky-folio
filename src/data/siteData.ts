export const contact = {
  unit1Phone: '7331120919',
  unit2Phone: '8977508487',
};

export const whatsappBookingUrl = `https://api.whatsapp.com/send/?phone=91${contact.unit2Phone}&text=${encodeURIComponent("Hi, I'd like to book an appointment at Sky Dental.")}`;

export const images = {
  hero: 'https://static.wixstatic.com/media/8b7d2f_3d55d8e5b4a54d3e8e6c1b4e5a4e7a7f~mv2.jpg',
  clinic: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85',
  doctor: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=900&q=85',
  chair: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85',
  smile: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85',
  team: [
    '/team/doctor-1.png',
    '/team/doctor-3.jpeg',
    '/team/doctor-4.png',
    '/team/doctor-2.jpeg',
    '/team/doctor-5.png',
    '/team/doctor-5.png'
  ],
};

export type Treatment = [name: string, description: string, slug: string];

export const treatments: Treatment[] = [
  ['Root Canal Treatments','Comfortable root canal treatments focused on saving your natural teeth and relieving infection-related discomfort.','root-canal-treatments'],
  ['Re-Root Canal Treatments','Retreatment for previously treated teeth when persistent or recurring infection needs further care.','re-root-canal-treatments'],
  ['Crowns and Bridges','Restore damaged teeth or replace missing teeth with custom crowns and bridges.','crowns-and-bridges'],
  ['Endodontic Surgeries','Surgical endodontic care to address complex infections and help preserve natural teeth.','endodontic-surgeries'],
  ['Smile Makeovers','A personalized combination of cosmetic dental treatments to enhance your smile.','smile-makeovers'],
  ['Smile Designing','Plan a smile tailored to your facial features, preferences and dental needs.','smile-designing'],
  ['Dental Veneers','Custom veneers can improve the appearance of selected teeth, including their shape, color and spacing.','dental-veneers'],
  ['Teeth Whitening','Professional whitening options to brighten your smile safely and effectively.','teeth-whitening'],
  ['Dental Implants','Replace missing teeth with dental implants planned for a natural-looking smile and comfortable bite.','dental-implants'],
  ['Full Mouth Rehabilitation','Comprehensive restorative care to support dental function, comfort and appearance.','full-mouth-rehabilitation'],
  ['Dentures','Full and partial dentures to help restore your bite and smile when teeth are missing.','dentures'],
  ['Gum Surgeries','Surgical gum care to address periodontal needs and support oral health.','gum-surgeries'],
  ['Laser Treatments','Laser-assisted dental procedures used for selected treatments and patient needs.','laser-treatments'],
  ['Wisdom Teeth Removals','Assessment and removal of wisdom teeth when they cause pain, crowding or other concerns.','wisdom-teeth-removals'],
  ['Braces','Orthodontic treatment options to improve tooth alignment and bite.','braces'],
  ['Invisible Aligners','Clear removable aligners to help move teeth without traditional brackets and wires.','invisible-aligners'],
  ['Invisalign','Invisalign clear aligner treatment planned to suit your alignment goals and clinical needs.','invisalign'],
  ['Paediatric Dentistry','Gentle dental care for children, with a focus on prevention and healthy development.','paediatric-dentistry'],
  ['Dental Radiology and Diagnostics','Dental imaging and diagnostic assessments to help evaluate oral health and plan care.','dental-radiology-diagnostics'],
];

export const doctors = [
  ['Dr. Srikar Yallapragada','CMD, Invisalign Provider & Root Canal Specialist'],['Dr Sai Shreya','BDS, MDS, FAALT, Periodontist, Implantologist & Laser Specialist'],['Dr Bharghav Rayala','BDS, MDS\n Orthodontist & Dentofacial Orthopaedic Specialist'],['Dr. Preethi. K','Prosthodontist and Implantologist'], ['Dr. Divya Sree Kommineni','BDS, MDS (Pediatric & Preventive Dentistry)'],
  ['Musaid Sabeel', 'Prosthodontist and Implantologist']
];

export const reviews = [
  ['Syeda Madiha','Wisdom Tooth Extraction & Root Canal',"I recently underwent a wisdom tooth extraction and root canal treatment here, and I had a very positive experience. Dr. Shreya and Dr. Srikar explained the entire treatment process clearly and made me feel comfortable throughout. Both procedures were carried out professionally and with great care. The whole experience was smooth, and the pain was minimal. I truly appreciate their expertise and would highly recommend them to anyone seeking quality dental care."],
  ['Nandan Nani','Dental Treatment','I am so happy with my treatment! Dr. Shreya did an incredible job, and my lips issue have never looked or felt better. The results exceeded my expectations.'],
  ['Goutham','Invisalign',"Very happy with the result. Dr. Srikar was professional and reassuring throughout. Dr. Srikar explained the Invisalign alignment process in detail and was supportive throughout the process. Now my teeth are perfectly aligned. Thank you to Dr. Srikar sir."],
  ['Nik Rao','Root Canal Treatment','Very affordable, very patient doctors with highly experienced and equipment. Got my root canal done. Dr. Srikar is very patient and made my experience very pleasant.'],
  ['Eslavath Vijaya','Dental Treatment','Very reasonable charges, very patient doctor and nice ambience with painless treatment. Would strongly recommend this clinic to whoever are searching for genuine & non commercial dental clinics. Dr. Srikar & Dr. Shreya were very well equipped, knowledgeable and patient while treating me. Thank you for making my treatment painless and happy.'],
  ['Yogesh Agarwal','Wisdom Tooth Extraction & Root Canal',"I visited Sky Dental on my friend’s referral. I underwent for my wisdom tooth extraction and root canal treatment. The process was smooth and much painless than I thought. Thanks to Dr. Srikar and his team for consulting thoroughly and taking care of dental needs of me and family.\n\nIn fact, I have got both my parent’s dental treatment done with them. Must say their services are excellent, professional and cost is very reasonable."],
];

export const blogs = [
  ['Missing Teeth Treatment Options and Oral Health Impact in Hyderabad','Discover how missing teeth can affect chewing, speech, facial appearance, jawbone health and overall oral health. Explore implants, bridges and removable dentures.'],
  ['Dental Anxiety Explained: How to Overcome Fear of Visiting the Dentist','Learn what dental anxiety is, why people fear visiting the dentist and practical ways to make dental visits more comfortable.'],
  ['Dental Erosion: Causes, Signs, Prevention and Treatment for Enamel Loss','Understand how acidic foods and drinks weaken enamel, recognize early signs and learn how to protect your teeth from sensitivity.'],
  ['Diabetes and Oral Health: Common Dental Problems, Risks and Prevention Tips','Explore how diabetes can affect teeth and gums, increase gum disease risk and make regular dental check-ups especially important.']
];
