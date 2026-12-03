export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  /** H1 / SEO-oriented title */
  title: string;
  metaDescription: string;
  tagline: string;
  summary: string;
  image: string;
  intro: string[];
  includesTitle: string;
  includes: { title: string; body?: string }[];
  helpsWithTitle: string;
  helpsWith: string[];
  sections?: { title: string; body?: string; items: string[] }[];
  note?: string;
  faqs: Faq[];
  oldPaths: string[];
};

export const services: Service[] = [
  {
    slug: "chiropractic-care",
    name: "Chiropractic Care",
    title: "Chiropractic Care in Phoenix & the East Valley",
    metaDescription:
      "Individualized chiropractic care for back pain, neck pain, sciatica, headaches and joint pain at 9 AFC clinics across the Phoenix metro. Most insurance accepted.",
    tagline: "Move better. Hurt less.",
    summary:
      "Adjustments and manual therapy for back, neck and joint pain, guided by a full evaluation of your spine, joints and history.",
    image: "/photos/chiro-adjustment.jpg",
    intro: [
      "We provide individualized chiropractic care for patients experiencing back pain, neck pain, joint discomfort, mobility limitations, and other musculoskeletal concerns. Our chiropractors evaluate your symptoms, health history, and goals to determine which care options are appropriate for you.",
      "Chiropractic care focuses on the relationship between the spine, joints, muscles, and musculoskeletal function. Depending on your condition, care may help address discomfort, stiffness, and restricted movement — and when it's clinically appropriate, we pair it with physical medicine and rehabilitation.",
    ],
    includesTitle: "Techniques we use",
    includes: [
      { title: "Chiropractic adjustments", body: "Controlled techniques used to address joint mobility and musculoskeletal function." },
      { title: "Manual therapy", body: "Hands-on approaches for muscle tension, stiffness, and restricted movement." },
      { title: "Physical rehabilitation", body: "Therapeutic exercise to build strength, flexibility, stability, and functional movement." },
      { title: "Integrated physical medicine", body: "Additional services considered based on your clinical findings and needs." },
    ],
    helpsWithTitle: "Often considered for",
    helpsWith: [
      "Back pain and lower back pain",
      "Neck pain and stiffness",
      "Sciatica and radiating leg pain",
      "Headaches tied to the neck and shoulders",
      "Shoulder, hip, knee and other joint pain",
      "Whiplash and accident-related injuries",
      "Sports strains and injuries",
      "Postural concerns and restricted mobility",
    ],
    sections: [
      {
        title: "Why patients choose AFC",
        items: [
          "Care plans built around your history, exam and goals",
          "Chiropractic, rehab and medical providers under one roof",
          "A focus on how you move and function, not just pain",
          "An experienced team of chiropractors and medical providers",
          "Nine clinics across the Valley",
          "Insurance verified and costs explained before you commit",
        ],
      },
    ],
    faqs: [
      {
        q: "What conditions can chiropractic care help with?",
        a: "Chiropractic care is used for a wide variety of conditions beyond back and neck pain. Many patients find relief from headaches, sciatica, joint stiffness, whiplash, and posture-related issues.",
      },
      {
        q: "How does chiropractic care differ from physical rehabilitation?",
        a: "Chiropractic care emphasizes spinal and joint adjustments, while physical rehabilitation focuses on strengthening, mobility, and exercise. At AFC we combine both into one integrated plan for alignment, recovery, and long-term stability.",
      },
      {
        q: "Do I need a referral to see a chiropractor?",
        a: "In most cases, no. If you're being treated for a specific medical condition, your primary physician may recommend integrating chiropractic care into your overall plan.",
      },
    ],
    oldPaths: ["/chiropractic-care.html"],
  },
  {
    slug: "physical-rehabilitation",
    name: "Physical Rehabilitation",
    title: "Physical Rehabilitation & Therapeutic Modalities",
    metaDescription:
      "Non-invasive, drug-free rehabilitation at AFC: e-stim, ultrasound, manual therapy, neuromuscular re-education and guided exercise for pain and mobility.",
    tagline: "Heal, move & thrive.",
    summary:
      "Targeted therapies and guided exercise that rebuild strength and mobility, woven into your chiropractic and medical care.",
    image: "/photos/rehab-exercise.jpg",
    intro: [
      "Our integrated team offers therapeutic rehabilitation as part of a comprehensive, non-invasive approach to pain relief and functional wellness — whether you're recovering from a soft tissue injury, managing chronic pain, or working to improve mobility.",
      "We believe in treating the root cause of pain, not just the symptoms. After a thorough evaluation, your providers incorporate targeted therapies that promote healing, restore mobility, and support your overall plan.",
    ],
    includesTitle: "Our rehabilitation modalities",
    includes: [
      { title: "Electrical stimulation (E-Stim)", body: "Helps reduce inflammation and pain while encouraging muscle activation." },
      { title: "Therapeutic ultrasound", body: "Deep sound-wave therapy that promotes tissue healing and eases stiffness." },
      { title: "Cryotherapy & thermotherapy", body: "Cold and heat therapies to support injury recovery and pain relief." },
      { title: "Manual therapy", body: "Hands-on care to release tension, increase circulation, and improve range of motion." },
      { title: "Therapeutic exercise", body: "Gentle, guided movement to support stability and flexibility." },
      { title: "Neuromuscular re-education", body: "Retrains muscles and nerves for better coordination and function." },
    ],
    helpsWithTitle: "Conditions we commonly support",
    helpsWith: [
      "Back and neck pain",
      "Sciatica",
      "Shoulder, knee and hip dysfunction",
      "Headaches and migraines",
      "Muscle tension or spasms",
      "TMJ dysfunction",
      "Tendonitis and bursitis",
      "Nerve irritation",
    ],
    note: "We do not provide post-surgical or fracture rehabilitation.",
    sections: [
      {
        title: "What to expect at your first visit",
        body: "We start with a full evaluation: your history, symptoms, how you move, and what you want to get back to. From there your provider explains the findings and builds a plan that can combine rehab with chiropractic and medical care.",
        items: [
          "A conversation about your history and goals",
          "A hands-on movement and function assessment",
          "A clear plan with the modalities that fit your condition",
          "Exercises you can keep doing at home",
        ],
      },
      {
        title: "Why rehab at AFC",
        items: [
          "Rehab, chiropractic and medical care in one integrated plan",
          "Experienced providers who coordinate with each other",
          "Plans customized to your condition and pace",
          "A comfortable, unhurried clinic environment",
          "Most major insurance plans accepted",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I expect from rehabilitation at AFC?",
        a: "Rehabilitation is part of a personalized, integrated plan. Care begins with a thorough evaluation, followed by guided exercises, stretching, and therapeutic modalities tailored to your condition — often combined with chiropractic and medical care.",
      },
      {
        q: "How is rehabilitation at AFC different from other clinics?",
        a: "Your rehab isn't a standalone program. It's coordinated with chiropractic and medical care, so everyone working on your recovery is following the same plan.",
      },
      {
        q: "How does rehab help prevent future injuries?",
        a: "Beyond easing pain, rehab rebuilds the strength, stability and movement patterns that protect you, which lowers the chance of the same problem coming back.",
      },
    ],
    oldPaths: ["/physical-rehabilitation.html"],
  },
  {
    slug: "medical-modalities",
    name: "Medical Modalities",
    title: "Medical Modalities & Physical Medicine",
    metaDescription:
      "Physical medicine and non-surgical medical modalities at AFC — electrical stimulation, ultrasound, guided rehab — to reduce pain and restore function.",
    tagline: "The best of both worlds.",
    summary:
      "Physical medicine delivered by our medical providers and chiropractors together — so you can avoid surgery wherever possible.",
    image: "/photos/modalities.jpg",
    intro: [
      "We offer a range of physical medicine modalities and therapeutic procedures to ease physical conditions and begin the process of injury rehabilitation. With medical, chiropractic, and physical medicine services in one place, we've helped many patients avoid surgery and other difficult treatments.",
      "Physical medicine uses physical means — stretching, exercise, and specialized equipment — for the prevention and treatment of chronic pain and injuries. As an integrated practice we combine holistic and conventional methods.",
    ],
    includesTitle: "What we treat with physical medicine",
    includes: [
      { title: "Accident-related treatment" },
      { title: "Chiropractic care" },
      { title: "Cleanse and detox" },
      { title: "Headache, sinus and migraine relief" },
      { title: "TMJ treatment" },
      { title: "Trigger point therapy" },
      { title: "Sports medicine" },
    ],
    helpsWithTitle: "Conditions it can help",
    helpsWith: [
      "Allergies",
      "Arthritis pain",
      "Back and neck pain",
      "Foot and ankle pain",
      "Hand and wrist pain",
      "Headaches",
      "Hip, knee and leg pain",
      "Sciatica",
      "Shoulder pain",
      "Sleep disorders",
      "Tennis elbow",
    ],
    sections: [
      {
        title: "What is physical medicine?",
        body: "Physical medicine treats pain and injury with physical means such as movement, manual therapy and specialized equipment, rather than surgery or long-term medication. It draws on chiropractic, rehabilitation and medical care, which is exactly how AFC is set up.",
        items: [
          "Electrical stimulation",
          "Therapeutic ultrasound",
          "Hot and cold therapy",
          "Stretching and guided exercise",
          "Manual and soft tissue therapy",
        ],
      },
    ],
    faqs: [
      {
        q: "What are medical modalities?",
        a: "Medical modalities are non-surgical, therapeutic treatments used to reduce pain, improve mobility, and support healing — such as electrical stimulation, ultrasound, stretching, and guided rehabilitation exercises.",
      },
      {
        q: "How are medical modalities different from chiropractic adjustments?",
        a: "Adjustments focus on aligning the spine and joints, while medical modalities target muscles, soft tissue, and nerve function. At AFC they're often combined into one comprehensive plan.",
      },
      {
        q: "Are medical modalities safe?",
        a: "Yes — they're widely used as safe, non-invasive treatments for pain relief and rehabilitation, and a great option for patients looking to avoid surgery or long-term medication.",
      },
      {
        q: "What conditions can medical modalities help treat?",
        a: "They're commonly used for back and neck pain, joint pain, sciatica, headaches, muscle strains and sports injuries, usually alongside chiropractic care and rehab.",
      },
    ],
    oldPaths: ["/medical-modalities.html"],
  },
  {
    slug: "sports-medicine",
    name: "Sports Medicine",
    title: "Sports Medicine & Sports Injury Care",
    metaDescription:
      "Non-surgical sports injury care for athletes, weekend warriors and active professionals. Chiropractic, rehab and soft tissue therapy across the Phoenix metro.",
    tagline: "Back in the game, safely.",
    summary:
      "Conservative, non-surgical care for strains, sprains and overuse injuries — for athletes and anyone who moves for a living.",
    image: "/photos/sports-medicine.jpg",
    intro: [
      "Our sports medicine services help active people recover from injuries, reduce pain, and return to movement safely — without unnecessary surgery or long-term medication.",
      "It isn't just for competitive athletes. We work with weekend warriors, youth and adult athletes, people with physically demanding careers, and anyone whose active life puts stress on their joints and muscles.",
    ],
    includesTitle: "Your care plan may include",
    includes: [
      { title: "Chiropractic care", body: "To restore joint motion and alignment." },
      { title: "Physical rehabilitation", body: "To improve strength, mobility, and stability." },
      { title: "Soft tissue therapies", body: "To reduce muscle tension and inflammation." },
      { title: "Targeted exercise programs", body: "Focused on recovery and injury prevention." },
      { title: "Movement guidance", body: "Lifestyle and movement coaching to support long-term healing." },
    ],
    helpsWithTitle: "Injuries we commonly treat",
    helpsWith: [
      "Shoulder, knee, hip and ankle injuries",
      "Muscle strains and ligament sprains",
      "Tendon and overuse injuries",
      "Activity-related neck and back pain",
      "Joint instability or reduced range of motion",
      "Recurring inflammation, stiffness or pain",
    ],
    sections: [
      {
        title: "Who we help",
        items: [
          "Recreational and weekend athletes",
          "Youth and adult competitive athletes",
          "People with physically demanding jobs",
          "Work-related overuse injuries",
          "Anyone with an active lifestyle",
        ],
      },
      {
        title: "When to see a sports medicine provider",
        items: [
          "Pain that lasts more than a few days after activity",
          "Swelling, stiffness or reduced range of motion",
          "A joint that feels unstable or gives way",
          "Pain that keeps coming back with the same activity",
          "You want to return to sport safely after an injury",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to be an athlete to see a sports medicine provider?",
        a: "No. Sports medicine at AFC is for anyone with an active lifestyle or activity-related injury — recreational exercisers, physical workers, and people injured in daily movement.",
      },
      {
        q: "Do you offer non-surgical treatment for sports injuries?",
        a: "Yes. We focus on conservative, non-surgical options whenever appropriate, including chiropractic treatment, rehabilitation exercises, and soft tissue therapies.",
      },
      {
        q: "What if I'm not sure my injury is sports-related?",
        a: "That's fine. Our providers evaluate any activity-related pain or injury and recommend the right care, whatever caused it.",
      },
    ],
    oldPaths: ["/sports-medicine.html"],
  },
  {
    slug: "accident-injury",
    name: "Accident & Injury",
    title: "Car Accident & Personal Injury Care",
    metaDescription:
      "Injured in a car accident? AFC evaluates whiplash and soft-tissue injuries early, documents them properly, and coordinates personal injury care across 9 Arizona clinics.",
    tagline: "After the accident, a team you can trust.",
    summary:
      "Early evaluation, proper documentation and non-surgical recovery for whiplash and accident injuries — including personal injury cases.",
    image: "/photos/accident-injury.jpg",
    intro: [
      "We understand the challenges that follow an accident. Our team guides you through recovery, providing expert care and support for accident injuries and personal injury claims.",
      "Our chiropractors and medical providers are experienced in accident injury care, providing comprehensive exams, diagnostic imaging, and natural treatments for joint, tissue, and whiplash injuries.",
    ],
    includesTitle: "How we help",
    includes: [
      { title: "Early injury evaluation", body: "Whiplash and soft-tissue injuries often take days to show symptoms." },
      { title: "Accident injury chiropractic", body: "Designed for the specific strain patterns of collisions." },
      { title: "Physical rehabilitation", body: "Tailored programs to rebuild strength, flexibility, and function." },
      { title: "Documentation & coordination", body: "Proper injury documentation and coordination with your personal injury case." },
    ],
    helpsWithTitle: "Common accident injuries",
    helpsWith: [
      "Whiplash",
      "Neck and upper back pain",
      "Low back pain",
      "Headaches after a collision",
      "Soft tissue injuries",
      "Joint injuries",
    ],
    sections: [
      {
        title: "Attorney and doctor referrals",
        body: "We accept personal injury patients referred by attorneys and by other doctors' offices, and we coordinate records and communication with your legal and insurance team so you can focus on recovering.",
        items: [
          "Specialized care for accident and personal injury patients",
          "Comprehensive treatment plans with clear documentation",
          "Coordination with attorneys and insurance",
          "Chiropractors, medical providers and imaging in one place",
        ],
      },
    ],
    faqs: [
      {
        q: "What should I do after a car accident before symptoms start?",
        a: "Get evaluated as soon as possible, even if you don't feel pain yet. Whiplash, soft tissue and joint injuries often take days to develop symptoms. We evaluate early, build a plan, and help prevent long-term pain.",
      },
      {
        q: "Do you treat personal injury and car accident patients?",
        a: "Yes. We guide patients through treatment, provide proper injury documentation, and coordinate care related to personal injury cases so you can focus on recovering.",
      },
      {
        q: "How soon should I start treatment after a car accident?",
        a: "As soon as possible. Early treatment helps reduce inflammation, prevent stiffness, improve healing, and document injuries properly — and can help prevent chronic pain.",
      },
    ],
    oldPaths: ["/accident--injury.html", "/pi--accident-referral.html"],
  },
  {
    slug: "trigger-point-therapy",
    name: "Trigger Point Therapy",
    title: "Trigger Point Therapy & Injections",
    metaDescription:
      "Trigger point therapy and trigger point injections at AFC to release muscle knots, ease referred pain, and restore mobility in the neck, back, shoulders and hips.",
    tagline: "Release the knot. Lose the pain.",
    summary:
      "Manual release, electrotherapy and medically administered trigger point injections for stubborn muscle knots and referred pain.",
    image: "/photos/trigger-point.jpg",
    intro: [
      "Trigger points are hypersensitive areas within muscles that cause localized pain, stiffness, and referred pain. They often develop from overuse, injury, or stress — and can lead to chronic discomfort and reduced range of motion if left untreated.",
      "Our team takes a holistic approach, addressing the root cause of your pain. Depending on location and severity, we use therapeutic massage, trigger point injections, or both.",
    ],
    includesTitle: "Our approach",
    includes: [
      { title: "Manual therapy", body: "Myofascial release, deep tissue massage, and stretching to release trigger points." },
      { title: "Electrotherapy", body: "Electrical muscle stimulation or ultrasound to reduce inflammation and boost circulation." },
      { title: "Trigger point injections", body: "Administered by a qualified medical provider for persistent muscle pain." },
      { title: "Exercise rehabilitation", body: "Personalized programs to prevent trigger points from returning." },
    ],
    helpsWithTitle: "Can help with",
    helpsWith: [
      "Back pain",
      "Neck pain",
      "Shoulder pain",
      "Muscle spasms",
      "Tension headaches",
      "Chronic muscle tightness",
    ],
    sections: [
      {
        title: "What are trigger points?",
        body: "Trigger points are tight, irritable knots in a muscle. They hurt where they are, and they often send pain somewhere else: a knot in the upper back can show up as a headache, and one in the hip can feel like sciatica.",
        items: [
          "Often caused by overuse, injury, posture or stress",
          "Can limit range of motion and cause weakness",
          "Respond well to manual release and targeted injections",
          "Can come back without corrective exercise",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you offer trigger point injections?",
        a: "Yes. Trigger point injections are part of our medical treatment options, designed to relax tight muscle knots, reduce pain, and improve mobility — often for pain that hasn't responded to other treatment.",
      },
      {
        q: "Are trigger point injections safe?",
        a: "They're generally safe when performed by a qualified medical provider, and are minimally invasive with little to no downtime.",
      },
      {
        q: "How do I know if I need trigger point therapy?",
        a: "If you have persistent muscle tightness, tender knots, or pain that limits movement, you may benefit. Your provider will evaluate and recommend the best option.",
      },
      {
        q: "What is trigger point therapy and how does it work?",
        a: "It releases tight knots in the muscle with hands-on pressure, stretching, electrotherapy or injections, which restores blood flow and lets the muscle relax.",
      },
    ],
    oldPaths: ["/trigger-point.html"],
  },
  {
    slug: "allergy-testing",
    name: "Allergy Testing",
    title: "Allergy Testing & Immunotherapy",
    metaDescription:
      "Environmental and food allergy testing with same-day results, plus provider-guided immunotherapy for long-term relief at AFC clinics in Arizona.",
    tagline: "Find your triggers. Get real relief.",
    summary:
      "Environmental and food allergy testing, results reviewed with you the same day, and provider-guided immunotherapy.",
    image: "/photos/allergy-testing.jpg",
    intro: [
      "Allergy testing can reveal the environmental and food triggers behind congestion, digestive discomfort, chronic inflammation, and musculoskeletal sensitivity — so you can make meaningful changes instead of guessing.",
      "For patients who want more than short-term symptom control, our providers offer immunotherapy: small, measured doses of identified allergens over time, helping your immune system become less reactive.",
    ],
    includesTitle: "What we offer",
    includes: [
      { title: "Seasonal & environmental testing", body: "Pollen, mold, dust mites, pet dander and more." },
      { title: "Food allergy & sensitivity testing", body: "Identify foods behind delayed digestive or inflammatory symptoms." },
      { title: "Same-day results", body: "Most results are reviewed with you by your provider the same day." },
      { title: "Provider-guided immunotherapy", body: "Personalized, monitored treatment for long-term relief." },
    ],
    helpsWithTitle: "Why get tested",
    helpsWith: [
      "Reduce chronic inflammation",
      "Improve digestive comfort",
      "Pinpoint triggers for headaches, congestion or fatigue",
      "Inform a personalized wellness plan",
    ],
    sections: [
      {
        title: "What to expect",
        items: [
          "A quick, minimally uncomfortable skin test",
          "Results reviewed with your provider, usually the same day",
          "A clear plan: avoidance, treatment or immunotherapy",
        ],
      },
      {
        title: "Immunotherapy for long-term relief",
        body: "Immunotherapy exposes your immune system to small, measured amounts of the allergens you react to, increasing over time so your body becomes less reactive.",
        items: [
          "Controlled, gradual exposure",
          "Aimed at long-term relief, not just symptom control",
          "Personalized to your test results",
          "Guided and monitored by a medical provider",
        ],
      },
    ],
    faqs: [
      {
        q: "How quickly will I know my results?",
        a: "Most allergy testing results are available the same day and reviewed with you by your provider.",
      },
      {
        q: "What is immunotherapy?",
        a: "A treatment that helps your body gradually become less sensitive to allergens through controlled exposure, customized to your test results and monitored by a licensed medical provider.",
      },
      {
        q: "Is allergy testing painful?",
        a: "Most patients find it only mildly uncomfortable. The skin test uses tiny pricks just under the surface of the skin.",
      },
      {
        q: "Can allergy testing help with digestive issues?",
        a: "It can. Food sensitivity testing can point to foods that may be behind bloating, discomfort or inflammation.",
      },
    ],
    oldPaths: ["/allergy-testing-solutions.html", "/allergy-testing--solutions.html"],
  },
  {
    slug: "nutrition-detox",
    name: "Nutrition & Detox",
    title: "Nutrition, Supplementation & Detox Support",
    metaDescription:
      "Medically guided nutrition, supplementation and at-home detox programs based on blood work analysis — no juice cleanses, no guesswork.",
    tagline: "Guided by labs, not fads.",
    summary:
      "Blood-work-guided nutrition, supplementation and safe, provider-supervised at-home detox programs.",
    image: "/photos/nutrition.jpg",
    intro: [
      "We offer medically guided nutrition and metabolic support as part of a comprehensive healthcare approach. Instead of generic diet plans or unsupervised cleanses, our providers use blood work analysis, personalized supplementation, and at-home programs.",
      "Patients dealing with fatigue, inflammation, sluggish digestion, weight management challenges, or chronic health concerns may benefit from individualized nutrition and detox support integrated into their overall care.",
    ],
    includesTitle: "Our approach may include",
    includes: [
      { title: "Comprehensive blood work analysis", body: "To identify nutritional deficiencies or imbalances." },
      { title: "Personalized supplementation", body: "Protocols guided by a medical provider." },
      { title: "Medically guided at-home detox", body: "Personalized to your labs, history and goals." },
      { title: "Lifestyle & nutrition guidance", body: "Including stress management and hydration." },
    ],
    helpsWithTitle: "Patients we often help",
    helpsWith: ["Fatigue and low energy", "Inflammation", "Sluggish digestion", "Weight management challenges", "Metabolic stress"],
    note: "We do not offer extreme juice-only cleanses or unsupervised programs.",
    sections: [
      {
        title: "Personalized nutrition & supplementation",
        body: "Recommendations are tailored to you and built into your overall care plan, not a one-size-fits-all diet.",
        items: [
          "Blood work analysis to find deficiencies or imbalances",
          "Supplement protocols guided by a medical provider",
          "Practical lifestyle and nutrition guidance",
          "Support for metabolism, inflammation and energy",
        ],
      },
      {
        title: "Detox & metabolic support programs",
        body: "Our at-home programs are completed under the guidance of an AFC medical provider and personalized to your labs, health history and goals.",
        items: [
          "A structured, medically guided at-home detox",
          "Nutritional support throughout the program",
          "A focus on lowering inflammation and supporting metabolism",
          "Guidance on stress, sleep and hydration",
        ],
      },
      {
        title: "A whole-body approach",
        items: [
          "Clinical evaluation and lab results",
          "Your existing conditions and lifestyle",
          "Personalized nutrition, supplementation and detox",
          "Integrated with pain management and physical rehab",
        ],
      },
    ],
    faqs: [
      {
        q: "Are your detox programs safe to do at home?",
        a: "Yes. All detox and metabolic programs are guided by a medical provider and customized based on your labs, health history, and goals.",
      },
      {
        q: "Do I need a referral to start a nutrition or detox program?",
        a: "No, a referral is typically not needed. Our providers evaluate your needs and guide you from there.",
      },
      {
        q: "Can AFC support my nutrition and weight management goals?",
        a: "Yes. Nutrition and metabolic support often go hand in hand with weight management, and both can be part of the same plan.",
      },
    ],
    oldPaths: ["/nutrition-detox.html"],
  },
  {
    slug: "weight-management",
    name: "Weight Management",
    title: "Weight Management Support",
    metaDescription:
      "Weight management support built on pain relief, mobility and lifestyle guidance — part of AFC's integrated chiropractic and physical medicine care.",
    tagline: "Feel better. Move more. Keep it off.",
    summary:
      "Address the pain and mobility limits that make weight management hard, with medical and lifestyle guidance alongside.",
    image: "/photos/weight-management.jpg",
    intro: [
      "A healthy weight plays an important role in joint health, mobility, inflammation, and energy. We support weight management as part of a comprehensive chiropractic and physical medicine approach — not as a standalone rapid weight loss program.",
      "By improving mobility, joint function, and pain, many patients find it easier to stay active and maintain healthier routines.",
    ],
    includesTitle: "Guidance may cover",
    includes: [
      { title: "Pain management & injury recovery" },
      { title: "Improving mobility and physical function" },
      { title: "Activity and movement recommendations" },
      { title: "Lifestyle and wellness education" },
      { title: "Nutrition or supplement guidance when appropriate" },
    ],
    helpsWithTitle: "What makes it different",
    helpsWith: [
      "Functional improvement over quick fixes",
      "Pain reduction to support consistent movement",
      "Long-term lifestyle sustainability",
      "Individualized care based on your health",
    ],
    sections: [
      {
        title: "How we support weight management",
        body: "Pain and limited mobility make it hard to stay active. We address what's holding you back so healthy routines become realistic.",
        items: [
          "Chronic pain and joint limits",
          "Reduced mobility",
          "Inflammation and musculoskeletal dysfunction",
          "Hormonal imbalance and metabolic stress",
          "Sleep, stress and lifestyle factors",
        ],
      },
    ],
    faqs: [
      {
        q: "How does excess weight affect joint pain?",
        a: "Extra weight increases stress on the knees, hips, and lower back, which can lead to pain, inflammation, and faster joint degeneration. Even a small loss can reduce joint pressure and improve mobility.",
      },
      {
        q: "Can chiropractic care help with weight loss?",
        a: "It supports weight management by improving joint function, reducing pain, and restoring mobility — making it easier to stay active and consistent.",
      },
      {
        q: "Why is it hard to lose weight when you're in pain?",
        a: "Pain limits how much you can move, disrupts sleep and raises stress, all of which make weight harder to manage. Easing pain often makes everything else easier.",
      },
    ],
    oldPaths: ["/weight-loss.html"],
  },
  {
    slug: "laser-therapy",
    name: "Laser Therapy",
    title: "Advanced Laser Therapy with the Zimmer Opton Pro",
    metaDescription:
      "Non-invasive laser therapy with the Zimmer Opton Pro at AFC Desert Ridge, for sports injuries, joint pain, strains and soft tissue recovery.",
    tagline: "Advanced healing at Desert Ridge.",
    summary:
      "Targeted laser energy that helps reduce pain and inflammation and speed soft-tissue recovery. Available at Desert Ridge.",
    image: "/photos/laser-therapy.jpg",
    intro: [
      "At AFC Desert Ridge, we offer advanced healing technology with the Zimmer Opton Pro — a laser therapy system that uses targeted laser energy to penetrate injured or inflamed tissue and stimulate your body's natural healing response.",
      "Treatment is non-invasive, painless, and quick — many sessions can be completed during your regular appointment.",
    ],
    includesTitle: "Benefits of laser therapy",
    includes: [
      { title: "Reduce pain and inflammation" },
      { title: "Decrease swelling" },
      { title: "Faster healing of muscles, joints and soft tissue" },
      { title: "Improved circulation in injured areas" },
    ],
    helpsWithTitle: "Commonly used for",
    helpsWith: [
      "Sports injuries",
      "Muscle strains and ligament sprains",
      "Joint pain",
      "Chronic pain conditions",
      "Post-surgical recovery",
      "Soft tissue injuries",
    ],
    note: "Available exclusively at our Desert Ridge clinic.",
    sections: [
      {
        title: "Comfortable, non-invasive treatment",
        items: [
          "No needles, no incisions, no downtime",
          "A gentle warming sensation during treatment",
          "Sessions often fit into your regular appointment",
        ],
      },
    ],
    faqs: [
      {
        q: "Does laser therapy hurt?",
        a: "No. Laser therapy with the Zimmer Opton Pro is non-invasive, safe, and painless, and can usually be done during your regular appointment.",
      },
    ],
    oldPaths: ["/advanced-laser-therapy-with-the-zimmer-opton-pro.html"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
