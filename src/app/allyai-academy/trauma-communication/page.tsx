'use client';

import React, { useState, useEffect } from 'react';
import MicroLesson from '../components/MicroLesson';
import SlideLesson from '../components/SlideLesson';
import BadgeEarnedModal from '../components/BadgeEarnedModal';
import AIResponseSimulator from '../components/AIResponseSimulator';
import RoleplayGame from '../components/RoleplayGame';
import BeforeAfterCards from '../components/BeforeAfterCards';
import TriggerActivity from '../components/TriggerActivity';

const PROGRESS_KEY = 'allyai-progress';
const TRACK_KEY = 'trauma';
const LESSON_COUNT = 10;

export default function TraumaCommunicationTrack() {
  let initialCompleted = Array(LESSON_COUNT).fill(false);
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed[TRACK_KEY]) initialCompleted = parsed[TRACK_KEY];
    }
  }
  const [completed, setCompleted] = useState(initialCompleted);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      const allProgress = saved ? JSON.parse(saved) : {};
      allProgress[TRACK_KEY] = completed;
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
    }
  }, [completed]);

  const handleComplete = (idx: number) => {
    const updated = [...completed];
    updated[idx] = true;
    setCompleted(updated);
    if (updated.every(Boolean)) {
      setShowBadge(true);
    }
  };

  // Rewrite the first two micro-lessons (harassmentSlides and the first SlideLesson in the array for 'Understanding Triggers') to be explicitly and exclusively about sexual assault (SA) and survivor support, as described above.
  const harassmentSlides = [
    {
      title: 'What is Sexual Assault?',
      content: (
        <div>
          <p><b>Sexual assault (SA)</b> is any unwanted sexual contact or behavior that occurs without explicit consent. It can include rape, attempted rape, unwanted touching, or any sexual act performed through force, threats, manipulation, or when someone is unable to give consent. SA can happen to anyone, regardless of gender, age, or background.</p>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Key Point:</b> Sexual assault is about power and control, not desire. It is never the survivor's fault.
          </div>
          <ul className="list-disc ml-6 my-2">
            <li>SA can be perpetrated by strangers, acquaintances, friends, partners, or family members.</li>
            <li>It can happen in any setting: at home, school, work, parties, or online.</li>
            <li>SA is a major risk factor for mental health conditions, including PTSD, depression, and anxiety (<a href="https://www.rainn.org/statistics/victims-sexual-violence" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN</a>).</li>
          </ul>
          <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
            <b>Public Health Impact:</b> 1 in 4 women and 1 in 26 men in the U.S. experience completed or attempted rape in their lifetime. The effects ripple through families and communities.
          </div>
          <div className="my-2">
            <b>Further Reading:</b> <a href="https://www.rainn.org/articles/sexual-assault" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault</a> | <a href="https://www.nsvrc.org/statistics" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NSVRC: Statistics</a>
          </div>
        </div>
      ),
    },
    {
      title: 'Types of Sexual Assault & Trauma',
      content: (
        <div>
          <p>Sexual assault can take many forms, and each survivor's experience is unique. Understanding the different types of SA and trauma can help you provide better support.</p>
          <ul className="list-disc ml-6">
            <li><b>Acute SA:</b> A single, time-limited event (e.g., a one-time assault).</li>
            <li><b>Chronic SA:</b> Ongoing or repeated assaults over time (e.g., abuse by a partner or family member).</li>
            <li><b>Complex trauma:</b> Multiple, varied traumatic experiences, often starting in childhood or involving interpersonal violence.</li>
            <li><b>Vicarious trauma:</b> The emotional impact of hearing about or supporting someone else's SA experience.</li>
          </ul>
          <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
            <b>Fact:</b> Many survivors experience a mix of trauma types, and healing is not linear.
          </div>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Community Impact:</b> SA affects entire communities, not just individuals. Support networks and trauma-informed care are essential for healing.
          </div>
          <div className="my-2">
            <b>Explore:</b> <a href="https://www.rainn.org/types-sexual-violence" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Types of Sexual Violence</a> | <a href="https://www.nsvrc.org/saam/what-is-sa" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NSVRC: What is SA?</a>
          </div>
        </div>
      ),
    },
    {
      title: 'How Sexual Assault Affects the Brain',
      content: (
        <div>
          <p>Sexual assault can literally rewire the brain's stress response systems. This is a survival adaptation, not a sign of weakness. The effects can be both immediate and long-lasting. The brain's response to trauma is complex and involves multiple regions and chemicals.</p>
          <ul className="list-disc ml-6 my-2">
            <li><b>Amygdala:</b> Becomes hypervigilant, triggering "fight, flight, freeze, or fawn."</li>
            <li><b>Hippocampus:</b> May shrink, causing memory gaps or flashbacks.</li>
            <li><b>Prefrontal Cortex:</b> May go offline, making it hard to think clearly or make decisions under stress.</li>
            <li><b>Cortisol & Adrenaline:</b> Stress hormones released during trauma can affect mood, memory, and physical health.</li>
          </ul>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Research:</b> Brain imaging studies show that sexual assault can alter neural pathways, affecting emotional regulation and memory (<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3181836/" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NIH</a>). Chronic trauma can lead to long-term changes in brain structure and function.
          </div>
          <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
            <b>Actionable:</b> Trauma-informed care includes understanding these brain changes and responding with patience and empathy. Avoid pressuring survivors to "just move on" or "get over it."
          </div>
          <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
            <b>Best Practice:</b> Encourage grounding techniques, mindfulness, and professional support to help regulate the nervous system.
          </div>
          <div className="my-2">
            <b>Further Reading:</b> <a href="https://www.psychologytoday.com/us/basics/trauma/what-trauma-does-to-your-brain" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">What Trauma Does to Your Brain (Psychology Today)</a> | <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3181836/" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">Neurobiology of Trauma (NIH)</a> | <a href="https://www.verywellmind.com/trauma-and-the-brain-5207851" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">Verywell Mind: Trauma and the Brain</a>
          </div>
        </div>
      ),
    },
    {
      title: 'Common Sexual Assault Responses',
      content: (
        <div>
          <p>People respond to sexual assault in different ways. These responses are normal, adaptive reactions to overwhelming stress. Recognizing these responses is key to providing effective support and avoiding re-traumatization.</p>
          <ul className="list-disc ml-6">
            <li><b>Fight:</b> Arguing, yelling, or physically resisting. May appear as anger or aggression.</li>
            <li><b>Flight:</b> Avoiding places, people, or reminders of the assault. Can include running away, withdrawing, or excessive busyness.</li>
            <li><b>Freeze:</b> Feeling paralyzed, unable to speak or move. May look like dissociation, numbness, or "spacing out."</li>
            <li><b>Fawn:</b> People-pleasing, trying to keep others happy to stay safe. Can involve difficulty saying no or setting boundaries.</li>
          </ul>
          <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
            <b>Fact:</b> All trauma responses are valid. There is no "right" or "wrong" way to react to sexual assault. These responses are automatic and not a sign of weakness.</div>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Research:</b> Studies show that trauma responses are shaped by biology, past experiences, and context (<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2724160/" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NIH</a>).
          </div>
          <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
            <b>Actionable:</b> If you notice these responses in yourself or others, respond with compassion, not judgment. Trauma-informed support means meeting people where they are and offering choices.
          </div>
          <div className="my-2">
            <b>Learn More:</b> <a href="https://www.rainn.org/articles/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Trauma and Memory</a> | <a href="https://www.psychologytoday.com/us/blog/the-me-in-memory/201902/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">Psychology Today: Trauma and Memory</a>
          </div>
        </div>
      ),
    },
    {
      title: 'Myth: "If you don\'t remember, it didn\'t happen."',
      content: (
        <div>
          <p>Sexual assault can disrupt memory formation. Many survivors have blurry, incomplete, or missing memories. This is a protective brain response, not a sign of dishonesty. Memory loss can be partial or total and may change over time.</p>
          <ul className="list-disc ml-6 my-2">
            <li>Stress hormones released during trauma can impair memory encoding and retrieval.</li>
            <li>Fragmented or changing memories are common and do not invalidate a survivor's experience.</li>
            <li>Memory can return in pieces, especially when triggered by reminders or in safe environments.</li>
          </ul>
          <div className="my-2 p-3 bg-red-50 border-l-4 border-red-300 rounded">
            <b>Myth-buster:</b> Not remembering details does NOT mean the event didn't happen. Memory loss is common and valid after sexual assault.</div>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Research:</b> Studies show that stress hormones released during trauma can impair memory encoding and retrieval (<a href="https://www.rainn.org/articles/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN</a>). The brain's priority is survival, not memory accuracy.</div>
          <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
            <b>Actionable:</b> Believe survivors, even if their story changes or is incomplete. Focus on support, not details. Avoid pressing for specifics or "proof."
          </div>
          <div className="my-2">
            <b>Further Reading:</b> <a href="https://www.psychologytoday.com/us/blog/the-me-in-memory/201902/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">Trauma and Memory (Psychology Today)</a> | <a href="https://www.rainn.org/articles/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Trauma and Memory</a>
          </div>
        </div>
      ),
    },
    {
      title: 'Myth: "If you didn\'t fight back, it wasn\'t really assault."',
      content: (
        <div>
          <p>Freeze is a common, involuntary trauma response. Many survivors are unable to move or speak during sexual assault. This is not a choice, but a survival mechanism. The freeze response is automatic and can be triggered by extreme fear or helplessness.</p>
          <ul className="list-disc ml-6 my-2">
            <li>Research shows that the freeze response is as common as fight or flight in sexual assault situations.</li>
            <li>Freeze can include dissociation, numbness, or "shutting down." It is not a sign of consent or weakness.</li>
            <li>Many legal and medical professionals are now trained to recognize freeze as a valid trauma response.</li>
          </ul>
          <div className="my-2 p-3 bg-red-50 border-l-4 border-red-300 rounded">
            <b>Myth-buster:</b> The "freeze" response is automatic and is a survival mechanism, not a sign of consent or weakness.</div>
          <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
            <b>Research:</b> Studies confirm that the freeze response is a well-documented biological reaction to threat (<a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3181836/" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NIH</a>). Training first responders in trauma-informed care improves outcomes for survivors.
          </div>
          <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
            <b>Actionable:</b> Never blame survivors for how they responded during sexual assault. Support means believing and validating their experience. Use language that avoids judgment or blame.
          </div>
          <div className="my-2">
            <b>Further Reading:</b> <a href="https://www.rainn.org/articles/trauma-and-memory" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Trauma and Memory</a>
          </div>
        </div>
      ),
    },
    {
      title: 'Reflection',
      content: (
        <div>
          <p>Reflect on what you've learned about sexual assault and trauma. How might this knowledge change the way you support yourself or others? Consider writing about:</p>
          <ul className="list-disc ml-6 mt-2">
            <li>How sexual assault can affect people differently</li>
            <li>Why trauma-informed care is important for survivors</li>
            <li>What resources or strategies you might use or share</li>
            <li>How you might advocate for survivor-centered practices in your community or workplace</li>
            <li>What new information surprised you and how you might apply it</li>
          </ul>
          <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
            <b>Tip:</b> Reflection helps deepen learning and build empathy. Consider revisiting this reflection as you continue your healing journey. Share your insights with others to help spread awareness.</div>
          <div className="my-2">
            <b>Further Reading:</b> <a href="https://www.nctsn.org/resources/all-nctsn-resources" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NCTSN: Resources</a> | <a href="https://www.samhsa.gov/mental-health/trauma-violence" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">SAMHSA: Trauma & Violence</a>
          </div>
        </div>
      ),
      isReflection: true,
    },
    {
      title: 'Quiz: What is Sexual Assault?',
      content: <div>[Interactive Quiz Placeholder]</div>,
      isQuiz: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Trauma-Aware Communication</h1>
          <p className="text-xl mb-6">Learn how to speak and respond in ways that avoid harm, promote safety, and support survivors. This journey is packed with interactive tools, real-world scenarios, and practical skills for every ally.</p>
        </section>
        {/* 10-Slide MicroLesson Example */}
        <section className="space-y-8">
          <SlideLesson
            slides={harassmentSlides}
            onComplete={() => handleComplete(0)}
            completed={completed[0]}
            lessonKey="trauma-lesson-1"
            onUncomplete={() => {
              const updated = [...completed];
              updated[0] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          <SlideLesson
            slides={[
              // 1. What Are Triggers for Sexual Assault Survivors?
              { title: 'What Are Triggers for Sexual Assault Survivors?', content: (
                <div>
                  <p className="mb-3"><b>Triggers</b> are reminders—such as sights, sounds, smells, words, or situations—that bring back distressing memories or feelings from a sexual assault. Triggers can cause panic, flashbacks, or dissociation, and are a normal response to trauma.</p>
                  <p className="mb-3">For SA survivors, triggers might include: being alone with someone, certain smells (like cologne or alcohol), specific locations (dorm rooms, bathrooms), medical exams, or even supportive touch. Media depictions of assault, news stories, or certain words can also be powerful triggers.</p>
                  <p className="mb-3">Fact: 94% of women who are raped experience PTSD symptoms in the two weeks after the assault (<a href="https://www.rainn.org/statistics/victims-sexual-violence" target="blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN</a>).</p>
                  <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                    <b>Best Practice:</b> If you're supporting a survivor, ask "Are there any situations or topics you'd like me to avoid?" and always respect their boundaries.
                  </div>
                </div>
              ) },
              // 2. Types of Triggers in SA Recovery
              { title: 'Types of Triggers in SA Recovery', content: (
                <div>
                  <p className="mb-3"><b>External triggers:</b> People, places, objects, sounds, smells, or events in the environment. For SA survivors, this could be a certain cologne, a specific room, or a song that was playing during the assault.</p>
                  <p className="mb-3"><b>Internal triggers:</b> Thoughts, emotions, physical sensations, or even dreams. For example, feeling powerless, anxious, or having a racing heart can all be internal triggers.</p>
                  <p className="mb-3">Example: A survivor may be triggered by a routine medical exam, or by hearing a phrase the perpetrator used.</p>
                  <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                    <b>Tip:</b> Triggers are unique. What is triggering for one survivor may not affect another.
                  </div>
                </div>
              ) },
              // 3. How Triggers Affect the Body and Mind
              { title: 'How Triggers Affect the Body and Mind', content: (
                <div>
                  <p className="mb-3">When triggered, the body's fight, flight, or freeze response may be activated. This can cause symptoms such as increased heart rate, sweating, shaking, nausea, or a sense of panic. Some survivors may dissociate or feel numb.</p>
                  <p className="mb-3">Emotional symptoms can include fear, anger, sadness, shame, or guilt. These are not signs of weakness—they are the body's way of trying to protect itself.</p>
                  <p className="mb-3">Grounding techniques (like the 5-4-3-2-1 senses exercise) can help bring you back to the present moment.</p>
                  <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                    <b>Resource:</b> <a href="https://www.rainn.org/articles/coping-triggers" target="blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Coping with Triggers</a>
                  </div>
                </div>
              ) },
              // 4. Common SA Triggers
              { title: 'Common SA Triggers', content: (
                <div>
                  <p className="mb-3">Some common triggers for sexual assault survivors include:</p>
                  <ul className="list-disc ml-6 mb-3">
                    <li>Being alone with someone or in a group</li>
                    <li>Certain smells (cologne, alcohol, cleaning products)</li>
                    <li>Specific locations (bathrooms, dorm rooms, cars)</li>
                    <li>Medical exams or procedures</li>
                    <li>Media depictions of assault</li>
                    <li>Hearing certain words or phrases</li>
                  </ul>
                  <p className="mb-3">Fact: Triggers can change over time as you heal or encounter new experiences.</p>
                </div>
              ) },
              // 5. Identifying Your Triggers
              { title: 'Identifying Your Triggers', content: (
                <div>
                  <p className="mb-3">Keeping a journal or log of situations that cause distress can help you identify your personal triggers. Over time, patterns may emerge. Note the time, place, people, and your physical/emotional reactions.</p>
                  <p className="mb-3">Working with a therapist or advocate can help you explore triggers in a safe environment. Apps and worksheets are available to help you track and analyze your triggers.</p>
                  <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                    <b>Actionable:</b> Set aside time each week to review your trigger log and reflect on what you've learned.
                  </div>
                </div>
              ) },
              // 6. Coping Strategies for SA Triggers
              { title: 'Coping Strategies for SA Triggers', content: (
                <div>
                  <p className="mb-3">There are many coping strategies that can help manage triggers. Practicing these techniques regularly can make them more effective when you need them most. Some strategies include:</p>
                  <ul className="list-disc ml-6 mb-3">
                    <li>Grounding techniques (5-4-3-2-1 senses, holding a cold object, focusing on your feet)</li>
                    <li>Deep breathing or progressive muscle relaxation</li>
                    <li>Positive self-talk and affirmations</li>
                    <li>Reaching out to a trusted person or using a crisis hotline</li>
                    <li>Visualization or guided imagery</li>
                    <li>Creative activities (art, music, journaling)</li>
                  </ul>
                  <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                    <b>Tip:</b> Practice coping strategies when you are calm, so they are easier to use when triggered.
                  </div>
                </div>
              ) },
              // 7. Setting Boundaries After SA
              { title: 'Setting Boundaries After SA', content: (
                <div>
                  <p className="mb-3">It's okay to set boundaries to protect yourself from known triggers. This might mean avoiding certain situations, asking for accommodations, or communicating your needs to others. Boundaries are a form of self-care and self-advocacy.</p>
                  <p className="mb-3">Examples: "I'm not comfortable with hugs," "Please don't ask me about my experience," or "I need to leave if I feel overwhelmed."</p>
                  <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                    <b>Best Practice:</b> Boundaries can change over time—review and update them as your needs evolve.
                  </div>
                </div>
              ) },
              // 8. Supporting Others With SA Triggers
              { title: 'Supporting Others With SA Triggers', content: (
                <div>
                  <p className="mb-3">If someone you know is triggered, respond with empathy and support. Avoid minimizing their experience or telling them to "just get over it."</p>
                  <ul className="list-disc ml-6 mb-3">
                    <li>Ask how you can help or what they need in the moment</li>
                    <li>Respect their boundaries and privacy</li>
                    <li>Never pressure for details or ask "why didn't you fight back?"</li>
                  </ul>
                  <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                    <b>Script:</b> "I'm here for you. What do you need right now?"
                  </div>
                </div>
              ) },
              // 9. Reflection
              { title: 'Reflection', content: (
                <div>
                  <p className="mb-3">Reflect on a time you or someone you know experienced a trigger related to sexual assault. What helped in that moment? What strategies might you use in the future? How can you advocate for yourself or others when triggers arise?</p>
                  <ul className="list-disc ml-6 mt-2">
                    <li>How can you use this knowledge to support yourself or others?</li>
                    <li>What boundaries or coping strategies might you try?</li>
                    <li>How can you educate others about triggers and trauma-informed care?</li>
                    <li>What resources or support systems can you access if you need help?</li>
                  </ul>
                  <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                    <b>Tip:</b> Reflection helps you prepare for future challenges and build resilience. Consider sharing your insights with a trusted person or in a journal.
                  </div>
                </div>
              ), isReflection: true },
              { title: 'Interactive Activity: Spot the Triggers & Respond', content: (
                <TriggerActivity>
                  <div>
                    <p className="mb-3"><b>Interactive Activity:</b> Read the scenario below and identify which elements could be potential triggers for a sexual assault survivor. Afterward, choose the most trauma-aware way to support Sam. You must complete both parts to finish this lesson.</p>
                    <div className="my-2">
                      <b>Learn More:</b> <a href="https://www.rainn.org/articles/identifying-triggers" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Identifying Triggers</a>
                    </div>
                  </div>
                </TriggerActivity>
              ), isInteractive: true },
            ]}
            onComplete={() => handleComplete(1)}
            completed={completed[1]}
            lessonKey="trauma-lesson-2"
            onUncomplete={() => {
              const updated = [...completed];
              updated[1] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          <SlideLesson
            slides={[
              {
                title: 'Why Supportive Communication Matters',
                content: (
                  <div>
                    <p>How we talk to survivors of sexual assault can shape their healing journey. Supportive communication means using words, tone, and body language that foster safety, trust, and empowerment. It's about being present, validating feelings, and avoiding anything that could cause further harm. Research shows that survivors who feel believed and supported are more likely to seek help, experience less shame, and have better long-term outcomes. Supportive communication is not just about what you say, but how you listen, your facial expressions, and your willingness to respect boundaries. Even small gestures—like offering a glass of water, sitting quietly, or simply saying "I'm here"—can make a big difference. Remember, every survivor's needs are different, and the best support is flexible, patient, and nonjudgmental.</p>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Fact:</b> Many survivors cite a single supportive conversation as a turning point in their recovery (<a href="https://www.rainn.org/articles/personal-stories-survivors" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN</a>).
                    </div>
                  </div>
                ),
              },
              {
                title: 'Listening Deeply and Without Judgment',
                content: (
                  <div>
                    <p>Deep listening is a skill that goes beyond hearing words. It means giving your full attention, putting aside your own reactions, and letting the survivor set the pace. Avoid interrupting, asking for details, or expressing disbelief. Instead, use gentle prompts like "Would you like to share more?" or "Take your time." Nonverbal cues—like nodding, relaxed posture, and soft eye contact—show you are present. If you feel emotional, take a breath and focus on the survivor's needs. Remember, you don't need to have all the answers. Sometimes, the most powerful support is simply being there and holding space for someone's pain. If you're unsure what to say, silence is okay. You can always say, "Thank you for trusting me."</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Let the survivor lead the conversation and respect their boundaries.</li>
                      <li>Don't push for details or ask "why" questions.</li>
                      <li>Validate feelings: "It's okay to feel however you feel."</li>
                      <li>Be aware of your own body language—avoid crossing arms, fidgeting, or looking away.</li>
                      <li>If you make a mistake, apologize and ask how you can do better.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Tip:</b> If you feel overwhelmed, it's okay to take a break and return to the conversation when you're ready to be fully present.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Language that Heals and Language that Hurts',
                content: (
                  <div>
                    <p>The words we choose can either help survivors feel safe and understood or add to their pain. Healing language is clear, direct, and free of judgment. Avoid phrases that imply blame, disbelief, or pressure. Instead, use statements that affirm the survivor's experience and autonomy. For example, "I believe you," "You didn't deserve this," and "You're not alone" are powerful. Avoid "Why didn't you…?" or "At least…" statements, which can feel dismissive. Be mindful of tone—gentle, steady voices are more reassuring. If you're unsure what to say, ask, "What would feel helpful right now?" or "Is there anything you need from me?"</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Affirm the survivor's courage in sharing their story. Acknowledge the difficulty of speaking up, and thank them for trusting you.</li>
                      <li>Don't offer unsolicited advice or try to "fix" things. Instead, ask what support would feel best.</li>
                      <li>Be careful with physical touch—even a hug should be offered, not assumed. Always ask for consent before any physical contact.</li>
                      <li>Use the survivor's own language for their experience, if they share it. Avoid labels or terms they haven't used themselves.</li>
                      <li>Remember that cultural, gender, and personal factors shape what feels supportive. What's comforting for one person may be distressing for another.</li>
                      <li>Be aware of microaggressions or subtle forms of invalidation, such as minimizing ("It could have been worse") or comparing ("That happened to my friend and she got over it").</li>
                      <li>When in doubt, ask: "Is it okay if I…?" or "How can I support you best?"</li>
                      <li>Follow up after your conversation. A simple message like "I'm thinking of you" can help a survivor feel less alone.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Best Practice:</b> If you're not sure, ask: "Is it okay if I…?" or "How can I support you best?"
                    </div>
                  </div>
                ),
              },
              {
                title: 'Everyday Advocacy: Speaking Up and Taking Action',
                content: (
                  <div>
                    <p>Advocacy isn't just for professionals. Anyone can be an advocate by challenging harmful myths, supporting survivor-led organizations, and creating safer spaces. This might mean correcting misinformation, sharing resources, or simply being a consistent, trustworthy presence. If you hear victim-blaming or see someone being dismissed, speak up if it's safe to do so. Advocacy also means respecting confidentiality and never sharing a survivor's story without permission. You can help by learning about local resources, volunteering, or supporting policy changes that protect survivors. Remember, advocacy is a journey—start with small steps and keep learning.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Share hotlines, counseling, and legal resources, but never pressure someone to use them. Offer options and let the survivor decide what feels right.</li>
                      <li>Model respectful language and boundaries in your own relationships. Others will notice and may follow your example.</li>
                      <li>Support survivor-led events, fundraisers, or awareness campaigns. Amplify survivor voices and stories (with their consent).</li>
                      <li>Educate yourself about intersectionality and how different identities affect survivor experiences. Understand that race, gender, sexuality, disability, and culture all shape how people experience and recover from sexual assault.</li>
                      <li>Encourage workplaces, schools, and communities to adopt survivor-centered policies. Advocate for trauma-informed training and clear reporting procedures.</li>
                      <li>Be patient—systemic change takes time, but every conversation and action matters.</li>
                      <li>Remember: Advocacy is not about being perfect, but about showing up, learning, and using your influence for good.</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Resource:</b> <a href="https://www.rainn.org/national-resources-sexual-assault-survivors-and-their-loved-ones" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: National Resources</a>
                    </div>
                  </div>
                ),
              },
              {
                title: 'Caring for Yourself as a Supporter',
                content: (
                  <div>
                    <p>Being a trauma-aware communicator can be emotionally demanding. It's important to care for your own well-being so you can sustainably support others. Self-care is a key part of trauma-aware advocacy.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Talk to a counselor or join a support group for allies.</li>
                      <li>Practice mindfulness, exercise, or creative activities to manage stress.</li>
                      <li>Set boundaries and take breaks when needed.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Tip:</b> Self-care is not selfish—it's essential for being a sustainable support to others.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Your Supportive Voice',
                content: (
                  <div>
                    <p>Reflect on what you've learned about supporting survivors. How might you use these skills to help others and create safer spaces? What challenges or questions do you still have? Consider how your words, actions, and presence can make a difference, even in small ways.</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>What does being a supportive ally mean to you?</li>
                      <li>How can you use your voice to advocate for survivors?</li>
                      <li>What self-care strategies will you use as a supporter?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Practice Responding: Supportive Words in Action',
                content: (
                  <div>
                    <p><b>Scenario:</b> Your friend Sam tells you, "I haven't been sleeping well since something happened at a party. I don't want to talk about it, but I feel really alone."</p>
                    <p>Type a supportive response you could say to Sam. Focus on validation, empathy, and not pressuring for details. When you submit, you'll see some example responses for inspiration.</p>
                    {/* Interactive input and feedback logic should be implemented in the SlideLesson component or a custom component */}
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(2)}
            completed={completed[2]}
            lessonKey="trauma-lesson-3"
            onUncomplete={() => {
              const updated = [...completed];
              updated[2] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 4: Understanding Consent in Communication */}
          <SlideLesson
            slides={[
              {
                title: 'What is Consent?',
                content: (
                  <div>
                    <p>Consent is a clear, enthusiastic, and ongoing agreement to participate in any activity, especially sexual activity. It must be freely given, informed, and can be withdrawn at any time. Myths about consent—such as "no means yes" or that consent is implied in relationships—are harmful and untrue. Trauma-aware communication means always seeking explicit consent and respecting boundaries, no matter the context.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Consent is not just the absence of "no"—it's the presence of "yes."</li>
                      <li>Consent must be given without pressure, manipulation, or fear.</li>
                      <li>Past consent does not guarantee future consent.</li>
                      <li>Consent can be revoked at any time, for any reason.</li>
                      <li>Trauma can affect how people communicate or interpret consent—be patient and check in often.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Communicating Boundaries',
                content: (
                  <div>
                    <p>Healthy boundaries are essential for safety and trust. Trauma-aware communication means asking about, listening to, and honoring boundaries—both your own and others'. Boundaries can be physical, emotional, digital, or sexual, and may change over time. Respecting a "no" is as important as celebrating a "yes."</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Ask open-ended questions: "What feels comfortable for you?"</li>
                      <li>Listen for both verbal and nonverbal cues.</li>
                      <li>Never guilt, pressure, or shame someone for their boundaries.</li>
                      <li>Share your own boundaries clearly and kindly.</li>
                      <li>Remember: Boundaries are a form of self-care and self-respect.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Nonverbal Cues and Checking In',
                content: (
                  <div>
                    <p>Communication isn't just words. Survivors may freeze, go silent, or use body language to signal discomfort. Trauma-aware allies pay attention to nonverbal cues and check in regularly. If you sense hesitation, pause and ask: "Are you okay with this?" or "Do you want to stop?"</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Look for signs of discomfort: tense posture, lack of eye contact, withdrawal.</li>
                      <li>Normalize pausing to check in, even if things seem fine.</li>
                      <li>Never assume consent based on silence or lack of resistance.</li>
                      <li>Be patient—trauma can make it hard to speak up.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Responding to "No" and Ambiguity',
                content: (
                  <div>
                    <p>"No" is a complete sentence. Trauma-aware communication means accepting "no" without argument, persuasion, or disappointment. If you're unsure, always err on the side of caution and stop. Ambiguity is not consent. If someone seems unsure, check in and offer space to decide.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Thank someone for expressing their boundary.</li>
                      <li>Don't take a "no" personally—respect is more important than getting your way.</li>
                      <li>If you feel rejected, process your feelings elsewhere—never pressure the other person.</li>
                      <li>Model healthy responses for others.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Consent in Ongoing Relationships',
                content: (
                  <div>
                    <p>Consent is just as important in long-term or committed relationships. Trauma, power dynamics, and past experiences can all affect comfort levels. Trauma-aware partners check in regularly, respect changing boundaries, and never assume consent is permanent.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Ask: "Is this still okay?" or "Do you want to keep going?"</li>
                      <li>Be open to hearing "no" at any time.</li>
                      <li>Discuss boundaries outside of intimate moments.</li>
                      <li>Support your partner's healing and autonomy.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Consent Conversations',
                content: (
                  <div>
                    <p>Friends, family, and allies can help normalize consent by modeling and supporting healthy conversations. If someone discloses a boundary violation, respond with belief, empathy, and resources—not judgment or blame.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Say: "Thank you for telling me. That wasn't your fault."</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Challenge myths and victim-blaming when you hear them.</li>
                      <li>Model consent in your own relationships and conversations.</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: 'Reflection: Consent and Communication',
                content: (
                  <div>
                    <p>Reflect on your own experiences with consent and boundaries. How has your understanding changed? What will you do differently in your relationships and conversations?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Practicing Consent Language',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're on a date and your partner seems quiet and withdrawn. Practice checking in by typing a supportive, consent-focused question or statement. After submitting, you'll see examples.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(3)}
            completed={completed[3]}
            lessonKey="trauma-lesson-4"
            onUncomplete={() => {
              const updated = [...completed];
              updated[3] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 5: Understanding Safe Touching */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Safe Touching',
                content: (
                  <div>
                    <p>Safe touching is a fundamental aspect of healthy relationships and safety. It's important to recognize that not all touch is safe, and that boundaries are personal and can change. Trauma-aware communication means being aware of your own body language and asking for consent before any physical contact.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Always ask for consent before touching someone, even if you're close or they're familiar.</li>
                      <li>Use gentle, non-threatening touch.</li>
                      <li>If someone pulls away or says "no," respect that boundary immediately.</li>
                      <li>If you're unsure, ask: "Is it okay if I…?" or "How can I show you I care?"</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, ask: "Is it okay if I…?" or "How can I show you I care?"
                    </div>
                  </div>
                ),
              },
              {
                title: 'Differentiating Safe from Unsafe Touching',
                content: (
                  <div>
                    <p>It's crucial to be able to recognize when touch is unsafe. This requires awareness and practice. Some common signs of unsafe touch include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Forceful or aggressive touch.</li>
                      <li>Touching someone without their consent.</li>
                      <li>Touching in a way that makes someone feel uncomfortable or scared.</li>
                      <li>Touching someone who is visibly distressed or in pain.</li>
                      <li>Touching someone who has explicitly said "no."</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Unsafe Touching',
                content: (
                  <div>
                    <p>If you encounter unsafe touch, your response is critical. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Safe Touching',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is unsafe, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Safe Touching',
                content: (
                  <div>
                    <p>Reflect on your own experiences with safe touching. How have your boundaries evolved? What are some specific situations where you might feel unsafe? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Safe Touching Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're at a party and someone you know tries to hug you. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(4)}
            completed={completed[4]}
            lessonKey="trauma-lesson-5"
            onUncomplete={() => {
              const updated = [...completed];
              updated[4] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 6: Understanding Digital Safety */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Digital Safety',
                content: (
                  <div>
                    <p>Digital communication can be a powerful tool for connection and support, but it also presents unique risks and challenges. It's important to be aware of how digital interactions can impact safety and consent. Trauma-aware communication means being mindful of digital boundaries and knowing how to respond to digital harassment or abuse.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Always ask for explicit consent before sharing personal information online.</li>
                      <li>Be cautious about sending or receiving explicit content.</li>
                      <li>Respect boundaries in online conversations and interactions.</li>
                      <li>If someone sends you unwanted or threatening messages, report them immediately.</li>
                      <li>Use privacy settings and block inappropriate users.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Recognizing Digital Harassment',
                content: (
                  <div>
                    <p>Digital harassment can take many forms, including: unwanted messages, stalking, doxing (sharing personal information), impersonation, and threats. It's important to recognize these as forms of abuse and respond appropriately.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Unwanted messages or comments.</li>
                      <li>Persistent, unwanted attention or requests.</li>
                      <li>Sharing personal information without consent.</li>
                      <li>Impersonation or false representation.</li>
                      <li>Threats or intimidation.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Digital Harassment',
                content: (
                  <div>
                    <p>If you encounter digital harassment, your response is critical. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Digital Safety',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is experiencing digital harassment, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Digital Safety',
                content: (
                  <div>
                    <p>Reflect on your own experiences with digital safety. How have your boundaries evolved? What are some specific situations where you might feel unsafe online? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Digital Safety Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You receive a message from someone you don't know asking for your phone number. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(5)}
            completed={completed[5]}
            lessonKey="trauma-lesson-6"
            onUncomplete={() => {
              const updated = [...completed];
              updated[5] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 7: Understanding Alcohol and Drugs */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Alcohol and Drugs',
                content: (
                  <div>
                    <p>Alcohol and drugs can significantly impair judgment and consent. It's important to be aware of how substances can affect communication and safety. Trauma-aware communication means being mindful of substance use and knowing how to respond to impaired consent.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Alcohol and drugs can make it harder to recognize unsafe situations or to communicate boundaries clearly.</li>
                      <li>They can also reduce inhibitions, making it easier to engage in unsafe behavior.</li>
                      <li>It's crucial to be aware of your own substance use and how it might impact your ability to consent.</li>
                      <li>If you're unsure, err on the side of caution and stop.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Recognizing Impaired Consent',
                content: (
                  <div>
                    <p>Impaired consent is a clear "no" from someone who is under the influence of alcohol or drugs. It's important to recognize this and respond appropriately. Some signs include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Someone who is visibly drunk or high.</li>
                      <li>Someone who is unable to communicate clearly or make decisions.</li>
                      <li>Someone who is aggressive or hostile.</li>
                      <li>Someone who is not responding to your communication.</li>
                      <li>Someone who is unable to give consent.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Impaired Consent',
                content: (
                  <div>
                    <p>If you encounter impaired consent, your response is critical. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Impaired Consent',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is impaired, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Alcohol and Drugs',
                content: (
                  <div>
                    <p>Reflect on your own experiences with alcohol and drugs. How have your boundaries evolved? What are some specific situations where you might feel unsafe when impaired? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Impaired Consent Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're at a party and someone you know is visibly drunk. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(6)}
            completed={completed[6]}
            lessonKey="trauma-lesson-7"
            onUncomplete={() => {
              const updated = [...completed];
              updated[6] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 8: Understanding Power Dynamics */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Power Dynamics',
                content: (
                  <div>
                    <p>Power dynamics can significantly influence consent and safety. It's important to recognize how power can be used to coerce or manipulate. Trauma-aware communication means being aware of power dynamics and knowing how to respond to coercion or manipulation.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Power can be subtle or overt. It can come from physical strength, social status, or emotional manipulation.</li>
                      <li>Coercion is when someone uses force, threats, or intimidation to get someone to do something they don't want to do.</li>
                      <li>Manipulation is when someone uses psychological tactics to influence someone's behavior or consent.</li>
                      <li>It's crucial to recognize when you are in a position of power and how to use it responsibly.</li>
                      <li>If you're unsure, err on the side of caution and stop.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Recognizing Coercion and Manipulation',
                content: (
                  <div>
                    <p>Coercion and manipulation can take many forms. Some common signs include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Forceful or aggressive behavior.</li>
                      <li>Threats or intimidation.</li>
                      <li>Psychological manipulation (gaslighting, false promises, etc.).</li>
                      <li>Using power to force someone to do something they don't want to do.</li>
                      <li>Making someone feel guilty or pressured to say "yes."</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Coercion and Manipulation',
                content: (
                  <div>
                    <p>If you encounter coercion or manipulation, your response is critical. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Power Dynamics',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is experiencing coercion or manipulation, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Power Dynamics',
                content: (
                  <div>
                    <p>Reflect on your own experiences with power dynamics. How have your boundaries evolved? What are some specific situations where you might feel unsafe when in a position of power? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Power Dynamics Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're at a party and someone you know is trying to pressure you to do something you don't want to do. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(7)}
            completed={completed[7]}
            lessonKey="trauma-lesson-8"
            onUncomplete={() => {
              const updated = [...completed];
              updated[7] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 9: Understanding Boundaries */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Boundaries',
                content: (
                  <div>
                    <p>Boundaries are essential for safety and self-respect. They define what we will and won't tolerate. Trauma-aware communication means being aware of your own boundaries and respecting them, as well as respecting others' boundaries. Boundaries can be physical, emotional, digital, or sexual, and may change over time.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Physical boundaries: "I don't want to be touched here."</li>
                      <li>Emotional boundaries: "I need space after this conversation."</li>
                      <li>Digital boundaries: "I don't want to receive messages from you."</li>
                      <li>Sexual boundaries: "I don't want to have sex tonight."</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> Boundaries are personal and can change. Review and update them as your needs evolve.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Setting and Communicating Boundaries',
                content: (
                  <div>
                    <p>Setting boundaries is a skill. It's important to be assertive and clear about your boundaries. Some effective ways to set boundaries include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Ask for consent before any physical contact.</li>
                      <li>Express your feelings and needs clearly.</li>
                      <li>Be direct and firm when saying "no."</li>
                      <li>Share your boundaries with trusted people.</li>
                      <li>Practice saying "no" to small, manageable requests.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Respecting Boundaries',
                content: (
                  <div>
                    <p>Respecting boundaries means honoring someone's "no" and not pressuring them to change their mind. It's important to be patient and empathetic when someone says "no."</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Never guilt, pressure, or shame someone for their boundaries.</li>
                      <li>Respect a "no" even if you disagree or don't understand.</li>
                      <li>If someone changes their mind, respect that decision.</li>
                      <li>If someone says "no" repeatedly, believe them.</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "I respect your boundary. I won't pressure you to change your mind."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Boundary Violations',
                content: (
                  <div>
                    <p>If someone violates your boundary, your response is important. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Boundary Setting',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is setting or respecting boundaries, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Boundaries',
                content: (
                  <div>
                    <p>Reflect on your own experiences with boundaries. How have your boundaries evolved? What are some specific situations where you might feel unsafe when setting boundaries? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Boundary Setting Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're at a party and someone you know is setting a boundary. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(8)}
            completed={completed[8]}
            lessonKey="trauma-lesson-9"
            onUncomplete={() => {
              const updated = [...completed];
              updated[8] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
          {/* Minilesson 10: Understanding Consent in Relationships */}
          <SlideLesson
            slides={[
              {
                title: 'Understanding Consent in Relationships',
                content: (
                  <div>
                    <p>Consent is not just for one-time encounters. It's a fundamental aspect of healthy, respectful, and safe relationships. Trauma-aware communication means always seeking explicit consent and respecting changing boundaries in long-term or committed relationships.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Consent must be freely given, informed, and can be withdrawn at any time.</li>
                      <li>Past consent does not guarantee future consent.</li>
                      <li>Consent can be revoked at any time, for any reason.</li>
                      <li>It's important to check in regularly and respect changing boundaries.</li>
                      <li>If you're unsure, err on the side of caution and stop.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Consent in Ongoing Relationships',
                content: (
                  <div>
                    <p>Consent is just as important in long-term or committed relationships. Trauma, power dynamics, and past experiences can all affect comfort levels. Trauma-aware partners check in regularly, respect changing boundaries, and never assume consent is permanent.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>Ask: "Is this still okay?" or "Do you want to keep going?"</li>
                      <li>Be open to hearing "no" at any time.</li>
                      <li>Discuss boundaries outside of intimate moments.</li>
                      <li>Support your partner's healing and autonomy.</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Responding to Boundary Violations in Relationships',
                content: (
                  <div>
                    <p>If someone violates your boundary in a relationship, your response is critical. It's important to be assertive and direct, but also calm and respectful. Some effective responses include:</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>"Stop."</li>
                      <li>"That's not okay."</li>
                      <li>"I don't want that."</li>
                      <li>"Please respect my boundaries."</li>
                      <li>"I need to leave."</li>
                    </ul>
                    <div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded">
                      <b>Script:</b> "Stop. That's not okay. I don't want that. Please respect my boundaries. I need to leave."
                    </div>
                  </div>
                ),
              },
              {
                title: 'Supporting Others in Consent Conversations in Relationships',
                content: (
                  <div>
                    <p>If you witness or are involved in a situation where someone is setting or respecting boundaries in a relationship, it's important to respond with empathy and support. This might mean intervening, offering resources, or simply being a witness to their experience.</p>
                    <ul className="list-disc ml-6 my-2">
                      <li>If you can, intervene safely and assertively.</li>
                      <li>Offer to help find support or resources.</li>
                      <li>Listen to their experience without judgment.</li>
                      <li>Encourage them to speak up and seek help.</li>
                    </ul>
                    <div className="my-2 p-3 bg-green-50 border-l-4 border-green-300 rounded">
                      <b>Best Practice:</b> If you're unsure, err on the side of caution and stop. It's better to be safe than sorry.
                    </div>
                  </div>
                ),
              },
              {
                title: 'Reflection: Consent in Relationships',
                content: (
                  <div>
                    <p>Reflect on your own experiences with consent and relationships. How have your boundaries evolved? What are some specific situations where you might feel unsafe when in a relationship? How can you advocate for yourself or others to feel safe?</p>
                    <ul className="list-disc ml-6 mt-2">
                      <li>How do you communicate your boundaries?</li>
                      <li>What makes it hard to say or hear "no"?</li>
                      <li>How can you support others in consent conversations?</li>
                    </ul>
                    <div className="my-2 p-3 bg-yellow-50 border-l-4 border-yellow-300 rounded">
                      <b>Tip:</b> Reflection helps you grow as an ally. Consider journaling or sharing your thoughts with a trusted friend or mentor.
                    </div>
                  </div>
                ),
                isReflection: true,
              },
              {
                title: 'Interactive: Consent in Relationships Practice',
                content: (
                  <div>
                    <p><b>Scenario:</b> You're in a committed relationship and your partner is setting a boundary. Practice saying "no" and explaining why. Then, type a response you could say if they persisted.</p>
                  </div>
                ),
                isInteractive: true,
              },
            ]}
            onComplete={() => handleComplete(9)}
            completed={completed[9]}
            lessonKey="trauma-lesson-10"
            onUncomplete={() => {
              const updated = [...completed];
              updated[9] = false;
              setCompleted(updated);
              if (typeof window !== 'undefined') {
                const saved = localStorage.getItem(PROGRESS_KEY);
                const allProgress = saved ? JSON.parse(saved) : {};
                allProgress[TRACK_KEY] = updated;
                localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
              }
            }}
          />
        </section>
        {/* Badge Modal */}
        {showBadge && (
          <BadgeEarnedModal
            badgeName="Trauma-Informed Communicator"
            description="You've completed the Trauma-Aware Communication track!"
            onClose={() => setShowBadge(false)}
          />
        )}
      </div>
    </div>
  );
} 