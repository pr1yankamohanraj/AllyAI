import React from 'react';
import SlideLesson from '../components/SlideLesson';
// Placeholder imports for interactives
// You would implement these as needed
// import PeerSupportScenarioExplorer from '../components/PeerSupportScenarioExplorer';
// ... (other interactive imports)

const lessons = [
  // 1. Foundations of Peer Support
  {
    lessonKey: 'peer-lesson-1',
    slides: [
      { title: 'What is Peer Support?', content: <div><p>Peer support is emotional, social, and practical help provided by people with lived experience. For sexual assault survivors, peer support can break isolation, foster hope, and offer understanding that professionals may not provide. It is rooted in mutual respect, shared experience, and empowerment.</p></div> },
      { title: 'The Power of Lived Experience', content: <div><p>Survivors often trust peers who have "been there." Lived experience creates a unique bond, reduces shame, and helps survivors feel less alone. Peer supporters can validate feelings and model resilience.</p></div> },
      { title: 'Principles of Trauma-Informed Support', content: <div><ul className="list-disc ml-6 my-2"><li>Safety: Creating a space where survivors feel physically and emotionally safe.</li><li>Trustworthiness: Being reliable and consistent.</li><li>Choice: Respecting survivors' autonomy and decisions.</li><li>Collaboration: Working together, not "fixing" the survivor.</li><li>Empowerment: Focusing on strengths and possibilities.</li></ul></div> },
      { title: 'Boundaries in Peer Support', content: <div><p>Healthy boundaries protect both the supporter and survivor. Boundaries include confidentiality, time limits, and emotional limits. Setting boundaries prevents burnout and maintains trust.</p></div> },
      { title: 'Confidentiality & Trust', content: <div><p>Confidentiality is key to building trust. Explain what you can and cannot keep private (e.g., mandatory reporting for imminent harm). Always be honest about your limits.</p></div> },
      { title: 'Common Myths About Supporting Survivors', content: <div><ul className="list-disc ml-6 my-2"><li>Myth: You have to fix it. Fact: Your presence is enough.</li><li>Myth: You need all the answers. Fact: Listening is more important than advice.</li><li>Myth: Talking about it makes it worse. Fact: Sharing can be healing if the survivor chooses.</li></ul></div> },
      { title: 'The Impact of Sexual Assault', content: <div><p>Sexual assault affects survivors emotionally, physically, socially, and legally. Reactions vary: some may feel anger, fear, shame, or numbness. Understanding this helps you support without judgment.</p></div> },
      { title: 'The Role of Allies', content: <div><p>Allies offer presence, not solutions. They listen, validate, and respect the survivor's pace. Allies do not pressure, judge, or take over the survivor's choices.</p></div> },
      { title: 'Reflection: What Does Support Mean to You?', content: <div><p>Think of a time you felt truly supported. What made it meaningful?</p></div>, isReflection: true },
      { title: 'Interactive: Peer Support Scenario Explorer', content: (props: { onComplete: () => void }) => <div>Interactive scenario placeholder. (Implement PeerSupportScenarioExplorer here.)</div>, isInteractive: true },
    ],
  },
  // 2. The Art of Active Listening
  {
    lessonKey: 'peer-lesson-2',
    slides: [
      { title: 'What is Active Listening?', content: <div><p>Active listening means giving your full attention, showing empathy, and responding without judgment. It is the foundation of effective peer support for sexual assault survivors.</p></div> },
      { title: 'Barriers to Listening', content: <div><ul className="list-disc ml-6 my-2"><li>Internal: Anxiety, bias, assumptions.</li><li>External: Distractions, noise, interruptions.</li><li>Cultural: Different norms for communication and silence.</li></ul></div> },
      { title: 'Verbal & Nonverbal Cues', content: <div><p>Nonverbal cues (eye contact, posture, facial expression) and verbal cues (tone, pace, silence) show you are present and engaged. Survivors notice these signals.</p></div> },
      { title: 'Reflective Listening Techniques', content: <div><ul className="list-disc ml-6 my-2"><li>Paraphrasing: "It sounds like..."</li><li>Summarizing: "What I’m hearing is..."</li><li>Clarifying: "Can you tell me more about..."</li></ul></div> },
      { title: 'Validating Emotions', content: <div><p>Validation means acknowledging feelings without judgment. Phrases like "I believe you" and "It’s not your fault" are powerful for survivors.</p></div> },
      { title: 'Avoiding Common Pitfalls', content: <div><ul className="list-disc ml-6 my-2"><li>Don’t interrupt or rush to advice.</li><li>Don’t judge or minimize feelings.</li><li>Don’t share your own story unless asked.</li></ul></div> },
      { title: 'Listening to Trauma', content: <div><p>Trauma can affect memory, speech, and emotional expression. Survivors may pause, repeat, or struggle to find words. Patience and presence are key.</p></div> },
      { title: 'Listening When You Disagree or Feel Uncomfortable', content: <div><p>It’s normal to feel discomfort. Focus on the survivor’s needs, not your own reactions. Take a breath and stay present.</p></div> },
      { title: 'Reflection: When Did You Feel Heard?', content: <div><p>Describe a time someone really listened to you. How did it feel?</p></div>, isReflection: true },
      { title: 'Interactive: Active Listening Roleplay', content: (props: { onComplete: () => void }) => <div>Interactive roleplay placeholder. (Implement ActiveListeningRoleplay here.)</div>, isInteractive: true },
    ],
  },
  // 3. Responding to Disclosure
  {
    lessonKey: 'peer-lesson-3',
    slides: [
      { title: 'What is a Disclosure?', content: <div><p>A disclosure is when a survivor chooses to share their experience of sexual assault. Disclosures can be planned or spontaneous, and may happen long after the event. How you respond can have a lasting impact on the survivor’s healing journey.</p></div> },
      { title: 'Immediate Reactions Matter', content: <div><p>The first words and body language you use matter. “I believe you” and “Thank you for telling me” are powerful. Avoid shock, disbelief, or pressing for details.</p></div> },
      { title: 'What to Say (and Not Say)', content: <div><ul className="list-disc ml-6 my-2"><li>Say: “I’m here for you.” “It’s not your fault.” “You’re not alone.”</li><li>Don’t say: “Why didn’t you…?” “Are you sure?” “It could have been worse.”</li></ul></div> },
      { title: 'Managing Your Own Emotions', content: <div><p>It’s normal to feel shock, anger, or helplessness. Take a breath, focus on the survivor, and seek your own support later if needed. Don’t make the conversation about your feelings.</p></div> },
      { title: 'Respecting Autonomy', content: <div><p>Let the survivor lead the conversation. Don’t push for details or decisions. Respect their pace and choices, even if you disagree.</p></div> },
      { title: 'Supporting Without Pressuring', content: <div><p>Offer options, not instructions. “Would you like to talk to an advocate?” is better than “You should report this.”</p></div> },
      { title: 'Cultural Sensitivity in Disclosure', content: <div><p>Cultural background, family, and community can affect how and when survivors disclose. Be aware of your own biases and ask what support feels safe for them.</p></div> },
      { title: 'When to Seek Help', content: <div><p>If a survivor is in immediate danger or at risk of self-harm, seek professional help. Know your local resources and crisis lines.</p></div> },
      { title: 'Reflection: How Would You Want Someone to Respond?', content: <div><p>If you disclosed something hard, what would you want to hear?</p></div>, isReflection: true },
      { title: 'Interactive: Disclosure Response Simulator', content: (props: { onComplete: () => void }) => <div>Interactive disclosure simulator placeholder. (Implement DisclosureResponseSimulator here.)</div>, isInteractive: true },
    ],
  },
  // 4. Validation & Empathy
  {
    lessonKey: 'peer-lesson-4',
    slides: [
      { title: 'What is Validation?', content: <div><p>Validation is the act of recognizing and affirming another person’s feelings, thoughts, or experiences. For survivors, validation is a powerful antidote to shame and self-blame.</p></div> },
      { title: 'Empathy vs. Sympathy', content: <div><p>Empathy is feeling with someone; sympathy is feeling for them. Empathy builds connection, while sympathy can create distance or pity.</p></div> },
      { title: 'Validating Without Agreeing', content: <div><p>You can validate someone’s feelings even if you don’t fully understand or agree with their perspective. “It makes sense you’d feel that way” is validating.</p></div> },
      { title: 'Words that Heal', content: <div><ul className="list-disc ml-6 my-2"><li>“I believe you.”</li><li>“You’re not alone.”</li><li>“It’s okay to feel that way.”</li><li>“Thank you for trusting me.”</li></ul></div> },
      { title: 'Nonverbal Validation', content: <div><p>Sometimes, presence, eye contact, and silence are more validating than words. Survivors may need space or quiet support.</p></div> },
      { title: 'Pitfalls: Toxic Positivity & Minimization', content: <div><ul className="list-disc ml-6 my-2"><li>“At least…”</li><li>“Stay positive!”</li><li>“It could be worse.”</li></ul><p>These phrases can minimize pain and shut down sharing.</p></div> },
      { title: 'Empathy Fatigue & Self-Care', content: <div><p>Supporting survivors can be emotionally taxing. Notice signs of empathy fatigue (numbness, irritability, exhaustion) and practice self-care.</p></div> },
      { title: 'Validation in Crisis', content: <div><p>In crisis, validation is even more important. “I’m here with you” or “You’re safe right now” can help ground someone who is overwhelmed.</p></div> },
      { title: 'Reflection: When Did You Feel Validated?', content: <div><p>Recall a time someone validated your feelings. What did they do?</p></div>, isReflection: true },
      { title: 'Interactive: Validation Practice Lab', content: (props: { onComplete: () => void }) => <div>Interactive validation lab placeholder. (Implement ValidationPracticeLab here.)</div>, isInteractive: true },
    ],
  },
  // 5. Crisis Support & Safety
  {
    lessonKey: 'peer-lesson-5',
    slides: [
      { title: 'What is a Crisis?', content: <div><p>A crisis is any situation where someone feels overwhelmed, unsafe, or unable to cope. For sexual assault survivors, triggers, flashbacks, or new disclosures can all cause crisis.</p></div> },
      { title: 'Recognizing Crisis Signs', content: <div><ul className="list-disc ml-6 my-2"><li>Emotional: panic, anger, numbness.</li><li>Behavioral: withdrawal, agitation, self-harm.</li><li>Physical: shaking, sweating, rapid heartbeat.</li></ul></div> },
      { title: 'Grounding Techniques', content: <div><ul className="list-disc ml-6 my-2"><li>5-4-3-2-1 senses exercise</li><li>Deep breathing</li><li>Holding a comforting object</li><li>Describing surroundings</li></ul><p>Grounding helps bring someone back to the present.</p></div> },
      { title: 'Safety Planning Basics', content: <div><p>Safety planning means helping someone identify risks and steps to stay safe. This can include safe contacts, places, and coping strategies.</p></div> },
      { title: 'When to Call for Help', content: <div><p>If someone is at risk of harm to self or others, call a crisis line or emergency services. Know your local resources and don’t hesitate to get help.</p></div> },
      { title: 'Supporting Without Escalating', content: <div><p>Stay calm, speak softly, and avoid sudden movements. Don’t argue or try to “snap” someone out of crisis.</p></div> },
      { title: 'Respecting Boundaries in Crisis', content: <div><p>Always ask before touching or making decisions for someone in crisis. “Can I sit with you?” or “Would you like a glass of water?”</p></div> },
      { title: 'After the Crisis: Debrief & Support', content: <div><p>Check in after a crisis. “How are you feeling now?” Offer ongoing support and resources.</p></div> },
      { title: 'Reflection: How Do You Respond to Crisis?', content: <div><p>What’s your first instinct in a crisis? How can you ground yourself?</p></div>, isReflection: true },
      { title: 'Interactive: Crisis Response Simulator', content: (props: { onComplete: () => void }) => <div>Interactive crisis simulator placeholder. (Implement CrisisResponseSimulator here.)</div>, isInteractive: true },
    ],
  },
  // 6. Supporting Different Identities
  {
    lessonKey: 'peer-lesson-6',
    slides: [
      { title: 'Intersectionality & Sexual Assault', content: <div><p>Intersectionality means recognizing that survivors have multiple identities (race, gender, sexuality, disability, etc.) that shape their experiences of assault and support.</p></div> },
      { title: 'Barriers to Support for Marginalized Groups', content: <div><ul className="list-disc ml-6 my-2"><li>Systemic: racism, sexism, homophobia, ableism.</li><li>Cultural: stigma, family pressure, language barriers.</li><li>Personal: fear of not being believed, past trauma.</li></ul></div> },
      { title: 'Culturally Responsive Support', content: <div><p>Ask about and respect cultural values, beliefs, and practices. Don’t assume what someone needs—ask and listen.</p></div> },
      { title: 'LGBTQ+ Survivors', content: <div><p>LGBTQ+ survivors may face unique challenges, such as outing, discrimination, or lack of affirming resources. Use inclusive language and validate their identities.</p></div> },
      { title: 'Supporting Male & Nonbinary Survivors', content: <div><p>Male and nonbinary survivors often face disbelief or minimization. Affirm that anyone can be a survivor and deserves support.</p></div> },
      { title: 'Disability & Neurodiversity', content: <div><p>Survivors with disabilities may need accommodations (e.g., communication aids, physical access). Neurodiverse survivors may process trauma differently—be patient and flexible.</p></div> },
      { title: 'Language Access & Interpretation', content: <div><p>Offer interpretation or translation if needed. Don’t use children or abusers as interpreters. Written resources should be accessible.</p></div> },
      { title: 'Religious & Community Considerations', content: <div><p>Faith and community can be sources of support or barriers. Ask what role, if any, faith plays in the survivor’s healing.</p></div> },
      { title: 'Reflection: Your Own Identity & Bias', content: <div><p>How do your identities shape your support style? Where might you have blind spots?</p></div>, isReflection: true },
      { title: 'Interactive: Identity-Aware Support Scenario', content: (props: { onComplete: () => void }) => <div>Interactive identity scenario placeholder. (Implement IdentityAwareSupportScenario here.)</div>, isInteractive: true },
    ],
  },
  // 7. Boundaries & Self-Care for Supporters
  {
    lessonKey: 'peer-lesson-7',
    slides: [
      { title: 'Why Boundaries Matter', content: <div><p>Boundaries protect both the supporter and survivor. They prevent burnout, maintain trust, and ensure support is sustainable.</p></div> },
      { title: 'Types of Boundaries', content: <div><ul className="list-disc ml-6 my-2"><li>Emotional: not taking on others’ feelings as your own.</li><li>Physical: respecting personal space and touch.</li><li>Time: setting limits on availability.</li><li>Digital: privacy in online communication.</li></ul></div> },
      { title: 'Setting Boundaries with Compassion', content: <div><p>Use “I” statements and be honest. “I want to support you, but I need to take care of myself too.”</p></div> },
      { title: 'Recognizing Burnout & Compassion Fatigue', content: <div><p>Signs include exhaustion, irritability, numbness, and withdrawal. Take breaks and seek support for yourself.</p></div> },
      { title: 'Self-Care Strategies', content: <div><ul className="list-disc ml-6 my-2"><li>Rest and sleep</li><li>Healthy eating</li><li>Movement</li><li>Creative outlets</li><li>Connecting with your own support network</li></ul></div> },
      { title: 'Seeking Supervision & Support', content: <div><p>It’s okay to ask for help. Supervision, peer support groups, or therapy can help you process your experiences as a supporter.</p></div> },
      { title: 'Balancing Support & Your Own Needs', content: <div><p>It’s not selfish to prioritize your own well-being. You can’t pour from an empty cup.</p></div> },
      { title: 'Repairing Boundary Ruptures', content: <div><p>If you cross a boundary, apologize and discuss how to prevent it in the future. Repair builds trust.</p></div> },
      { title: 'Reflection: Your Boundaries', content: <div><p>Where do you need stronger boundaries in your support work?</p></div>, isReflection: true },
      { title: 'Interactive: Boundary-Setting Practice', content: (props: { onComplete: () => void }) => <div>Interactive boundary practice placeholder. (Implement BoundarySettingPractice here.)</div>, isInteractive: true },
    ],
  },
  // 8. Navigating Systems with Survivors
  {
    lessonKey: 'peer-lesson-8',
    slides: [
      { title: 'Medical, Legal, and Campus Systems', content: <div><p>Survivors may need to navigate hospitals, police, courts, or campus offices. Each system has its own rules, language, and barriers. Allies can help demystify these systems.</p></div> },
      { title: 'How to Be an Advocate in Appointments', content: <div><p>Offer to accompany survivors, take notes, and ask questions. Respect their choices and privacy at all times.</p></div> },
      { title: 'Supporting with Paperwork & Procedures', content: <div><p>Help with forms, reports, and logistics. Don’t take over—ask how you can help.</p></div> },
      { title: 'Understanding Confidentiality & Reporting', content: <div><p>Know what must be reported (e.g., child abuse, imminent harm) and what is confidential. Explain these limits to survivors.</p></div> },
      { title: 'Accompanying Survivors to Appointments', content: <div><p>Be present, listen, and offer comfort. Let the survivor lead the conversation with professionals.</p></div> },
      { title: 'Barriers in Systems', content: <div><ul className="list-disc ml-6 my-2"><li>Long waits</li><li>Complex paperwork</li><li>Language barriers</li><li>Discrimination</li></ul><p>Validate frustration and help problem-solve.</p></div> },
      { title: 'Empowering Survivor Choice', content: <div><p>Support survivors’ decisions, even if you disagree. Autonomy is key to healing.</p></div> },
      { title: 'When to Step Back', content: <div><p>Know your limits. Sometimes, professionals or advocates are better equipped to help. Offer to connect survivors to these resources.</p></div> },
      { title: 'Reflection: Your Role in Systems', content: <div><p>What’s your comfort level with systems? Where do you need more knowledge?</p></div>, isReflection: true },
      { title: 'Interactive: System Navigation Scenario', content: (props: { onComplete: () => void }) => <div>Interactive system navigation placeholder. (Implement SystemNavigationScenario here.)</div>, isInteractive: true },
    ],
  },
  // 9. Communication Skills for Allies
  {
    lessonKey: 'peer-lesson-9',
    slides: [
      { title: 'Assertive vs. Passive/Passive-Aggressive Communication', content: <div><p>Assertive communication is clear, direct, and respectful. It helps set boundaries and express needs without blame or aggression.</p></div> },
      { title: 'Using “I” Statements', content: <div><p>“I feel… when… because…” statements help express your feelings and needs without blaming others. They invite dialogue and understanding.</p></div> },
      { title: 'Open-Ended Questions', content: <div><p>Ask questions that invite survivors to share at their own pace. “How are you feeling?” “What would be helpful right now?”</p></div> },
      { title: 'Mirroring & Paraphrasing', content: <div><p>Repeat or rephrase what you hear to show understanding. “It sounds like you’re saying…”</p></div> },
      { title: 'Managing Difficult Conversations', content: <div><p>Stay calm, listen, and validate. If emotions run high, take a break and return to the conversation later.</p></div> },
      { title: 'Apologizing & Repairing', content: <div><p>If you make a mistake, apologize sincerely. “I’m sorry I said that. I want to support you better.”</p></div> },
      { title: 'Nonverbal Communication', content: <div><p>Body language, facial expressions, and tone all communicate support or discomfort. Be aware of your signals.</p></div> },
      { title: 'Digital Communication', content: <div><p>Text, chat, and email can be supportive, but lack nonverbal cues. Be clear, patient, and check in about preferences.</p></div> },
      { title: 'Reflection: Your Communication Strengths', content: <div><p>What’s your strongest communication skill? What do you want to improve?</p></div>, isReflection: true },
      { title: 'Interactive: Communication Skills Lab', content: (props: { onComplete: () => void }) => <div>Interactive communication lab placeholder. (Implement CommunicationSkillsLab here.)</div>, isInteractive: true },
    ],
  },
  // 10. Becoming a Peer Support Leader
  {
    lessonKey: 'peer-lesson-10',
    slides: [
      { title: 'What is Peer Leadership?', content: <div><p>Peer leaders support, mentor, and inspire others. They model trauma-informed care, set boundaries, and foster inclusive communities.</p></div> },
      { title: 'Mentoring New Supporters', content: <div><p>Mentors guide new supporters, share knowledge, and encourage self-care. They help others grow without taking over.</p></div> },
      { title: 'Facilitating Support Groups', content: <div><p>Group leaders create safe, respectful spaces for sharing. They set ground rules, manage group dynamics, and ensure everyone is heard.</p></div> },
      { title: 'Advocacy & Community Change', content: <div><p>Peer leaders can advocate for policy change, raise awareness, and build survivor-centered resources in their communities.</p></div> },
      { title: 'Ethics & Responsibilities of Leadership', content: <div><p>Leaders uphold confidentiality, boundaries, and respect. They model ethical behavior and address issues promptly.</p></div> },
      { title: 'Building Inclusive Communities', content: <div><p>Inclusion means welcoming all survivors, regardless of identity or experience. Leaders challenge stigma and foster belonging.</p></div> },
      { title: 'Handling Conflict & Group Dynamics', content: <div><p>Conflicts happen. Leaders mediate, listen, and help the group find solutions. They address harm and repair trust.</p></div> },
      { title: 'Sustaining Your Leadership', content: <div><p>Prevent burnout by delegating, seeking support, and celebrating successes. Leadership is a journey, not a solo act.</p></div> },
      { title: 'Reflection: Your Leadership Journey', content: <div><p>What kind of leader do you want to be? What values will guide you?</p></div>, isReflection: true },
      { title: 'Interactive: Peer Leadership Challenge', content: (props: { onComplete: () => void }) => <div>Interactive leadership challenge placeholder. (Implement PeerLeadershipChallenge here.)</div>, isInteractive: true },
    ],
  },
];

export default function PeerSupportActiveListeningPage() {
  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Peer Support & Active Listening Bootcamp</h1>
          <p className="text-xl mb-6">Learn how to really listen, validate, and sit with someone in crisis—without trying to “fix” them. This journey is packed with interactive tools, real-world scenarios, and practical skills for allies and students, with a focus on supporting sexual assault survivors.</p>
        </section>
        <section className="space-y-8">
          {lessons.map((lesson, idx) => (
            <SlideLesson
              key={lesson.lessonKey}
              slides={lesson.slides}
              lessonKey={lesson.lessonKey}
            />
          ))}
        </section>
      </div>
    </div>
  );
} 