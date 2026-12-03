import type { Faq } from "./services";

export type Condition = {
  slug: string;
  name: string;
  title: string;
  metaDescription: string;
  group: "Back, Neck & Spine" | "Joints & Mobility" | "Chronic & Neurological";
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
];

export const getCondition = (slug: string) => conditions.find((c) => c.slug === slug);

/** Old condition pages we don't have dedicated content for yet → closest page. */
export const legacyConditionRedirects: Record<string, string> = {
  "/ankle-pain.html": "/conditions",
  "/elbow-pain.html": "/conditions",
  "/foot-pain.html": "/conditions",
  "/hand--wrist-pain.html": "/conditions",
  "/leg-pain.html": "/conditions/sciatica",
  "/tmj.html": "/services/physical-rehabilitation",
  "/arthritis-pain.html": "/conditions",
  "/bursitis.html": "/conditions/hip-pain",
  "/fibromyalgia.html": "/conditions",
  "/chronic-pain--injuries.html": "/conditions",
  "/sleep-disorders.html": "/conditions",
  "/allergies.html": "/services/allergy-testing",
  "/high-blood-pressure.html": "/conditions",
};
