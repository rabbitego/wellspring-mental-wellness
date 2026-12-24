export const SEED_RESOURCES = [
  {
    title: 'Box Breathing (4-4-4-4)',
    slug: 'box-breathing-4-4-4-4',
    category: 'breathing',
    summary: 'A steady, square-paced breath used to quiet anxious thoughts and lower heart rate in under three minutes.',
    content: `Box breathing balances your autonomic nervous system by giving inhale, hold, exhale, and rest equal rhythm.

### How to practice
1. Sit upright with your shoulders relaxed and your jaw unclenched.
2. **Inhale** gently through your nose for 4 seconds.
3. **Hold** softly at the top of the breath for 4 seconds.
4. **Exhale** slowly through your mouth or nose for 4 seconds.
5. **Rest** empty for 4 seconds before beginning the next cycle.

### When it helps
Use this right before a difficult conversation, during midday overwhelm, or whenever your thoughts start racing ahead of the moment.`,
    durationMinutes: 4,
    difficulty: 'beginner',
    tags: ['anxiety', 'focus', 'nervous-system'],
    breathingPattern: { inhale: 4, hold: 4, exhale: 4, holdAfter: 4, cycles: 6 },
    coverImage: '/images/relax.jpg',
    isFeatured: true,
    sourceLabel: 'Wellspring Breathwork',
  },
  {
    title: '4-7-8 Calming Sleep Breath',
    slug: '4-7-8-calming-breath',
    category: 'breathing',
    summary: 'An extended-exhale technique designed to ease nighttime tension and gently prepare the body for deeper rest.',
    content: `Lengthening your exhale activates the parasympathetic nervous system — your body's natural brake pedal.

### How to practice
1. Rest the tip of your tongue lightly behind your upper front teeth.
2. **Inhale** quietly through your nose for 4 seconds.
3. **Hold** comfortably for 7 seconds (never strain).
4. **Exhale** smoothly for 8 seconds with a soft whoosh.

Repeat for 4 gentle cycles. If 7 seconds feels too long at first, shorten the count proportionally while keeping the exhale longer than the inhale.`,
    durationMinutes: 5,
    difficulty: 'beginner',
    tags: ['sleep', 'wind-down', 'stress'],
    breathingPattern: { inhale: 4, hold: 7, exhale: 8, holdAfter: 0, cycles: 4 },
    coverImage: '/images/sleeping.jpg',
    isFeatured: true,
    sourceLabel: 'Wellspring Breathwork',
  },
  {
    title: 'Coherent Resonant Breathing (5-5)',
    slug: 'coherent-resonant-breathing',
    category: 'breathing',
    summary: 'A smooth, continuous 5-seconds-in, 5-seconds-out cadence that promotes heart-rate variability and calm clarity.',
    content: `Coherent breathing brings breath and heartbeat into a gentle, wave-like rhythm — around six breaths per minute.

### How to practice
1. Breathe in through your nose smoothly for 5 seconds, letting your belly soften outward.
2. Without pausing harshly, exhale for 5 seconds.
3. Imagine tracing a slow, soft wave on each pass.

Practicing this for even 5 minutes mid-afternoon can dissolve accumulated tension without making you drowsy.`,
    durationMinutes: 5,
    difficulty: 'any',
    tags: ['calm', 'daily-practice', 'balance'],
    breathingPattern: { inhale: 5, hold: 0, exhale: 5, holdAfter: 0, cycles: 8 },
    coverImage: '/images/relax.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Breathwork',
  },
  {
    title: 'The 5-4-3-2-1 Grounding Reset',
    slug: '5-4-3-2-1-grounding-reset',
    category: 'mindfulness',
    summary: 'A sensory anchor that pulls your attention gently back into the room when spirals or panic take over.',
    content: `When worry drags your mind into worst-case futures, sensory grounding gives your brain concrete, neutral evidence that you are here right now.

### Walk through your senses
- **5 things you can see:** Notice subtle colors, shadows, or textures rather than just labeling objects.
- **4 things you can touch:** The chair beneath you, cool fabric, feet on the floor, warmth in your hands.
- **3 things you can hear:** Distant traffic, a fan, birds, or your own breath.
- **2 things you can smell:** Coffee, fresh air, soap, or the scent of paper.
- **1 thing you can taste:** A sip of water, mint, or simply noticing your mouth.

Take one unhurried breath at the end and notice even a 10% shift in intensity.`,
    durationMinutes: 3,
    difficulty: 'beginner',
    tags: ['grounding', 'panic', 'anxiety'],
    coverImage: '/images/study.jpg',
    isFeatured: true,
    sourceLabel: 'Wellspring Mindfulness',
  },
  {
    title: 'Understanding Anxiety Without Fighting It',
    slug: 'understanding-anxiety-without-fighting',
    category: 'article',
    summary: 'Why trying to force anxious thoughts away often backfires — and how labeling sensations restores agency.',
    content: `Anxiety is an overprotective alarm system, not a personal flaw. Its job is to scan for threats and push you toward safety — even when the "threat" is an unread email or an uncertain weekend.

### Three shifts that help
1. **Name it gently:** Try replacing *"I am falling apart"* with *"I'm noticing a wave of anxiety in my chest right now."* Naming creates breathing room between you and the feeling.
2. **Check the body first:** Dehydration, skipped meals, caffeine spikes, and poor sleep amplify anxious signals. Tend to the physical basics before debating the thought.
3. **Shrink the horizon:** Instead of solving next month today, ask: *"What is the single kind, useful thing I can do in the next 15 minutes?"*

Anxiety tends to peak and recede like weather. Meeting it with curiosity instead of panic helps it pass faster.`,
    durationMinutes: 6,
    difficulty: 'any',
    tags: ['anxiety', 'psychoeducation', 'reframing'],
    coverImage: '/images/relax.jpg',
    isFeatured: true,
    sourceLabel: 'Wellspring Editorial',
  },
  {
    title: 'Navigating Low Days & Depression Gently',
    slug: 'navigating-low-days-gently',
    category: 'article',
    summary: 'Small, low-friction steps to stay connected and cared for when energy and motivation feel out of reach.',
    content: `During low periods, common advice like "just stay positive" or "fix your whole routine" can feel exhausting and alienating. Real care starts much smaller.

### The minimum-viable care menu
- **Light & air:** Open the curtains or sit near a doorway for five minutes.
- **One nourishment step:** Water, tea, or a simple snack — perfection isn't required.
- **One tiny touchpoint:** Send a single text ("thinking of you, no rush to reply") to someone safe.
- **Lower the bar:** If brushing your teeth for 30 seconds or taking a seated shower is what you have today, that counts.

If heaviness lingers most days for more than two weeks, reaching out to a doctor, counselor, or therapist is a strong, practical step — not a last resort.`,
    durationMinutes: 7,
    difficulty: 'any',
    tags: ['depression', 'self-compassion', 'energy'],
    coverImage: '/images/sleeping.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Editorial',
  },
  {
    title: 'Spotting Early Signs of Burnout',
    slug: 'spotting-early-signs-of-burnout',
    category: 'article',
    summary: 'How emotional exhaustion differs from ordinary tiredness, and how to rebuild boundaries before running dry.',
    content: `Tiredness resolves after a solid weekend of rest. Burnout lingers even after you close the laptop. It typically shows up across three dimensions: **exhaustion**, **cynicism or detachment**, and a shrinking sense of **effectiveness**.

### Reclaiming capacity
- **Audit energy drains vs. restorers:** For three days, mark moments that leave you depleted vs. steadied.
- **Create clean shutdown rituals:** Close tabs, write tomorrow's top 2 priorities, and physically step away from your desk.
- **Practice honest "not right now" responses:** Saying no to low-priority commitments protects your health and your best work.

Rest is maintenance, not a prize you have to earn by breaking down first.`,
    durationMinutes: 5,
    difficulty: 'any',
    tags: ['burnout', 'work', 'boundaries'],
    coverImage: '/images/study.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Editorial',
  },
  {
    title: 'Progressive Muscle Release (PMR)',
    slug: 'progressive-muscle-release',
    category: 'mindfulness',
    summary: 'A guided head-to-toe tension sweep that teaches your body the physical difference between holding and letting go.',
    content: `We often carry hours of stress silently in our shoulders, jaw, hips, and forehead without noticing until bedtime.

### Guided sequence
Move slowly from your feet upward:
1. Gently **tense** one muscle group for 5 seconds (about 60% effort — never painful).
2. **Release** all at once on the exhale and pause for 10 seconds to feel the warmth and heaviness.

Suggested order: **Feet & calves → Thighs → Hands & fists → Forearms → Shoulders (lift toward ears) → Jaw & forehead.**

Finish with one slow full-body scan and a long sigh out.`,
    durationMinutes: 8,
    difficulty: 'beginner',
    tags: ['tension', 'somatic', 'sleep'],
    coverImage: '/images/relax.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Mindfulness',
  },
  {
    title: 'Cognitive Reframing: Catch, Check, Change',
    slug: 'cognitive-reframing-catch-check-change',
    category: 'coping',
    summary: 'A practical three-column journaling method for softening harsh self-criticism and catastrophic thinking.',
    content: `Our first automatic thought under stress is rarely the most accurate one — it's usually the loudest.

### Try this on paper (or in your Journal)
1. **Catch the thought:** Write it verbatim (*"I messed up that meeting; everyone thinks I'm incompetent."*).
2. **Check the evidence:** Ask — what supports this? What contradicts it? What would I say to a close friend saying this?
3. **Change to a balanced statement:** Not fake positivity, just truer (*"One part of the meeting felt awkward, and I can follow up clearly tomorrow."*).

Repeating this gently trains your mind to treat thoughts as hypotheses, not verdicts.`,
    durationMinutes: 6,
    difficulty: 'intermediate',
    tags: ['cbt', 'journaling', 'overthinking'],
    coverImage: '/images/study.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Coping Lab',
  },
  {
    title: 'Building a Gentle Evening Wind-Down',
    slug: 'gentle-evening-wind-down',
    category: 'sleep',
    summary: 'A realistic 30-minute ritual to dim mental noise and transition out of alert mode before bed.',
    content: `Good sleep starts about an hour before your head touches the pillow.

### A flexible 30-minute blueprint
- **T-30 min:** Dim overhead lights and put work chats on quiet mode.
- **T-20 min:** Write a 3-line "parking lot" list in your journal so your brain stops rehearsing tomorrow's errands.
- **T-10 min:** Queue a calm ambient track from the Wellspring Soundscape library or read a few light pages.
- **In bed:** Try the 4-7-8 breathing cycle if your mind begins looping.

Consistency beats intensity — even a 10-minute version signals safety and rest.`,
    durationMinutes: 4,
    difficulty: 'beginner',
    tags: ['sleep', 'routine', 'rest'],
    coverImage: '/images/sleeping.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Sleep Guide',
  },
  {
    title: 'Movement as Mood Medicine',
    slug: 'movement-as-mood-medicine',
    category: 'coping',
    summary: 'Why a 12-minute walk or stretch can shift stagnant stress hormones without needing a full gym workout.',
    content: `You don't need an intense fitness plan to feel the mental clarity of movement. Stress floods the body with adrenaline and cortisol; rhythmic motion helps metabolize them.

### Low-pressure ideas
- **A 10-minute walk** with no podcast — let your eyes scan the horizon (this naturally reduces threat activation).
- **Shoulder & neck mobility** between study or work blocks.
- **Music-backed movement:** Put on an energizing track from our Audio Sanctuary and move however feels right.

Treat movement as shaking off static rather than punishing your body.`,
    durationMinutes: 4,
    difficulty: 'beginner',
    tags: ['movement', 'stress', 'energy'],
    coverImage: '/images/run.jpg',
    isFeatured: false,
    sourceLabel: 'Wellspring Coping Lab',
  },
  {
    title: '24/7 Crisis & Immediate Support Lines',
    slug: 'crisis-immediate-support-lines',
    category: 'crisis',
    summary: 'Free, confidential human support available day and night if you or someone you love is in distress.',
    content: `If you are feeling overwhelmed, unsafe, or thinking about hurting yourself, you deserve immediate human care. Reaching out takes real courage — please use any of the free, confidential lines below:

### Immediate Helplines
- **US & Canada:** Call or text **988** (Suicide & Crisis Lifeline — 24/7, free, English & Spanish)
- **India:** Call **14416** or **1800-891-4416** (Tele-MANAS National Mental Health Helpline — 24/7, multilingual)
- **United Kingdom:** Call **116 123** (Samaritans) or **111** (NHS Mental Health Services)
- **Australia:** Call **13 11 14** (Lifeline)
- **Worldwide Directory:** Visit **https://findahelpline.com** to find verified, free support in your country.

### If you are in immediate physical danger
Please call your local emergency number (**911**, **112**, **999**, or **000**) or go to the nearest hospital emergency department.`,
    durationMinutes: 2,
    difficulty: 'any',
    tags: ['crisis', 'helpline', 'urgent-care'],
    coverImage: '/images/workout.jpg',
    isFeatured: true,
    sourceLabel: 'Wellspring Safety Desk',
  },
];
