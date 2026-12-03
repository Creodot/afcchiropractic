import type { Faq } from "./services";

/** Display order of the groups on /conditions. */
export const conditionGroups = ["Back, Neck & Spine", "Joints & Mobility", "Chronic & Neurological", "Whole-Body Health"] as const;

export type Condition = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  group: (typeof conditionGroups)[number];
  summary: string;
  intro: string[];
  symptoms: string[];
  causes: string[];
  treatments: string[]; // service slugs
  faqs: Faq[];
  oldPath: string;
};

export const conditions: Condition[] = [
  {
    slug: "back-pain",
    name: "Back Pain",
    title: "Back Pain Treatment in Phoenix & the East Valley",
    metaDescription:
      "Find the cause of your back pain. AFC's chiropractors and medical providers evaluate and treat low back pain, sciatica and stiffness without surgery.",
    group: "Back, Neck & Spine",
    summary: "From occasional stiffness to pain that runs your day — we find what's driving it.",
    intro: [
      "Back pain can range from occasional soreness to persistent pain that affects how you work, sleep, exercise, and move. It can develop from an injury, repetitive stress, changes in the spine, muscle or joint dysfunction, or conditions affecting discs and nerves.",
      "We take a comprehensive approach rather than treating every case the same way. Our medical, chiropractic, and rehabilitative providers evaluate your symptoms, physical function, and contributing factors to understand what's causing your pain.",
    ],
    symptoms: [
      "Dull, aching, or persistent pain",
      "Sharp or shooting pain",
      "Pain traveling into the buttocks, hips or legs",
      "Stiffness or reduced range of motion",
      "Muscle tightness or spasms",
      "Difficulty standing, walking, or bending",
      "Numbness or tingling",
    ],
    causes: [
      "Muscle or ligament strain",
      "Poor posture or prolonged sitting",
      "Repetitive movements or job demands",
      "Improper lifting or overexertion",
      "Disc or nerve irritation",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities", "trigger-point-therapy"],
    faqs: [
      {
        q: "When is back pain worth getting evaluated?",
        a: "If pain lingers, keeps coming back, travels into your buttock or leg, or comes with numbness or tingling, a thorough evaluation can help identify the cause and the right next step.",
      },
    ],
    oldPath: "/back-pain.html",
  },
  {
    slug: "neck-pain",
    name: "Neck Pain",
    title: "Neck Pain & Neck Injury Treatment",
    metaDescription:
      "Neck pain, stiffness or pain into the shoulders? AFC evaluates joints, muscles and nerves to restore comfortable movement — 9 Valley locations.",
    group: "Back, Neck & Spine",
    summary: "Stiffness, tension, or pain into your shoulders and arms after hours at a screen or an injury.",
    intro: [
      "Neck pain affects turning your head, working at a computer, driving, and sleeping. Whether it's stiffness, muscle tension, pain into your shoulders, or discomfort after an injury, finding the underlying cause is the first step toward relief.",
      "Our providers evaluate the joints, muscles, tendons, ligaments, and nerves of the neck, then combine medical evaluation, chiropractic care, and rehabilitation to improve mobility.",
    ],
    symptoms: [
      "Aching or stiffness in the neck",
      "Difficulty turning your head",
      "Pain into the shoulders or upper back",
      "Headaches at the base of the skull",
      "Pain after prolonged computer use",
      "Tingling, numbness or weakness in the arms",
    ],
    causes: ["Muscle or ligament strain", "Poor posture or screen time", "Sleeping position", "Whiplash or other injury", "Joint or disc changes"],
    treatments: ["chiropractic-care", "physical-rehabilitation", "trigger-point-therapy", "medical-modalities"],
    faqs: [
      {
        q: "What does it mean if my neck pain travels into my arm?",
        a: "Pain limited to the neck often involves muscles or joints, while symptoms extending into the arm may indicate nerve irritation. A thorough evaluation helps determine which structures are involved.",
      },
    ],
    oldPath: "/neck-pain--injuries.html",
  },
  {
    slug: "whiplash",
    name: "Whiplash",
    title: "Whiplash Treatment After a Car Accident",
    metaDescription:
      "Whiplash symptoms can take days to appear. AFC evaluates and treats whiplash early with chiropractic care and rehabilitation, and documents injuries for PI cases.",
    group: "Back, Neck & Spine",
    summary: "Symptoms can show up hours or days after a collision. Early evaluation matters.",
    intro: [
      "Whiplash is a neck injury caused by the head moving suddenly forward and backward. It commonly happens in vehicle collisions but can also result from sports, falls, or other impacts.",
      "We evaluate the muscles, ligaments, joints, discs, and nerves involved, then support recovery with medical evaluation, chiropractic care when indicated, and physical rehabilitation.",
    ],
    symptoms: [
      "Neck pain or stiffness",
      "Headaches near the base of the skull",
      "Shoulder and upper back pain",
      "Reduced range of motion",
      "Tingling or numbness in the arms",
      "Dizziness or difficulty concentrating",
    ],
    causes: ["Rear-end and other collisions", "Contact sports", "Falls", "Sudden impacts"],
    treatments: ["accident-injury", "chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "Should I be seen if I feel fine after an accident?",
        a: "Yes. Whiplash and soft tissue injuries often take days to develop symptoms. Early evaluation helps prevent long-term pain and documents injuries properly.",
      },
    ],
    oldPath: "/whiplash.html",
  },
  {
    slug: "sciatica",
    name: "Sciatica",
    title: "Sciatica Treatment & Relief",
    metaDescription:
      "Radiating pain from your low back down the leg? AFC evaluates sciatica and treats it with chiropractic care, rehabilitation and physical medicine.",
    group: "Back, Neck & Spine",
    summary: "Pain that shoots from your low back into your leg can make every day harder.",
    intro: [
      "Whether the cause is a herniated disc or nerve compression, sciatica can make daily activities difficult and painful. Pain that travels from the lower back into the buttock or leg is often associated with irritation of a spinal nerve.",
      "We evaluate what's irritating the nerve and build a non-surgical plan combining chiropractic care, rehabilitation, and physical medicine.",
    ],
    symptoms: ["Pain radiating down one leg", "Burning or electric sensations", "Numbness or tingling in the leg or foot", "Pain worse with sitting", "Leg weakness"],
    causes: ["Herniated or bulging disc", "Nerve compression", "Muscle tightness around the hip", "Postural and movement patterns"],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities"],
    faqs: [
      {
        q: "Can chiropractic care help sciatica?",
        a: "Chiropractic care is commonly considered for sciatica and radiating leg pain. The right approach depends on what's irritating the nerve, which your evaluation helps determine.",
      },
    ],
    oldPath: "/sciatica.html",
  },
  {
    slug: "headaches",
    name: "Headaches & Migraines",
    title: "Headache & Migraine Treatment",
    metaDescription:
      "Tension headaches, migraines and headaches from the neck. AFC builds personalized, non-surgical plans to reduce pain and identify triggers.",
    group: "Chronic & Neurological",
    summary: "Tension, cervicogenic and recurring headaches — find the trigger, not just the painkiller.",
    intro: [
      "Headaches make it hard to focus, work, or enjoy daily life. We provide personalized, non-surgical care to reduce pain, identify triggers, and help you get back to your routine.",
      "Headaches happen when nerves, blood vessels, or muscles in the head and neck become irritated or strained — often tied to stress, posture, or past injuries.",
    ],
    symptoms: ["Pressure or tightness around the head", "Pain starting at the neck", "Sensitivity to light or sound", "Recurring or daily headaches"],
    causes: [
      "Tension headaches",
      "Migraines",
      "Cervicogenic (neck-related) headaches",
      "Sinus headaches",
      "Medication-overuse headaches",
      "Poor posture or ergonomic strain",
    ],
    treatments: ["chiropractic-care", "trigger-point-therapy", "physical-rehabilitation", "allergy-testing"],
    faqs: [
      {
        q: "Can neck problems cause headaches?",
        a: "Yes. Cervicogenic headaches originate in the neck due to posture, joint dysfunction, or injury. Treating the neck can be a key part of relief.",
      },
    ],
    oldPath: "/headaches.html",
  },
  {
    slug: "knee-pain",
    name: "Knee Pain",
    title: "Knee Pain Treatment",
    metaDescription:
      "Knee pain on stairs, squatting or standing? AFC evaluates the joint, tendons and ligaments and restores comfortable movement without surgery.",
    group: "Joints & Mobility",
    summary: "Stairs, squats, long walks — get back to moving without the ache.",
    intro: [
      "Knee pain makes walking, standing, climbing stairs, and exercising harder. Whether it came on gradually or after an injury, understanding the cause is key to improving mobility.",
      "We evaluate the knee joint and the muscles, tendons, and ligaments around it, then use chiropractic care, rehabilitation, and other services when indicated.",
    ],
    symptoms: ["Pain on stairs or when squatting", "Stiffness after sitting", "Swelling or tenderness", "Popping, clicking or grinding", "Catching, locking or giving way"],
    causes: ["Repetitive stress", "Sudden injuries", "Joint degeneration", "Inflammation", "Strength and movement imbalances"],
    treatments: ["physical-rehabilitation", "chiropractic-care", "sports-medicine", "laser-therapy"],
    faqs: [
      {
        q: "Do I need surgery for knee pain?",
        a: "Many causes of knee pain respond to conservative, non-surgical care. Your evaluation determines what's involved and whether a referral is appropriate.",
      },
    ],
    oldPath: "/knee-pain.html",
  },
  {
    slug: "shoulder-pain",
    name: "Shoulder Pain",
    title: "Shoulder Pain Treatment & Relief",
    metaDescription:
      "Rotator cuff strain, impingement, bursitis or frozen shoulder. AFC builds non-surgical plans to restore pain-free reaching, lifting and sleep.",
    group: "Joints & Mobility",
    summary: "Reaching, lifting, even sleeping — the most mobile joint is also the most vulnerable.",
    intro: [
      "Shoulder pain can make simple movements like reaching, lifting, or sleeping difficult. Because the shoulder is one of the most mobile joints in the body, it's also one of the most vulnerable.",
      "We identify the root cause and create personalized, non-surgical treatment plans to help you heal.",
    ],
    symptoms: ["Pain lifting or reaching overhead", "Pain lying on the shoulder", "Stiffness and lost range of motion", "Weakness"],
    causes: ["Rotator cuff injuries", "Shoulder impingement", "Bursitis", "Arthritis", "Frozen shoulder", "Muscle strain or overuse"],
    treatments: ["chiropractic-care", "physical-rehabilitation", "trigger-point-therapy", "sports-medicine"],
    faqs: [
      {
        q: "What's the most common cause of shoulder pain?",
        a: "Rotator cuff irritation and impingement are common, but bursitis, arthritis, and overuse also play a role. An evaluation pinpoints which applies to you.",
      },
    ],
    oldPath: "/shoulder-pain.html",
  },
  {
    slug: "hip-pain",
    name: "Hip Pain",
    title: "Hip Pain Treatment",
    metaDescription:
      "Hip pain when walking, sitting or lying on your side? AFC evaluates the hip and low back together to find the real cause and restore movement.",
    group: "Joints & Mobility",
    summary: "Front, side or back of the hip — sometimes the source is actually your low back.",
    intro: [
      "Hip pain affects walking, standing, climbing stairs, sitting, and exercise. Pain in the groin may point to the joint itself, while pain on the outside may involve tendons or bursae — and sometimes it originates in the lower back.",
      "Our providers evaluate the joints, muscles, tendons, and ligaments to find what's causing your symptoms, then build a plan with medical evaluation, chiropractic care, and rehabilitation.",
    ],
    symptoms: ["Pain in the front, side or back of the hip", "Pain into the groin or thigh", "Pain lying on the affected side", "Stiffness putting on shoes and socks", "Limping"],
    causes: ["Joint changes and arthritis", "Tendon irritation", "Bursitis", "Muscle imbalance", "Referred pain from the low back"],
    treatments: ["physical-rehabilitation", "chiropractic-care", "medical-modalities"],
    faqs: [
      {
        q: "Can hip pain come from my back?",
        a: "Yes. Hip pain can originate from the lower back or nearby structures, which is why a thorough evaluation of both matters.",
      },
    ],
    oldPath: "/hip-pain.html",
  },
  {
    slug: "elbow-pain",
    name: "Elbow Pain",
    title: "Elbow Pain Treatment & Relief",
    metaDescription:
      "Tennis elbow, golfer's elbow, bursitis or pain when you grip and lift? AFC evaluates the joint, tendons and nerves and builds a plan to restore movement.",
    group: "Joints & Mobility",
    summary: "Pain on the outside or inside of the elbow when you grip, lift or carry — tennis elbow isn't just for tennis players.",
    intro: [
      "Elbow pain can affect everyday activities such as lifting, gripping, carrying objects, working, and exercising. Whether you experience pain on the outside of your elbow, discomfort on the inside of the joint, or stiffness that makes it difficult to straighten or bend your arm, identifying the underlying cause is an important first step toward relief.",
      "At AFC Physical Medicine & Chiropractic Centers, we take a comprehensive approach to elbow pain. Our providers evaluate the joints, muscles, tendons, ligaments, and nerves that contribute to elbow function to help identify what may be causing your symptoms.",
      "Through medical evaluation, chiropractic care, and physical rehabilitation, we aim to address contributing factors, improve mobility, and help you return to the activities that matter to you.",
    ],
    symptoms: [
      "Pain on the outside or inside of the elbow",
      "Aching or tenderness around the elbow joint",
      "Pain when gripping, lifting, or carrying objects",
      "Discomfort when bending or straightening the arm",
      "Stiffness or reduced range of motion",
      "Weakness in the arm, wrist, or hand",
      "Pain that worsens with repetitive arm or wrist movements",
      "Swelling or inflammation around the joint",
      "Burning, tingling, or numbness that may extend into the forearm or hand",
      "Difficulty performing everyday tasks that require gripping or lifting",
    ],
    causes: [
      "Repetitive gripping, lifting, or wrist movements",
      "Overuse from sports, exercise, or occupational activities",
      "Tendon irritation or degeneration",
      "Muscle strain or ligament injuries",
      "Direct impact or trauma to the elbow",
      "Joint inflammation or degenerative changes",
      "Reduced muscle strength or flexibility",
      "Nerve irritation or compression",
      "Previous elbow injuries or repetitive stress",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities"],
    faqs: [
      {
        q: "What causes elbow pain?",
        a: "Elbow pain can be caused by repetitive movements, overuse, sports injuries, tendon irritation, muscle strain, arthritis, or direct trauma. Activities involving repeated gripping, lifting, throwing, or wrist movement can place additional stress on the tissues surrounding the elbow.",
      },
      {
        q: "What is tennis elbow, and can it happen if I don't play tennis?",
        a: "Tennis elbow is irritation or degeneration involving the tendons that attach to the outside of the elbow. Despite its name, it can occur in anyone who performs repetitive gripping, lifting, typing, or other activities that place repeated stress on the forearm and elbow.",
      },
      {
        q: "Can chiropractic care help with elbow pain?",
        a: "Depending on the underlying cause, chiropractic care may help improve mobility in the elbow and surrounding joints and address contributing movement or musculoskeletal issues. Treatment may also include rehabilitation exercises designed to improve strength and function. Your provider will evaluate your condition before making a treatment recommendation.",
      },
      {
        q: "Why does my elbow pain keep coming back?",
        a: "Recurring elbow pain may be related to repetitive activities, inadequate recovery, weakness, altered movement patterns, or ongoing irritation of the surrounding muscles and tendons. Identifying the factors contributing to the problem can be an important part of reducing recurring symptoms.",
      },
    ],
    oldPath: "/elbow-pain.html",
  },
  {
    slug: "hand-wrist-pain",
    name: "Hand & Wrist Pain",
    title: "Hand and Wrist Pain Treatment & Relief",
    metaDescription:
      "Carpal tunnel, tendonitis or a weak grip making typing and lifting hard? AFC offers non-surgical hand and wrist care to reduce pain and restore function.",
    group: "Joints & Mobility",
    summary: "Typing, gripping, holding a cup — when the small joints hurt, everything gets harder.",
    intro: [
      "Hand and wrist pain can make even simple tasks—like typing, gripping, or holding objects—difficult and frustrating. If you’re searching for hand and wrist pain treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans to reduce pain, restore function, and help you get back to your daily activities.",
      "Hand and wrist pain occurs when the structures that support these joints become irritated, inflamed, or strained. Identifying the root cause is key to effective, long-term relief.",
      "At AFC, we use a multidisciplinary, non-surgical approach focused on restoring movement and reducing pain. Our goal is to reduce pain, restore function, and help you avoid unnecessary surgery whenever possible.",
    ],
    symptoms: [
      "Pain, tenderness, or swelling in the wrist or hand",
      "Tingling, numbness, or burning sensations",
      "Weak grip or difficulty holding objects",
      "Stiffness or reduced range of motion",
      "Pain that worsens with movement or repetitive use",
    ],
    causes: [
      "Carpal tunnel syndrome",
      "Tendonitis",
      "Sprains and strains",
      "Previous injuries",
      "Arthritis",
      "Nerve irritation or biomechanical issues",
      "Repetitive movements from typing, work tasks, sports, or hobbies",
      "Poor ergonomics or wrist positioning",
      "Weakness in the forearm and hand muscles",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "What causes hand and wrist pain?",
        a: "Hand and wrist pain can be caused by overuse, repetitive movements, injuries, tendon irritation, arthritis, nerve irritation, or joint dysfunction. Activities such as typing, lifting, gripping, or repetitive hand movements can place additional stress on the wrist and surrounding tissues.",
      },
      {
        q: "Can carpal tunnel syndrome cause hand and wrist pain?",
        a: "Yes. Carpal tunnel syndrome occurs when the median nerve is compressed as it passes through the wrist. It can cause pain, numbness, tingling, or weakness in the hand and fingers, particularly in the thumb, index, middle, and part of the ring finger. An evaluation can help determine whether nerve irritation may be contributing to your symptoms.",
      },
      {
        q: "Can chiropractic care help with hand or wrist pain?",
        a: "Depending on the cause of your symptoms, chiropractic care may help improve mobility in the wrist, hand, and surrounding joints while addressing contributing musculoskeletal factors. Your provider will evaluate your condition and make a treatment recommendation based on your individual needs.",
      },
      {
        q: "What is tendonitis in the wrist, and what causes it?",
        a: "Wrist tendonitis occurs when the tendons that connect muscles to the bones become irritated, often from repetitive movements, overuse, or strain. It may cause pain, tenderness, swelling, or discomfort with gripping and wrist movement. An evaluation can help determine whether tendon irritation or another condition may be contributing to your symptoms.",
      },
    ],
    oldPath: "/hand--wrist-pain.html",
  },
  {
    slug: "leg-pain",
    name: "Leg Pain",
    title: "Lower Leg Pain Treatment",
    metaDescription:
      "Shin splints, calf strain or pain between the knee and ankle? AFC finds whether it starts in the leg or your low back and treats it without surgery.",
    group: "Joints & Mobility",
    summary: "Shin or calf pain between the knee and ankle — sometimes the source is higher up, in your low back.",
    intro: [
      "Lower leg pain refers to discomfort or pain experienced in the area between the knee and ankle, which includes the shin (front of the lower leg) and the calf (back of the lower leg). Lower leg pain can result from various causes and may range from mild and temporary to chronic and debilitating.",
      "The treatment for lower leg pain depends on the underlying cause and severity of the condition. Early intervention can help prevent further damage and improve the chances of successful treatment.",
    ],
    symptoms: [
      "Pain or tenderness in the lower leg",
      "Swelling or redness in the affected area",
      "Stiffness and reduced range of motion in the ankle or knee joint",
      "Pain that worsens with weight-bearing or specific movements",
      "Weakness or difficulty walking",
      "Numbness or tingling sensation in the lower leg",
    ],
    causes: [
      "Shin splints",
      "Muscle strain or sprain",
      "Stress fracture",
      "Achilles tendinitis",
      "Overuse or repetitive movements",
      "Improperly fitting or unsupportive footwear",
      "Distance running or high-impact sports",
      "Muscle imbalances or weakness",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities"],
    faqs: [
      {
        q: "What causes leg pain?",
        a: "Leg pain can have many causes, including muscle strain, overuse, injuries, joint problems, nerve irritation, or changes in movement mechanics. Pain may originate in the leg itself or be related to the lower back, hip, knee, or ankle.",
      },
      {
        q: "Can back problems cause leg pain?",
        a: "Yes. Irritation or compression of nerves in the lower back can cause pain, numbness, tingling, or other sensations that travel into the buttock or leg. An evaluation can help determine whether your leg symptoms may be related to the spine or another musculoskeletal issue.",
      },
      {
        q: "Can chiropractic care help with leg pain?",
        a: "Depending on the source of your symptoms, chiropractic care may help address joint restrictions, mobility issues, and other musculoskeletal factors that may contribute to leg pain. Your provider will evaluate your symptoms and make a treatment recommendation based on your individual needs.",
      },
      {
        q: "Can sciatica cause pain in the leg?",
        a: "Yes. Sciatica occurs when the sciatic nerve is irritated or compressed, often in the lower back, and can cause pain that travels from the lower back or buttock into the leg. Symptoms may also include tingling, numbness, or weakness. An evaluation can help determine whether your leg pain may be related to sciatic nerve irritation.",
      },
    ],
    oldPath: "/leg-pain.html",
  },
  {
    slug: "ankle-pain",
    name: "Ankle Pain",
    title: "Ankle Pain & Injury Treatment",
    metaDescription:
      "Ankle sprain, Achilles pain or an ankle that keeps giving way? AFC evaluates ligaments, tendons and balance to restore strength and stability.",
    group: "Joints & Mobility",
    summary: "A rolled ankle, Achilles pain or an ankle that keeps giving way — rebuild strength and stability.",
    intro: [
      "Ankle pain can make everyday activities such as walking, standing, climbing stairs, and exercising difficult. Whether your symptoms began after rolling your ankle, developed gradually from repetitive activity, or are related to a chronic joint condition, identifying the underlying cause is essential to determining the right approach to care.",
      "At AFC Physical Medicine & Chiropractic Centers, we take a comprehensive approach to ankle pain and injury. Our providers evaluate the joints, ligaments, tendons, muscles, and surrounding structures to identify potential sources of discomfort and assess how your ankle is functioning. Through medical evaluation, chiropractic care, and physical rehabilitation, we focus on addressing contributing factors, restoring mobility, and improving strength and stability to support your recovery.",
    ],
    symptoms: [
      "Pain on the inside or outside of the ankle",
      "Pain at the back of the ankle or near the Achilles tendon",
      "Swelling, bruising, or tenderness",
      "Stiffness or reduced range of motion",
      "Pain when walking, running, or climbing stairs",
      "Difficulty bearing weight",
      "A feeling that the ankle is unstable or giving way",
      "Weakness or reduced balance",
      "Numbness, tingling, or burning sensations",
    ],
    causes: [
      "Ankle sprains and ligament injuries",
      "Tendon irritation or injury",
      "Repetitive stress from running, jumping, or prolonged standing",
      "Limited ankle mobility",
      "Muscle weakness or impaired balance",
      "Arthritis and degenerative joint changes",
      "Previous ankle injuries or chronic instability",
      "Improper footwear or altered movement mechanics",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities"],
    faqs: [
      {
        q: "What causes ankle pain?",
        a: "Ankle pain can result from sprains, overuse, tendon irritation, joint dysfunction, arthritis, muscle imbalances, or injuries. Repetitive activities and changes in activity level can also place additional stress on the ankle and surrounding tissues.",
      },
      {
        q: "When should I see a doctor or chiropractor for ankle pain?",
        a: "If ankle pain persists, keeps returning, affects your ability to walk or exercise, or develops after an injury, an evaluation may help determine what is contributing to your symptoms. Your provider can assess the ankle and surrounding joints and recommend appropriate next steps.",
      },
      {
        q: "Can chiropractic care help with ankle pain?",
        a: "Depending on the cause of your ankle pain, chiropractic care may help improve joint mobility, address restrictions in the surrounding joints, and support healthier movement. Your provider will evaluate your condition before making a treatment recommendation based on your individual needs.",
      },
      {
        q: "Why does my ankle still hurt after a sprain?",
        a: "An ankle can remain painful after a sprain if inflammation, reduced joint mobility, weakness, or altered movement patterns persist after the initial injury. Proper evaluation and rehabilitation can help address these contributing factors and support a return to normal activity.",
      },
    ],
    oldPath: "/ankle-pain.html",
  },
  {
    slug: "foot-pain",
    name: "Foot Pain",
    title: "Foot Pain Treatment & Relief",
    metaDescription:
      "Heel pain with your first steps, arch pain or a sore ball of the foot? AFC evaluates plantar fasciitis and other foot pain and restores comfortable walking.",
    group: "Joints & Mobility",
    summary: "Heel pain with your first steps, a sore arch, or pain in the ball of your foot.",
    intro: [
      "Foot pain can affect nearly every part of your daily routine, from walking and standing to exercising and working. Whether you experience heel pain with your first steps in the morning, arch pain after prolonged standing, or discomfort in the ball of your foot, identifying the underlying cause is an important first step toward relief.",
      "At AFC Physical Medicine & Chiropractic Centers, we take a comprehensive approach to foot pain. Our providers evaluate the joints, muscles, tendons, ligaments, and nerves that contribute to foot function to help identify what may be causing your symptoms.",
      "Through chiropractic care, physical rehabilitation, and medical expertise, we aim to address contributing factors, improve mobility, and help you return to the activities that matter to you.",
    ],
    symptoms: [
      "Heel pain, especially when taking the first steps in the morning",
      "Pain in the arch or bottom of the foot",
      "Pain in the ball of the foot or near the toes",
      "Sharp, aching, burning, or shooting pain",
      "Stiffness or reduced foot mobility",
      "Swelling, tenderness, or inflammation",
      "Pain that worsens with walking, running, or prolonged standing",
      "Numbness, tingling, or a sensation of pins and needles",
      "Difficulty bearing weight or walking normally",
    ],
    causes: [
      "Repetitive stress from walking, running, or standing",
      "Improper footwear or inadequate foot support",
      "Changes in activity level or exercise intensity",
      "Altered foot mechanics or arch structure",
      "Muscle weakness or restricted flexibility",
      "Joint inflammation or degenerative changes",
      "Tendon or ligament injuries",
      "Nerve irritation or compression",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "medical-modalities"],
    faqs: [
      {
        q: "What causes foot pain?",
        a: "Foot pain can have many causes, including overuse, injuries, arthritis, tendon or ligament irritation, changes in foot mechanics, and repetitive stress. Footwear, activity level, and the way the foot and ankle move can also contribute to discomfort.",
      },
      {
        q: "Can poor foot mechanics cause pain in other parts of the body?",
        a: "Yes. The foot is part of the body's kinetic chain, meaning changes in how the foot moves can influence the ankle, knee, hip, and even the way the body moves through the spine. Evaluating movement throughout the lower extremity can help identify contributing factors.",
      },
      {
        q: "Can chiropractic care help with foot pain?",
        a: "Depending on the cause of your symptoms, chiropractic care may help improve mobility in the foot, ankle, and surrounding joints while addressing musculoskeletal factors that may contribute to pain. Your provider will evaluate your condition and make a treatment recommendation based on your individual needs.",
      },
      {
        q: "When should I get foot pain evaluated?",
        a: "Consider an evaluation if foot pain persists, repeatedly returns, limits walking or exercise, or develops following an injury. Early evaluation may help identify contributing factors and determine whether conservative care, rehabilitation, or additional evaluation is appropriate.",
      },
    ],
    oldPath: "/foot-pain.html",
  },
  {
    slug: "tmj",
    name: "TMJ & Jaw Pain",
    title: "TMJ (Temporomandibular Joint Disorders)",
    metaDescription:
      "Jaw pain, clicking or trouble opening your mouth? AFC evaluates TMJ-related symptoms, the jaw muscles and the neck, and refers to dental care when needed.",
    group: "Joints & Mobility",
    summary: "Jaw pain, clicking, stiffness or locking that makes eating, talking and yawning uncomfortable.",
    intro: [
      "Jaw pain, clicking, stiffness, and difficulty opening your mouth can affect everyday activities such as eating, speaking, yawning, and sleeping. These symptoms may be associated with the temporomandibular joint (TMJ), the joints that connect your lower jaw to your skull, or the muscles and other structures that help control jaw movement.",
      "At AFC Physical Medicine & Chiropractic Centers, we take a comprehensive approach to TMJ-related symptoms rather than treating every case the same way. Our providers evaluate your symptoms, jaw movement, surrounding muscles, and related musculoskeletal factors to better understand what may be contributing to your discomfort and determine an appropriate treatment recommendation.",
      "Whether your symptoms are occasional or persistent, understanding the potential cause of your jaw pain is an important first step toward improving comfort and function.",
    ],
    symptoms: [
      "Jaw pain or tenderness",
      "Clicking, popping, or other sounds when opening or closing the mouth",
      "Stiffness or limited jaw movement",
      "Difficulty or discomfort when chewing",
      "Pain near the ears or temples",
      "Facial muscle tension or tenderness",
      "Headaches, particularly around the temples",
      "Jaw fatigue after talking or eating",
      "Discomfort when yawning or opening the mouth widely",
      "Episodes of the jaw catching or locking",
    ],
    causes: [
      "Muscle tension or overuse",
      "Teeth clenching or grinding (bruxism)",
      "Stress-related jaw clenching",
      "Irritation or inflammation of the jaw joint",
      "Changes involving the joint's cartilage disc",
      "Arthritis affecting the temporomandibular joint",
      "Jaw injury or trauma",
      "Repetitive habits, such as chewing gum frequently",
      "Limited or altered jaw movement",
      "Neck and upper-body muscle tension that may contribute to discomfort",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "What causes TMJ pain?",
        a: "TMJ pain can be associated with muscle tension, teeth clenching or grinding, irritation of the jaw joint, changes involving the joint's disc, arthritis, or an injury. Dental and other medical conditions can cause similar symptoms, so an evaluation can help determine what may be contributing to the discomfort.",
      },
      {
        q: "Can chiropractic care help with TMJ disorders?",
        a: "Chiropractic care may help address selected musculoskeletal factors associated with TMJ symptoms, such as related neck stiffness or muscle tension, when clinically appropriate. It does not address every cause of TMJ pain. Your provider can assess whether conservative musculoskeletal care may be suitable or whether dental or specialist evaluation is needed.",
      },
      {
        q: "Why does my jaw click when I open my mouth?",
        a: "Jaw clicking may occur when structures within the temporomandibular joint, including its cartilage disc, move during opening and closing. Clicking without pain or restricted movement is common and does not always require treatment. Painful clicking, locking, or difficulty moving the jaw should be evaluated.",
      },
      {
        q: "Can TMJ disorders cause headaches or neck pain?",
        a: "TMJ disorders can occur alongside tenderness in the chewing muscles, discomfort around the temples, and neck muscle tension. These symptoms can overlap with other conditions, so persistent or recurring headaches and neck pain should be evaluated to identify possible contributing causes.",
      },
      {
        q: "When should I see a professional for TMJ symptoms?",
        a: "Consider an evaluation if jaw pain persists, worsens, interferes with chewing, or limits how widely you can open your mouth. Painful locking, significant swelling, fever, or symptoms following an injury may require prompt attention. A dental or medical professional can help determine the appropriate next step.",
      },
    ],
    oldPath: "/tmj.html",
  },
  {
    slug: "arthritis",
    name: "Arthritis",
    title: "Arthritis Pain Treatment & Relief",
    metaDescription:
      "Stiff, painful joints from osteoarthritis or rheumatoid arthritis? AFC's non-surgical care helps you move better, manage symptoms and protect joint function.",
    group: "Joints & Mobility",
    summary: "Stiff, sore joints in the morning or after rest — move better and manage symptoms without surgery.",
    intro: [
      "Arthritis pain can make everyday movements—like walking, gripping, bending, or standing up—feel stiff, painful, and limiting. If you’re searching for arthritis pain treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans focused on reducing pain, improving mobility, and supporting long-term joint health and function.",
      "Arthritis pain happens when the joints lose smooth movement due to inflammation, cartilage breakdown, or mechanical stress. When joints don’t move well, surrounding muscles and tissues often become overworked—leading to more pain and stiffness.",
      "At AFC, we take a multidisciplinary, non-surgical approach focused on improving mobility, reducing inflammation-related pain, and supporting overall function. While we do not reverse arthritis, our care helps patients move better and manage symptoms more effectively.",
    ],
    symptoms: [
      "Joint pain or tenderness",
      "Stiffness, especially in the morning or after rest",
      "Swelling around affected joints",
      "Reduced range of motion",
      "Grinding or clicking sensations",
      "Fatigue in more inflammatory types of arthritis",
    ],
    causes: [
      "Osteoarthritis (wear-and-tear arthritis)",
      "Rheumatoid arthritis",
      "Post-injury arthritis",
      "Overuse and repetitive stress",
      "Age-related degeneration",
      "Poor alignment or biomechanics",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation", "weight-management"],
    faqs: [
      {
        q: "What are the most common symptoms of arthritis?",
        a: "Common arthritis symptoms include joint pain, stiffness, swelling, tenderness, and reduced range of motion. Symptoms can vary depending on the type of arthritis and the joints affected. Osteoarthritis, for example, commonly affects the hands, knees, hips, and spine.",
      },
      {
        q: "What is the difference between osteoarthritis and rheumatoid arthritis?",
        a: "Osteoarthritis is the most common form of arthritis and involves changes to the cartilage and other structures within a joint over time. Rheumatoid arthritis is an autoimmune condition in which the immune system attacks the joint lining, causing inflammation and potentially joint damage. Because the two conditions require different approaches to care, an appropriate evaluation is important.",
      },
      {
        q: "Can chiropractic care help with arthritis pain?",
        a: "Depending on the type of arthritis and your individual symptoms, chiropractic care may help improve joint mobility, movement, and musculoskeletal function. Your provider will evaluate your condition and make a treatment recommendation based on your clinical findings and individual needs.",
      },
      {
        q: "What can I do for arthritis pain and stiffness?",
        a: "Managing arthritis often involves a combination of appropriate physical activity, mobility work, strengthening, lifestyle changes, and other treatments based on the type and severity of arthritis. An individualized evaluation can help identify ways to reduce discomfort and support mobility while taking your specific condition into account.",
      },
    ],
    oldPath: "/arthritis-pain.html",
  },
  {
    slug: "bursitis",
    name: "Bursitis",
    title: "Bursitis Treatment & Relief",
    metaDescription:
      "Sharp joint pain, swelling and tenderness in the hip, shoulder, elbow or knee? AFC's non-surgical bursitis care eases pain and restores comfortable movement.",
    group: "Joints & Mobility",
    summary: "Inflamed cushions around the hip, shoulder, elbow or knee that make movement sharp and sore.",
    intro: [
      "Bursitis pain can make simple movements—like walking, lifting your arm, kneeling, or bending—feel sharp, stiff, and uncomfortable. If you’re searching for bursitis treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans focused on reducing inflammation, easing pain, and improving joint movement and function.",
      "Bursitis develops when the small fluid-filled sacs (bursae) that cushion your joints become inflamed. When the bursae become irritated, even small movements can feel painful or restricted.",
      "At AFC, we take a multidisciplinary, non-surgical approach focused on reducing inflammation, improving mobility, and restoring comfortable movement. While we do not directly “cure” bursitis, our care helps address the underlying stress and dysfunction contributing to it.",
    ],
    symptoms: [
      "Sharp or aching joint pain",
      "Swelling and tenderness around the joint",
      "Pain that worsens with movement or pressure",
      "Stiffness or reduced range of motion",
      "Warmth or sensitivity in the area",
    ],
    causes: [
      "Repetitive movement or overuse",
      "Joint pressure or prolonged positioning",
      "Injury or trauma",
      "Poor posture or movement mechanics",
      "Underlying joint conditions",
      "Age-related wear and tear",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "What does bursitis feel like?",
        a: "Bursitis can cause aching, tenderness, stiffness, swelling, or pain around an affected joint. Symptoms may become more noticeable with movement or pressure on the area. Bursitis commonly affects the shoulder, elbow, hip, knee, and heel.",
      },
      {
        q: "What causes bursitis in the hip, shoulder, or elbow?",
        a: "Bursitis often develops when repetitive movement or prolonged pressure irritates a bursa, the small fluid-filled sac that helps reduce friction around a joint. Injuries, arthritis, and other inflammatory conditions can also contribute to bursitis.",
      },
      {
        q: "Can chiropractic care help bursitis?",
        a: "Depending on the location and underlying cause of the bursitis, chiropractic care may help address surrounding joint restrictions, movement patterns, and musculoskeletal factors that may contribute to irritation. Your provider will evaluate the affected area and make a treatment recommendation based on your individual needs.",
      },
      {
        q: "How long does bursitis take to heal?",
        a: "Many cases of bursitis improve within several weeks with appropriate care, although symptoms can return if the factors contributing to the irritation are not addressed. Persistent, recurrent, significantly swollen, or painful symptoms should be evaluated to determine whether another condition may be involved.",
      },
    ],
    oldPath: "/bursitis.html",
  },
  {
    slug: "fibromyalgia",
    name: "Fibromyalgia",
    title: "Fibromyalgia Treatment & Relief",
    metaDescription:
      "Widespread pain, fatigue and sensitivity from fibromyalgia? AFC's gentle, non-surgical care aims to ease pain, improve movement and support better function.",
    group: "Chronic & Neurological",
    summary: "Widespread pain, fatigue and sensitivity — a gentle plan built around your tolerance level.",
    intro: [
      "Fibromyalgia can cause widespread pain, fatigue, and sensitivity throughout the body, making everyday activities feel exhausting and overwhelming. If you’re searching for fibromyalgia treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans focused on reducing pain sensitivity, improving movement, and supporting overall function and quality of life.",
      "Fibromyalgia is a complex condition that affects how the brain and nervous system process pain signals. Even normal pressure or movement can feel painful when the nervous system is sensitized.",
      "At AFC, we take a multidisciplinary, non-surgical approach focused on helping reduce pain sensitivity, improve movement, and support nervous system regulation and overall function.",
    ],
    symptoms: [
      "Widespread muscle and joint pain",
      "Extreme fatigue, even after rest",
      "Sleep disturbances or non-restorative sleep",
      "Brain fog or difficulty concentrating",
      "Headaches or migraines",
      "Sensitivity to touch, temperature, or pressure",
    ],
    causes: [
      "Nervous system sensitivity",
      "Physical or emotional stress",
      "Sleep disturbances",
      "Previous injuries or illness",
      "Hormonal or chemical imbalances",
      "Genetic factors",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "What are the symptoms of fibromyalgia?",
        a: "Fibromyalgia is associated with widespread pain and may also involve fatigue, sleep problems, difficulty concentrating or “fibro fog,” headaches, and other symptoms. The condition can affect how the nervous system processes pain, making symptoms more widespread and persistent.",
      },
      {
        q: "How is fibromyalgia diagnosed?",
        a: "There is not one single test that confirms fibromyalgia. Healthcare providers generally consider your symptoms, medical history, and physical examination, including whether you have experienced widespread pain for an extended period. Testing may also be used to evaluate other conditions that can cause similar symptoms.",
      },
      {
        q: "Can chiropractic care help with fibromyalgia pain?",
        a: "Chiropractic care may be used as part of a broader approach to managing musculoskeletal pain and maintaining mobility for some people with fibromyalgia. Because fibromyalgia can involve widespread symptoms, your provider will consider your overall condition and make an individualized treatment recommendation rather than focusing only on one painful area.",
      },
      {
        q: "Why does fibromyalgia cause widespread pain?",
        a: "Fibromyalgia is thought to involve changes in the way the brain and spinal cord process pain and other sensory signals, which can increase sensitivity to pain throughout the body. Symptoms can develop gradually or begin after an event such as an injury, illness, surgery, or significant stress.",
      },
    ],
    oldPath: "/fibromyalgia.html",
  },
  {
    slug: "chronic-pain",
    name: "Chronic Pain",
    title: "Chronic Pain Treatment & Relief",
    metaDescription:
      "Pain that lingers for months after an injury? AFC's non-surgical chronic pain care combines chiropractic and rehab to restore movement and lasting function.",
    group: "Chronic & Neurological",
    summary: "Pain that outlasts the injury — rebuild strength, movement and confidence without surgery.",
    intro: [
      "Chronic pain can affect every part of your life—making it harder to work, move, sleep, and enjoy daily activities. If you’re searching for chronic pain treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans focused on reducing long-term pain, improving mobility, and restoring function so you can get back to living more comfortably.",
      "Chronic pain develops when pain signals continue long after an initial injury has healed—or when the body is unable to fully recover. When the body stays in a “protective state,” pain can continue even after the original injury has improved.",
      "At AFC, we take a multidisciplinary, non-surgical approach focused on improving movement, reducing pain triggers, and helping the body function more efficiently over time.",
    ],
    symptoms: [
      "Ongoing aching, stiffness, or sharp pain",
      "Pain lasting more than 3 months",
      "Fatigue or low energy due to constant discomfort",
      "Limited movement or stiffness",
      "Pain that flares up with activity or stress",
      "Sleep disturbances due to discomfort",
    ],
    causes: [
      "Past injuries that didn’t fully heal",
      "Repetitive strain or overuse injuries",
      "Nerve irritation or sensitivity",
      "Joint degeneration or arthritis",
      "Muscle imbalances or poor movement patterns",
      "Inflammation and tissue dysfunction",
      "Lack of proper rehabilitation after injury",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "What is considered chronic pain?",
        a: "Chronic pain generally refers to pain that continues or repeatedly returns over an extended period, often lasting three months or longer. It can develop after an injury or be associated with conditions such as arthritis, nerve irritation, or other ongoing musculoskeletal problems.",
      },
      {
        q: "Why does my pain continue after an injury has healed?",
        a: "Pain can sometimes persist after an injury because of ongoing inflammation, reduced mobility, muscle weakness, altered movement patterns, nerve sensitivity, or other factors. A thorough evaluation can help identify potential contributors when pain does not resolve as expected.",
      },
      {
        q: "What types of injuries can chiropractic care help with?",
        a: "Chiropractic care may be appropriate for certain musculoskeletal injuries, including strains, sprains, joint restrictions, and other injuries affecting the back, neck, shoulders, hips, knees, and extremities. Your provider will evaluate the injury and make a treatment recommendation based on your symptoms, clinical findings, and overall needs.",
      },
      {
        q: "Can chronic pain be treated without surgery?",
        a: "Many chronic musculoskeletal pain conditions can be managed with conservative approaches that may include movement-based rehabilitation, physical therapy, chiropractic care, lifestyle modifications, and other appropriate treatments. The best approach depends on what is causing the pain and the individual's clinical findings.",
      },
    ],
    oldPath: "/chronic-pain--injuries.html",
  },
  {
    slug: "sleep-disorders",
    name: "Sleep Disorders",
    title: "Sleep Disorder Treatment & Relief",
    metaDescription:
      "Neck, back or joint pain keeping you up at night? AFC addresses the pain, tension and posture behind poor sleep and refers you on when it's outside our scope.",
    group: "Whole-Body Health",
    summary: "When pain or tension keeps you tossing and turning, easing it can help you rest.",
    intro: [
      "Trouble sleeping can affect your energy, focus, mood, and overall health. If you’re searching for sleep disorder treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care focused on addressing pain, tension, and nervous system imbalances that may be interfering with your sleep.",
      "Your nervous system plays a key role in regulating sleep. When your body is stuck in a state of stress or tension, it can be difficult to fully relax and fall asleep. When pain and inflammation are reduced, many patients notice significant improvements in their sleep quality.",
      "If your symptoms suggest a condition outside our scope (such as moderate to severe sleep apnea), our team can help guide you to the appropriate specialist while still supporting your overall care.",
    ],
    symptoms: [
      "Difficulty getting comfortable at night",
      "Tossing and turning due to pain or tension",
      "Waking up stiff, sore, or unrested",
      "Daytime fatigue linked to poor sleep quality",
      "Sleep disruption related to neck, back, or joint discomfort",
    ],
    causes: [
      "Musculoskeletal pain or restricted movement",
      "Nervous system stress and tension",
      "Poor sleep posture or unsupportive mattresses/pillows",
      "Irregular routines or high stress levels",
      "Underlying health conditions (which may require co-management)",
    ],
    treatments: ["chiropractic-care", "physical-rehabilitation"],
    faqs: [
      {
        q: "Can neck or back pain affect my sleep?",
        a: "Yes. Pain and stiffness in the neck, back, or other areas of the musculoskeletal system can make it difficult to get comfortable, stay asleep, or find a position that feels supportive. Addressing underlying musculoskeletal discomfort may be one part of improving sleep quality.",
      },
      {
        q: "Can poor sleeping posture cause neck or back pain?",
        a: "It can. Sleeping positions that place prolonged stress on the neck or spine may contribute to morning stiffness, muscle tension, or discomfort. Evaluating posture, mobility, and musculoskeletal function can help identify factors that may be contributing to pain at night or when you wake up.",
      },
      {
        q: "Can chiropractic care help with sleep problems related to pain?",
        a: "If discomfort or musculoskeletal tension is interfering with your sleep, chiropractic care may help address contributing joint and movement issues. Your provider can evaluate your neck, back, and other areas of concern and make a treatment recommendation based on your individual symptoms. Chiropractic care should complement—not replace—appropriate evaluation and treatment for an underlying sleep disorder.",
      },
      {
        q: "Why does my back or neck hurt more when I wake up?",
        a: "Morning pain or stiffness can be related to sleeping position, prolonged inactivity, muscle tension, joint restrictions, or an underlying musculoskeletal condition. An evaluation can help identify whether mobility or other physical factors may be contributing to your discomfort.",
      },
    ],
    oldPath: "/sleep-disorders.html",
  },
  {
    slug: "allergies",
    name: "Allergies",
    title: "Allergy Treatment & Relief",
    metaDescription:
      "Sneezing, congestion, itchy eyes or food reactions? AFC tests for your specific allergy triggers and builds a personalized plan to reduce symptoms.",
    group: "Whole-Body Health",
    summary: "Seasonal, indoor or food allergies — find your triggers, then build a plan around them.",
    intro: [
      "Allergies can disrupt your daily life—causing sneezing, congestion, fatigue, or skin irritation. If you’re searching for allergy treatment, AFC Physical Medicine & Chiropractic Centers provides personalized, non-surgical care plans to reduce symptoms, identify triggers, and help you feel better naturally.",
      "Allergies occur when your immune system overreacts to substances that are normally harmless. Understanding your specific triggers helps guide effective treatment and prevention.",
      "At AFC, we take a multidisciplinary approach to allergies, focusing on long-term relief and symptom management. Our goal is to reduce symptoms, improve quality of life, and help you avoid unnecessary medications or repeated flare-ups.",
    ],
    symptoms: [
      "Sneezing, congestion, or runny nose",
      "Itchy, watery, or red eyes",
      "Coughing, wheezing, or shortness of breath",
      "Skin rashes, hives, or irritation",
      "Fatigue or general discomfort during allergy season",
    ],
    causes: [
      "Pollen and seasonal allergens",
      "Dust mites and mold",
      "Pet dander",
      "Food allergies",
      "Environmental irritants",
      "Genetics or family history of allergies",
      "Chronic sinus or respiratory conditions",
    ],
    treatments: ["allergy-testing", "chiropractic-care"],
    faqs: [
      {
        q: "What are the most common symptoms of allergies?",
        a: "Common allergy symptoms include sneezing, congestion, runny or itchy nose, watery or itchy eyes, coughing, and skin reactions such as itching or hives. Some people may experience symptoms seasonally, while others may have reactions to foods, environmental allergens, or other triggers.",
      },
      {
        q: "What is the difference between an allergy and a food sensitivity?",
        a: "Food allergies involve an immune response that can cause symptoms ranging from mild reactions to potentially serious allergic reactions. Food sensitivities can refer to a broader range of adverse reactions to foods and are not necessarily the same as a medically diagnosed food allergy. Appropriate testing and evaluation can help determine what may be contributing to your symptoms.",
      },
      {
        q: "How does allergy testing work?",
        a: "Allergy testing is used alongside a patient's medical history and clinical evaluation to help identify specific allergens that may be contributing to symptoms. Depending on the type of suspected allergy, testing may involve skin testing or other methods recommended by a qualified provider.",
      },
      {
        q: "Can allergy treatment help reduce my allergy symptoms?",
        a: "Once potential triggers have been identified, treatment can be tailored to the individual's symptoms and allergy profile. At AFC, your provider can review your results and discuss appropriate options, which may include allergy management and provider-guided immunotherapy when appropriate.",
      },
    ],
    oldPath: "/allergies.html",
  },
  {
    slug: "high-blood-pressure",
    name: "High Blood Pressure",
    title: "High Blood Pressure (Hypertension)",
    metaDescription:
      "High blood pressure often has no symptoms. Learn the risk factors, the lifestyle changes that help, and how AFC cares for patients with hypertension.",
    group: "Whole-Body Health",
    summary: "Often called the “silent killer” — know the risk factors and keep your readings in check.",
    intro: [
      "High blood pressure, also known as hypertension, is a condition in which the force of blood against the walls of the arteries is consistently too high. Blood pressure is measured with two values: systolic pressure (the top number) and diastolic pressure (the bottom number). Normal blood pressure is typically around 120/80 mmHg. Hypertension is diagnosed when blood pressure consistently reads 130/80 mmHg or higher.",
      "High blood pressure is often called the \"silent killer\" because it usually does not cause noticeable symptoms until it reaches severe levels. Many individuals with hypertension may have no symptoms at all, which is why regular blood pressure screenings are crucial.",
      "It's essential to work with a healthcare professional to develop a personalized treatment plan for managing high blood pressure. Regular monitoring and adherence to the treatment plan can significantly reduce the risk of complications related to hypertension, such as heart disease, stroke, and kidney problems.",
    ],
    symptoms: ["Headaches", "Dizziness or lightheadedness", "Blurred vision", "Shortness of breath", "Chest pain"],
    causes: [
      "Age",
      "Family history",
      "Obesity",
      "Sedentary lifestyle",
      "Unhealthy diet",
      "Smoking",
      "Excessive alcohol consumption",
      "Chronic stress",
      "Certain medical conditions, such as diabetes, kidney disease, and sleep apnea",
    ],
    treatments: ["weight-management", "nutrition-detox"],
    faqs: [
      {
        q: "What is considered high blood pressure?",
        a: "High blood pressure, or hypertension, occurs when the force of blood against the walls of the arteries remains elevated over time. Because blood pressure can vary throughout the day, diagnosis is based on appropriate measurements and an overall clinical evaluation rather than a single reading. Current guidelines emphasize accurate measurement and ongoing monitoring.",
      },
      {
        q: "Can stress, pain, or muscle tension affect blood pressure?",
        a: "Yes. Temporary factors such as stress, discomfort, physical activity, and other circumstances can affect a person's blood pressure reading. If you consistently have elevated readings, it is important to discuss them with your medical provider rather than assuming they are caused by pain or stress.",
      },
      {
        q: "Can I receive chiropractic care if I have high blood pressure?",
        a: "Having high blood pressure does not automatically mean you cannot receive chiropractic care, but your provider should be aware of your medical history, medications, and current blood pressure status. AFC can take these factors into consideration when evaluating your musculoskeletal concerns and making an appropriate treatment recommendation.",
      },
      {
        q: "Does chiropractic care lower high blood pressure?",
        a: "Chiropractic care should not be considered a replacement for medical treatment of hypertension. Research examining spinal manipulation for high blood pressure has produced inconsistent findings, and higher-quality evidence has not established it as an effective treatment for hypertension. If you have high blood pressure, continue working with your medical provider on appropriate monitoring and treatment.",
      },
    ],
    oldPath: "/high-blood-pressure.html",
  },
];

export const getCondition = (slug: string) => conditions.find((c) => c.slug === slug);

/** Old condition pages that were added to the new site later (each also matches its entry's `oldPath`). */
export const legacyConditionRedirects: Record<string, string> = {
  "/ankle-pain.html": "/conditions/ankle-pain",
  "/elbow-pain.html": "/conditions/elbow-pain",
  "/foot-pain.html": "/conditions/foot-pain",
  "/hand--wrist-pain.html": "/conditions/hand-wrist-pain",
  "/leg-pain.html": "/conditions/leg-pain",
  "/tmj.html": "/conditions/tmj",
  "/arthritis-pain.html": "/conditions/arthritis",
  "/bursitis.html": "/conditions/bursitis",
  "/fibromyalgia.html": "/conditions/fibromyalgia",
  "/chronic-pain--injuries.html": "/conditions/chronic-pain",
  "/sleep-disorders.html": "/conditions/sleep-disorders",
  "/allergies.html": "/conditions/allergies",
  "/high-blood-pressure.html": "/conditions/high-blood-pressure",
};
