"use client";
import React, { useState, useEffect } from 'react';
import SlideLesson from '../components/SlideLesson';
import AllySimulator from '../components/AllySimulator';
import RoleplayGame from '../components/RoleplayGame';
import EmpathyEchoGame from '../components/EmpathyEchoGame';
import TriggerActivity from '../components/TriggerActivity';
import MirrorModePractice from '../components/MirrorModePractice';
import PromptWorkshop from '../components/PromptWorkshop';
import NavigationPlanBuilder from '../components/CaseFileExplorer';
import AdvocateOutreachSimulator from '../components/AdvocateOutreachSimulator';
import SystemNavigationHelper from '../components/SystemNavigationHelper';
import CommunicationSkillsLab from '../components/CommunicationSkillsLab';
import BoundarySettingPracticeLab from '../components/BoundarySettingPracticeLab';
import PeerLeadershipChallengeLab from '../components/PeerLeadershipChallengeLab';
import BadgeEarnedModal from '../components/BadgeEarnedModal';

// Interactive slide wrappers (onComplete is now optional)
function PeerSupportScenarioExplorerSlide({ onComplete }: { onComplete?: () => void }) {
  return <AllySimulator onComplete={onComplete} />;
}
function ActiveListeningRoleplaySlide({ onComplete }: { onComplete?: () => void }) {
  return <RoleplayGame />;
}
function DisclosureResponseSimulatorSlide({ onComplete }: { onComplete?: () => void }) {
  // Optionally, customize AllySimulator with a different scenario for disclosure response
  return <AllySimulator />;
}
function ValidationPracticeLabSlide({ onComplete }: { onComplete?: () => void }) {
  return <EmpathyEchoGame onComplete={onComplete} />;
}
function CrisisResponseSimulatorSlide({ onComplete }: { onComplete?: () => void }) {
  return <TriggerActivity onComplete={onComplete} />;
}
function IdentityAwareSupportScenarioSlide({ onComplete }: { onComplete?: () => void }) {
  return <MirrorModePractice onComplete={onComplete} />;
}
function BoundarySettingPracticeSlide({ onComplete }: { onComplete?: () => void }) {
  return <BoundarySettingPracticeLab onComplete={onComplete} />;
}
function SystemNavigationScenarioSlide({ onComplete }: { onComplete?: () => void }) {
  return <SystemNavigationHelper onComplete={onComplete} />;
}
function CommunicationSkillsLabSlide({ onComplete }: { onComplete?: () => void }) {
  return <CommunicationSkillsLab onComplete={onComplete} />;
}
function PeerLeadershipChallengeSlide({ onComplete }: { onComplete?: () => void }) {
  return <PeerLeadershipChallengeLab onComplete={onComplete} />;
}

const lessons = [
  // 1. Foundations of Peer Support (expanded)
  {
    lessonKey: 'peer-lesson-1',
    slides: [
      {
        title: 'What is Peer Support?',
        content: (
          <div>
            <p>
              Peer support is a unique form of help that comes from people who have lived through similar experiences. For sexual assault survivors, peer support means connecting with others who truly understand the emotional, social, and practical challenges of healing. Unlike professional counseling, peer support is based on mutual respect, shared experience, and a sense of community.
            </p>
            <p>
              Peer support can take many forms: one-on-one conversations, support groups, online communities, or even informal check-ins. The goal is not to "fix" someone, but to walk alongside them, offering empathy, validation, and hope.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Peer support is voluntary and survivor-led.</li>
              <li>It is rooted in equality, not hierarchy.</li>
              <li>It can help reduce isolation, shame, and self-blame.</li>
              <li>It empowers survivors to make their own choices.</li>
            </ul>
            <p>
              Research shows that peer support can improve mental health, increase resilience, and help survivors feel less alone. It is a powerful tool for healing and empowerment.
            </p>
          </div>
        )
      },
      {
        title: 'The Power of Lived Experience',
        content: (
          <div>
            <p>
              Survivors often say that the most helpful support comes from people who have "been there." Lived experience creates a unique bond and a level of understanding that is hard to find elsewhere. When a survivor talks to a peer, they know they are not being judged or pitied—they are being understood.
            </p>
            <p>
              Lived experience means you can:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Validate feelings that others might dismiss.</li>
              <li>Share coping strategies that worked for you (without prescribing them).</li>
              <li>Model resilience and hope, showing that healing is possible.</li>
              <li>Break the silence and stigma that often surround sexual assault.</li>
            </ul>
            <p>
              Example: "When I was struggling, hearing from another survivor that my reactions were normal made all the difference. It helped me believe I could get through it too."
            </p>
          </div>
        )
      },
      {
        title: 'Principles of Trauma-Informed Support',
        content: (
          <div>
            <p>
              Trauma-informed support means understanding how trauma affects survivors and shaping your support to avoid re-traumatization. The five core principles are:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Safety:</b> Create a space where survivors feel physically and emotionally safe. This means respecting boundaries, privacy, and comfort levels.</li>
              <li><b>Trustworthiness:</b> Be reliable, consistent, and honest. Follow through on what you say.</li>
              <li><b>Choice:</b> Respect survivors' autonomy. Let them make their own decisions about what to share and what steps to take.</li>
              <li><b>Collaboration:</b> Work together as equals. Avoid taking over or making decisions for the survivor.</li>
              <li><b>Empowerment:</b> Focus on strengths and possibilities. Remind survivors of their resilience and capacity for healing.</li>
            </ul>
            <p>
              Trauma-informed support is not just a checklist—it's a mindset. It means always asking, "How can I make this safer and more empowering for the survivor?"
            </p>
          </div>
        )
      },
      {
        title: 'Boundaries in Peer Support',
        content: (
          <div>
            <p>
              Healthy boundaries are essential for both supporters and survivors. Boundaries help prevent burnout, maintain trust, and ensure that support is sustainable.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Confidentiality: Only share what the survivor has given you permission to share.</li>
              <li>Time: Set limits on how much time you can give, and stick to them.</li>
              <li>Emotional limits: Know when you need to step back and take care of yourself.</li>
              <li>Role clarity: Remember, you are a peer, not a therapist or rescuer.</li>
            </ul>
            <p>
              Example: "I care about you and want to support you, but I also need to take care of my own well-being. Let's check in again tomorrow."
            </p>
          </div>
        )
      },
      {
        title: 'Confidentiality & Trust',
        content: (
          <div>
            <p>
              Trust is the foundation of peer support. Survivors need to know that what they share will be kept private, unless there is a risk of harm to themselves or others.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Be clear about what you can and cannot keep confidential (e.g., mandatory reporting laws).</li>
              <li>Never share a survivor's story without their explicit permission.</li>
              <li>If you must break confidentiality, explain why and what will happen next.</li>
            </ul>
            <p>
              Example: "I want you to know that what you share with me stays between us, unless I'm worried about your safety. If that ever happens, I'll talk to you about it first."
            </p>
          </div>
        )
      },
      {
        title: 'Common Myths About Supporting Survivors',
        content: (
          <div>
            <p>
              There are many myths about what it means to support a survivor. Believing these myths can make support less effective or even harmful.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Myth:</b> "You have to fix it." <b>Fact:</b> Your presence is enough. You don't need to solve the survivor's problems.</li>
              <li><b>Myth:</b> "You need all the answers." <b>Fact:</b> Listening is more important than advice. It's okay to say, "I don't know, but I'm here for you."</li>
              <li><b>Myth:</b> "Talking about it makes it worse." <b>Fact:</b> Sharing can be healing if the survivor chooses. Don't force the conversation, but don't avoid it either.</li>
              <li><b>Myth:</b> "If I say the wrong thing, I'll make it worse." <b>Fact:</b> Being genuine and caring matters more than saying the "perfect" thing.</li>
            </ul>
            <p>
              The most important thing is to show up, listen, and believe the survivor.
            </p>
          </div>
        )
      },
      {
        title: 'The Impact of Sexual Assault',
        content: (
          <div>
            <p>
              Sexual assault can affect every part of a survivor's life. The impacts are not always visible, and they can change over time.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Emotional:</b> Fear, anger, shame, guilt, numbness, anxiety, depression.</li>
              <li><b>Physical:</b> Sleep problems, chronic pain, changes in appetite, fatigue.</li>
              <li><b>Social:</b> Isolation, difficulty trusting others, changes in relationships.</li>
              <li><b>Legal:</b> Navigating police, courts, or campus processes can be overwhelming and retraumatizing.</li>
            </ul>
            <p>
              Every survivor's journey is unique. Some may want to talk, others may not. Some may seek justice, others may focus on healing. All responses are valid.
            </p>
          </div>
        )
      },
      {
        title: 'The Role of Allies',
        content: (
          <div>
            <p>
              Allies are people who support survivors without judgment or agenda. They listen, validate, and respect the survivor's pace. Allies do not pressure, judge, or take over the survivor's choices.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Offer presence, not solutions.</li>
              <li>Ask, "How can I support you?" instead of assuming what's needed.</li>
              <li>Respect the survivor's boundaries and choices, even if you disagree.</li>
              <li>Be patient—healing is not linear.</li>
            </ul>
            <p>
              Example: "I'm here for you, no matter what you decide. You're not alone."
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: What Does Support Mean to You?',
        content: (
          <div>
            <p>
              Think of a time you felt truly supported. What made it meaningful? How did the other person show up for you? What can you learn from that experience to bring into your peer support work?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What words or actions made you feel safe?</li>
              <li>How did the person respect your boundaries?</li>
              <li>What would you want to do differently for others?</li>
            </ul>
            <p>
              Use this space to reflect on your own needs and strengths as a supporter.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Peer Support Scenario Explorer',
        content: <PeerSupportScenarioExplorerSlide />,
        isInteractive: true
      }
    ]
  },
  // 2. The Art of Active Listening (expanded)
  {
    lessonKey: 'peer-lesson-2',
    slides: [
      {
        title: 'What is Active Listening?',
        content: (
          <div>
            <p>
              Active listening is more than just hearing words—it's about being fully present, showing empathy, and responding in a way that makes the speaker feel truly heard. For sexual assault survivors, active listening can be a lifeline, helping them feel safe, validated, and less alone.
            </p>
            <p>
              Active listening involves:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Giving your undivided attention (put away your phone, make eye contact, minimize distractions).</li>
              <li>Listening without interrupting or planning your response.</li>
              <li>Noticing nonverbal cues—body language, tone, and facial expressions.</li>
              <li>Responding with empathy and validation, not advice or judgment.</li>
            </ul>
            <p>
              Example: "I'm here with you. Take your time. You don't have to share anything you're not comfortable with."
            </p>
          </div>
        )
      },
      {
        title: 'Barriers to Listening',
        content: (
          <div>
            <p>
              Even with the best intentions, there are many barriers that can get in the way of truly listening. Recognizing these barriers is the first step to overcoming them.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Internal:</b> Anxiety, personal bias, assumptions, or being triggered by the survivor's story.</li>
              <li><b>External:</b> Distractions, noise, interruptions, or lack of privacy.</li>
              <li><b>Cultural:</b> Different norms for communication, silence, or emotional expression.</li>
              <li><b>Emotional:</b> Feeling uncomfortable, helpless, or wanting to "fix" the situation.</li>
            </ul>
            <p>
              Tip: If you notice yourself getting distracted or overwhelmed, take a breath and gently bring your focus back to the survivor.
            </p>
          </div>
        )
      },
      {
        title: 'Verbal & Nonverbal Cues',
        content: (
          <div>
            <p>
              Survivors are often highly attuned to the cues you give, both verbal and nonverbal. Your body language, tone, and facial expressions can communicate support—or discomfort—even more than your words.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Nonverbal:</b> Eye contact, open posture, nodding, leaning in, relaxed facial expression.</li>
              <li><b>Verbal:</b> Gentle tone, slow pace, using silence to give space, affirming statements ("I'm listening," "Take your time").</li>
            </ul>
            <p>
              Avoid crossing your arms, looking away, checking your phone, or using a harsh tone. These can make survivors feel dismissed or unsafe.
            </p>
          </div>
        )
      },
      {
        title: 'Reflective Listening Techniques',
        content: (
          <div>
            <p>
              Reflective listening means showing the survivor that you understand and care about what they're saying. This can be done by:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Paraphrasing:</b> "It sounds like you're feeling..."</li>
              <li><b>Summarizing:</b> "What I'm hearing is that this has been really hard for you."</li>
              <li><b>Clarifying:</b> "Can you tell me more about what you mean by...?"</li>
              <li><b>Checking in:</b> "Is it okay if I ask a question?"</li>
            </ul>
            <p>
              These techniques help survivors feel understood and give them a chance to correct any misunderstandings.
            </p>
          </div>
        )
      },
      {
        title: 'Validating Emotions',
        content: (
          <div>
            <p>
              Validation is one of the most powerful gifts you can give a survivor. It means acknowledging their feelings without judgment or trying to change them.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I believe you."</li>
              <li>"It's not your fault."</li>
              <li>"You have every right to feel that way."</li>
              <li>"Thank you for trusting me with this."</li>
            </ul>
            <p>
              Avoid minimizing ("At least...","It could be worse") or rushing to solutions ("You should..."). Just being present and validating is enough.
            </p>
          </div>
        )
      },
      {
        title: 'Avoiding Common Pitfalls',
        content: (
          <div>
            <p>
              Even well-meaning supporters can fall into traps that make survivors feel unheard or unsafe. Common pitfalls include:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Interrupting or finishing the survivor's sentences.</li>
              <li>Giving advice before the survivor asks for it.</li>
              <li>Judging or questioning the survivor's choices.</li>
              <li>Sharing your own story instead of focusing on the survivor.</li>
              <li>Trying to "fix" the problem instead of listening.</li>
            </ul>
            <p>
              Tip: If you catch yourself doing any of these, pause, apologize, and refocus on listening.
            </p>
          </div>
        )
      },
      {
        title: 'Listening to Trauma',
        content: (
          <div>
            <p>
              Trauma can affect how survivors communicate. They may pause, repeat themselves, struggle to find words, or share their story in a non-linear way. This is normal.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Be patient and give survivors time to express themselves.</li>
              <li>Don't pressure them to share more than they want to.</li>
              <li>Let them know it's okay to take breaks or stop at any time.</li>
            </ul>
            <p>
              Example: "You can share as much or as little as you want. I'm here to listen."
            </p>
          </div>
        )
      },
      {
        title: 'Listening When You Disagree or Feel Uncomfortable',
        content: (
          <div>
            <p>
              Sometimes, you may feel uncomfortable or disagree with what the survivor is saying. It's important to manage your own reactions and stay present.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Notice your feelings and take a breath before responding.</li>
              <li>Focus on the survivor's needs, not your own discomfort.</li>
              <li>If you need to step away, do so respectfully ("I want to support you, but I need a moment to process what you've shared").</li>
            </ul>
            <p>
              Remember, your role is to listen and support, not to judge or correct.
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: When Did You Feel Heard?',
        content: (
          <div>
            <p>
              Think of a time when someone really listened to you. What did they do that made you feel heard? How did it affect your feelings and your willingness to share?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What nonverbal cues did they use?</li>
              <li>How did they respond to your emotions?</li>
              <li>What can you learn from that experience to use in your own support work?</li>
            </ul>
            <p>
              Use this space to reflect on your own experiences and how they shape your approach to listening.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Active Listening Empathy Lab',
        content: <EmpathyEchoGame />,
        isInteractive: true
      }
    ]
  },
  // 3. Responding to Disclosure (expanded)
  {
    lessonKey: 'peer-lesson-3',
    slides: [
      {
        title: 'What is a Disclosure?',
        content: (
          <div>
            <p>
              A disclosure is when a survivor chooses to share their experience of sexual assault. Disclosures can be planned or spontaneous, and may happen long after the event. How you respond can have a lasting impact on the survivor's healing journey.
            </p>
            <p>
              Disclosures are acts of courage and trust. Survivors may fear not being believed, being blamed, or facing negative consequences. Your response can either support their healing or reinforce their fears.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Disclosures may be direct ("I was assaulted") or indirect ("Something happened to me" or "I don't feel safe").</li>
              <li>Survivors may test your reaction before sharing more.</li>
              <li>It's common for survivors to disclose to a peer before a professional.</li>
            </ul>
            <p>
              Remember: You don't need to have all the answers. Your presence and belief are what matter most.
            </p>
          </div>
        )
      },
      {
        title: 'Immediate Reactions Matter',
        content: (
          <div>
            <p>
              The first words and body language you use matter. "I believe you" and "Thank you for telling me" are powerful. Avoid shock, disbelief, or pressing for details.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Stay calm and steady, even if you feel upset or angry inside.</li>
              <li>Use open, nonjudgmental body language (relaxed posture, gentle eye contact).</li>
              <li>Let the survivor set the pace and decide how much to share.</li>
            </ul>
            <p>
              Example: "Thank you for trusting me with this. I'm here for you."
            </p>
          </div>
        )
      },
      {
        title: 'What to Say (and Not Say)',
        content: (
          <div>
            <p>
              Supportive responses can make a survivor feel safe and validated. Harmful responses can reinforce shame and isolation.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Say:</b> "I'm here for you." "It's not your fault." "You're not alone." "Thank you for telling me."</li>
              <li><b>Don't say:</b> "Why didn't you...?" "Are you sure?" "It could have been worse." "You should..."</li>
            </ul>
            <p>
              Avoid asking for details or pressing for more information than the survivor wants to share.
            </p>
          </div>
        )
      },
      {
        title: 'Managing Your Own Emotions',
        content: (
          <div>
            <p>
              It's normal to feel shock, anger, or helplessness when someone discloses. Take a breath, focus on the survivor, and seek your own support later if needed. Don't make the conversation about your feelings.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Notice your reactions and keep them in check ("I'm so sorry this happened to you" is better than "I'm so angry!").</li>
              <li>If you feel overwhelmed, it's okay to say, "I want to support you, but I need a moment to process what you've shared."</li>
              <li>Afterward, debrief with a trusted peer or professional if you need support.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Respecting Autonomy',
        content: (
          <div>
            <p>
              Let the survivor lead the conversation. Don't push for details or decisions. Respect their pace and choices, even if you disagree.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask, "Is there anything you want from me right now?"</li>
              <li>Don't pressure the survivor to report, seek help, or take any action they're not ready for.</li>
              <li>Affirm their right to make their own choices: "Whatever you decide, I'll support you."</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Supporting Without Pressuring',
        content: (
          <div>
            <p>
              Offer options, not instructions. "Would you like to talk to an advocate?" is better than "You should report this."
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Share resources and information, but let the survivor decide what to do with them.</li>
              <li>Be patient—survivors may need time to process and decide their next steps.</li>
              <li>Check in: "Would you like me to just listen, or do you want help exploring options?"</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Cultural Sensitivity in Disclosure',
        content: (
          <div>
            <p>
              Cultural background, family, and community can affect how and when survivors disclose. Be aware of your own biases and ask what support feels safe for them.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Some cultures may discourage talking about sexual assault or seeking outside help.</li>
              <li>Survivors may fear being ostracized or blamed by their community.</li>
              <li>Ask: "Are there any cultural or family considerations you want me to know about?"</li>
            </ul>
            <p>
              Respect the survivor's wishes about who to involve and how to proceed.
            </p>
          </div>
        )
      },
      {
        title: 'When to Seek Help',
        content: (
          <div>
            <p>
              If a survivor is in immediate danger or at risk of self-harm, seek professional help. Know your local resources and crisis lines.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>If you're worried about someone's safety, don't keep it to yourself—reach out to a crisis line or professional.</li>
              <li>Let the survivor know what you're doing and why: "I'm concerned about your safety, so I'm going to call for help."</li>
              <li>Stay with the survivor until help arrives, if possible.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Reflection: How Would You Want Someone to Respond?',
        content: (
          <div>
            <p>
              If you disclosed something hard, what would you want to hear? How would you want someone to respond?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What words or actions would make you feel safe and supported?</li>
              <li>What would you not want to hear?</li>
              <li>How can you bring this awareness into your peer support work?</li>
            </ul>
            <p>
              Use this space to reflect on your own needs and how you can be a better supporter for others.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Disclosure Triggers & Support Lab',
        content: <TriggerActivity />,
        isInteractive: true
      }
    ]
  },
  // 4. Validation & Empathy (expanded)
  {
    lessonKey: 'peer-lesson-4',
    slides: [
      {
        title: 'What is Validation?',
        content: (
          <div>
            <p>
              Validation is the act of recognizing and affirming another person's feelings, thoughts, or experiences. For survivors, validation is a powerful antidote to shame and self-blame. It tells the survivor, "Your feelings make sense. You are not alone."
            </p>
            <p>
              Validation is not about agreeing with everything the survivor says or does. It's about accepting their experience as real and important.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"It's okay to feel that way."</li>
              <li>"What happened to you matters."</li>
              <li>"You're not overreacting."</li>
              <li>"Thank you for trusting me."</li>
            </ul>
            <p>
              When survivors feel validated, they are more likely to open up, seek help, and believe in their own ability to heal.
            </p>
          </div>
        )
      },
      {
        title: 'Empathy vs. Sympathy',
        content: (
          <div>
            <p>
              Empathy is feeling with someone; sympathy is feeling for them. Empathy builds connection, while sympathy can create distance or pity.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Empathy:</b> "I can imagine how hard that must be." "I'm here with you."</li>
              <li><b>Sympathy:</b> "I feel so sorry for you." "That's so sad."</li>
            </ul>
            <p>
              Empathy means being present, listening, and sharing the survivor's feelings without judgment or advice. Sympathy can sometimes make survivors feel pitied or misunderstood.
            </p>
            <p>
              Example: "That sounds really tough. Thank you for sharing it with me."
            </p>
          </div>
        )
      },
      {
        title: 'Validating Without Agreeing',
        content: (
          <div>
            <p>
              You can validate someone's feelings even if you don't fully understand or agree with their perspective. Validation is about accepting the survivor's reality, not debating the facts.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"It makes sense you'd feel that way."</li>
              <li>"Anyone in your situation might feel the same."</li>
              <li>"Your feelings are valid, even if others don't understand."</li>
            </ul>
            <p>
              Avoid arguing, correcting, or trying to change the survivor's feelings. Just listen and accept.
            </p>
          </div>
        )
      },
      {
        title: 'Words that Heal',
        content: (
          <div>
            <p>
              The words you choose can have a big impact. Here are some examples of validating statements that can help survivors feel seen and supported:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I believe you."</li>
              <li>"You're not alone."</li>
              <li>"It's okay to feel that way."</li>
              <li>"Thank you for trusting me."</li>
              <li>"You did the best you could."</li>
              <li>"You're strong for getting through this."</li>
            </ul>
            <p>
              Avoid minimizing ("At least...","It could be worse") or rushing to solutions ("You should..."). Just being present and validating is enough.
            </p>
          </div>
        )
      },
      {
        title: 'Nonverbal Validation',
        content: (
          <div>
            <p>
              Sometimes, presence, eye contact, and silence are more validating than words. Survivors may need space or quiet support. Nonverbal validation can include:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Nodding and maintaining gentle eye contact.</li>
              <li>Sitting quietly and allowing pauses in the conversation.</li>
              <li>Offering a tissue, a glass of water, or a comforting gesture (if welcome).</li>
              <li>Respecting the survivor's need for space or silence.</li>
            </ul>
            <p>
              Example: Sitting together in silence, letting the survivor know you're there without pressure to talk.
            </p>
          </div>
        )
      },
      {
        title: 'Pitfalls: Toxic Positivity & Minimization',
        content: (
          <div>
            <p>
              Sometimes, attempts to "cheer up" or "look on the bright side" can actually make survivors feel worse. This is called toxic positivity or minimization.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"At least it wasn't worse."</li>
              <li>"Stay positive!"</li>
              <li>"Everything happens for a reason."</li>
              <li>"You'll get over it."</li>
            </ul>
            <p>
              These phrases can minimize pain and shut down sharing. Instead, acknowledge the survivor's feelings and let them know it's okay to not be okay.
            </p>
          </div>
        )
      },
      {
        title: 'Empathy Fatigue & Self-Care',
        content: (
          <div>
            <p>
              Supporting survivors can be emotionally taxing. Notice signs of empathy fatigue (numbness, irritability, exhaustion) and practice self-care. It's okay to take breaks and seek support for yourself.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Set boundaries around your availability.</li>
              <li>Debrief with a trusted peer or supervisor.</li>
              <li>Engage in activities that recharge you (exercise, hobbies, rest).</li>
              <li>Remember, you can't pour from an empty cup.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Validation in Crisis',
        content: (
          <div>
            <p>
              In crisis, validation is even more important. "I'm here with you" or "You're safe right now" can help ground someone who is overwhelmed. Avoid trying to "fix" the crisis—just be present and supportive.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Use grounding techniques (deep breathing, describing surroundings).</li>
              <li>Offer reassurance: "You're not alone. I'm here."</li>
              <li>Let the survivor set the pace for next steps.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Reflection: When Did You Feel Validated?',
        content: (
          <div>
            <p>
              Recall a time someone validated your feelings. What did they do? How did it affect your willingness to share or seek help?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What words or actions made you feel seen?</li>
              <li>How did the person respond to your emotions?</li>
              <li>What can you learn from that experience to use in your own support work?</li>
            </ul>
            <p>
              Use this space to reflect on your own experiences and how they shape your approach to validation.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Validation Practice Lab',
        content: <ValidationPracticeLabSlide />,
        isInteractive: true
      }
    ]
  },
  // 5. Crisis Support & Safety (expanded)
  {
    lessonKey: 'peer-lesson-5',
    slides: [
      {
        title: 'What is a Crisis?',
        content: (
          <div>
            <p>
              A crisis is any situation where someone feels overwhelmed, unsafe, or unable to cope. For sexual assault survivors, triggers, flashbacks, or new disclosures can all cause crisis. Crisis can look different for everyone and may not always be obvious.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Crises can be emotional (panic, despair), behavioral (withdrawal, agitation), or physical (shaking, rapid heartbeat).</li>
              <li>Crises may be triggered by anniversaries, reminders, or new stressors.</li>
              <li>Not all crises are emergencies, but all deserve compassionate support.</li>
            </ul>
            <p>
              Your calm, nonjudgmental presence can help ground someone in crisis and remind them they are not alone.
            </p>
          </div>
        )
      },
      {
        title: 'Recognizing Crisis Signs',
        content: (
          <div>
            <p>
              Recognizing the signs of crisis is the first step to providing effective support. Signs may include:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Sudden mood changes, panic, or intense fear.</li>
              <li>Withdrawal from social contact or activities.</li>
              <li>Agitation, restlessness, or inability to sit still.</li>
              <li>Self-harm, substance use, or talk of suicide.</li>
              <li>Physical symptoms: shaking, sweating, rapid breathing, nausea.</li>
            </ul>
            <p>
              If you notice these signs, check in gently: "I'm noticing you seem really upset. Do you want to talk or take a break?"
            </p>
          </div>
        )
      },
      {
        title: 'Grounding Techniques',
        content: (
          <div>
            <p>
              Grounding techniques help bring someone back to the present moment when they are overwhelmed by distressing thoughts or memories. These can be simple and effective tools for both supporters and survivors.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>5-4-3-2-1 senses exercise:</b> Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.</li>
              <li>Deep, slow breathing together ("Let's take a few deep breaths together").</li>
              <li>Holding a comforting object (a soft blanket, a stone, a favorite item).</li>
              <li>Describing surroundings out loud ("We're in a safe room, the walls are blue, there's a window...").</li>
            </ul>
            <p>
              Offer grounding as an option, not a requirement: "Would you like to try a grounding exercise with me?"
            </p>
          </div>
        )
      },
      {
        title: 'Safety Planning Basics',
        content: (
          <div>
            <p>
              Safety planning means helping someone identify risks and steps to stay safe. This can include safe contacts, places, and coping strategies. Safety plans are unique to each person and situation.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Identify safe people to call or text in a crisis.</li>
              <li>List safe places to go if feeling overwhelmed or unsafe.</li>
              <li>Write down coping strategies that have worked in the past.</li>
              <li>Keep important phone numbers and resources handy.</li>
            </ul>
            <p>
              Example: "Who could you call if you needed support tonight? What helps you feel safer when things get tough?"
            </p>
          </div>
        )
      },
      {
        title: 'When to Call for Help',
        content: (
          <div>
            <p>
              If someone is at risk of harm to self or others, call a crisis line or emergency services. Know your local resources and don't hesitate to get help if you're unsure.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>If someone talks about suicide, self-harm, or harming others, take it seriously.</li>
              <li>Let the survivor know what you're doing and why: "I'm really concerned about your safety, so I'm going to call for help."</li>
              <li>Stay with the survivor until help arrives, if possible.</li>
              <li>Debrief with a supervisor or peer after the crisis is over.</li>
            </ul>
            <p>
              It's better to overreact than to miss a serious risk. You are not alone—use your support network and resources.
            </p>
          </div>
        )
      },
      {
        title: 'Supporting Without Escalating',
        content: (
          <div>
            <p>
              Stay calm, speak softly, and avoid sudden movements. Don't argue or try to "snap" someone out of crisis. Your calm presence can help de-escalate the situation.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Use a gentle, steady voice and open body language.</li>
              <li>Validate the survivor's feelings: "It makes sense you're feeling this way."</li>
              <li>Offer choices: "Would you like to sit, walk, or have some water?"</li>
              <li>Don't take things personally if the survivor is angry or upset.</li>
            </ul>
            <p>
              Example: "I'm here with you. Let's take things one step at a time."
            </p>
          </div>
        )
      },
      {
        title: 'Respecting Boundaries in Crisis',
        content: (
          <div>
            <p>
              Always ask before touching or making decisions for someone in crisis. "Can I sit with you?" or "Would you like a glass of water?" Respect the survivor's autonomy, even in crisis.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask permission before offering physical comfort (hug, hand on shoulder).</li>
              <li>Let the survivor decide what feels safe and helpful.</li>
              <li>Don't take over or make decisions without the survivor's input.</li>
            </ul>
            <p>
              Boundaries are even more important in crisis—respecting them builds trust and safety.
            </p>
          </div>
        )
      },
      {
        title: 'After the Crisis: Debrief & Support',
        content: (
          <div>
            <p>
              Check in after a crisis. "How are you feeling now?" Offer ongoing support and resources. Debrief with a supervisor or peer if you need to process your own feelings.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask the survivor what would be helpful moving forward.</li>
              <li>Share resources for ongoing support (counseling, hotlines, support groups).</li>
              <li>Take care of yourself—supporting someone in crisis can be draining.</li>
            </ul>
            <p>
              Example: "I'm glad you reached out. Let's talk about what support you want next."
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: How Do You Respond to Crisis?',
        content: (
          <div>
            <p>
              What's your first instinct in a crisis? How can you ground yourself and support others more effectively?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What helps you stay calm under pressure?</li>
              <li>What grounding techniques work for you?</li>
              <li>How can you prepare for future crises?</li>
            </ul>
            <p>
              Use this space to reflect on your own crisis response style and how you can grow as a supporter.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Crisis Response Simulator',
        content: <CrisisResponseSimulatorSlide />,
        isInteractive: true
      }
    ]
  },
  // 6. Supporting Different Identities (expanded)
  {
    lessonKey: 'peer-lesson-6',
    slides: [
      {
        title: 'Intersectionality & Sexual Assault',
        content: (
          <div>
            <p>
              Intersectionality means recognizing that survivors have multiple identities (race, gender, sexuality, disability, etc.) that shape their experiences of assault and support. Each survivor's needs and barriers may be different based on these intersecting identities.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Some survivors may face additional stigma or disbelief because of their identity.</li>
              <li>Intersectionality helps us understand the unique challenges and strengths each survivor brings.</li>
              <li>Being an effective ally means being aware of your own privileges and biases.</li>
            </ul>
            <p>
              Example: A Black survivor may face both racism and victim-blaming when seeking support. An LGBTQ+ survivor may fear being outed or misunderstood.
            </p>
          </div>
        )
      },
      {
        title: 'Barriers to Support for Marginalized Groups',
        content: (
          <div>
            <p>
              Systemic, cultural, and personal barriers can make it harder for some survivors to access support. These may include:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Systemic: racism, sexism, homophobia, ableism.</li>
              <li>Cultural: stigma, family pressure, language barriers.</li>
              <li>Personal: fear of not being believed, past trauma, lack of resources.</li>
            </ul>
            <p>
              Allies can help by listening, validating, and advocating for more inclusive resources and policies.
            </p>
          </div>
        )
      },
      {
        title: 'Culturally Responsive Support',
        content: (
          <div>
            <p>
              Culturally responsive support means asking about and respecting cultural values, beliefs, and practices. Don't assume what someone needs—ask and listen.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"Are there any cultural or family considerations you want me to know about?"</li>
              <li>Be open to learning and adapting your approach.</li>
              <li>Offer resources in the survivor's preferred language if possible.</li>
            </ul>
            <p>
              Example: Some survivors may want to involve family or faith leaders, while others may not.
            </p>
          </div>
        )
      },
      {
        title: 'LGBTQ+ Survivors',
        content: (
          <div>
            <p>
              LGBTQ+ survivors may face unique challenges, such as outing, discrimination, or lack of affirming resources. Use inclusive language and validate their identities.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Don't assume pronouns or relationships—ask respectfully.</li>
              <li>Affirm that anyone can be a survivor and deserves support.</li>
              <li>Be aware of local LGBTQ+ resources and hotlines.</li>
            </ul>
            <p>
              Example: "Thank you for sharing your pronouns with me. I want to support you in a way that feels right for you."
            </p>
          </div>
        )
      },
      {
        title: 'Supporting Male & Nonbinary Survivors',
        content: (
          <div>
            <p>
              Male and nonbinary survivors often face disbelief or minimization. Affirm that anyone can be a survivor and deserves support.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Avoid gendered language ("women survivors") unless you know it fits.</li>
              <li>Validate the survivor's experience and feelings.</li>
              <li>Be aware of stereotypes that may prevent survivors from seeking help.</li>
            </ul>
            <p>
              Example: "I believe you. Sexual assault can happen to anyone, and you deserve support."
            </p>
          </div>
        )
      },
      {
        title: 'Disability & Neurodiversity',
        content: (
          <div>
            <p>
              Survivors with disabilities may need accommodations (e.g., communication aids, physical access). Neurodiverse survivors may process trauma differently—be patient and flexible.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask about access needs: "Is there anything I can do to make this conversation easier for you?"</li>
              <li>Use clear, simple language and check for understanding.</li>
              <li>Be patient with different communication styles or pacing.</li>
            </ul>
            <p>
              Example: "Let me know if you need to take a break or if there's a better way for us to communicate."
            </p>
          </div>
        )
      },
      {
        title: 'Language Access & Interpretation',
        content: (
          <div>
            <p>
              Offer interpretation or translation if needed. Don't use children or abusers as interpreters. Written resources should be accessible.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask: "Would you prefer to speak in another language?"</li>
              <li>Use professional interpreters when possible.</li>
              <li>Provide written materials in plain language and accessible formats.</li>
            </ul>
            <p>
              Example: "We can get an interpreter if that would make things easier for you."
            </p>
          </div>
        )
      },
      {
        title: 'Religious & Community Considerations',
        content: (
          <div>
            <p>
              Faith and community can be sources of support or barriers. Ask what role, if any, faith plays in the survivor's healing.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Some survivors may want to involve faith leaders, while others may not.</li>
              <li>Respect the survivor's wishes about who to involve and how to proceed.</li>
              <li>Be aware of community resources and support networks.</li>
            </ul>
            <p>
              Example: "Is there anyone in your community or faith you'd like to involve in your support?"
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: Your Own Identity & Bias',
        content: (
          <div>
            <p>
              How do your identities shape your support style? Where might you have blind spots? Reflect on your own experiences and how they influence your approach to supporting others.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What privileges or challenges do you bring to your support work?</li>
              <li>How can you continue to learn and grow as an ally?</li>
              <li>What steps can you take to be more inclusive and responsive?</li>
            </ul>
            <p>
              Use this space to reflect on your own identity and how it shapes your support for survivors.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Identity-Aware Support Scenario',
        content: <IdentityAwareSupportScenarioSlide />,
        isInteractive: true
      }
    ]
  },
  // 7. Boundaries & Self-Care for Supporters (expanded)
  {
    lessonKey: 'peer-lesson-7',
    slides: [
      {
        title: 'Why Boundaries Matter',
        content: (
          <div>
            <p>
              Boundaries protect both the supporter and survivor. They prevent burnout, maintain trust, and ensure that you are not taking on the survivor's experience or burden. They also help the survivor feel safe and in control.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Boundaries help you separate your feelings from the survivor's.</li>
              <li>They allow you to say "no" when you need to.</li>
              <li>They help survivors feel safe and respected.</li>
            </ul>
            <p>
              Example: "I want to support you, but I need to take care of myself too. Let's check in again tomorrow."
            </p>
          </div>
        )
      },
      {
        title: 'Types of Boundaries',
        content: (
          <div>
            <p>
              There are many types of boundaries to consider in peer support:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Emotional:</b> Not taking on others' feelings as your own.</li>
              <li><b>Physical:</b> Respecting personal space and touch.</li>
              <li><b>Time:</b> Setting limits on availability and response time.</li>
              <li><b>Digital:</b> Privacy in online communication, not responding to messages at all hours.</li>
            </ul>
            <p>
              Setting boundaries in all these areas helps keep support healthy and sustainable.
            </p>
          </div>
        )
      },
      {
        title: 'Setting Boundaries with Compassion',
        content: (
          <div>
            <p>
              Use "I" statements and be honest. Setting boundaries is not about rejection—it's about caring for both yourself and the survivor.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I want to support you, but I need to rest tonight."</li>
              <li>"I can listen for 30 minutes, then I have to go."</li>
              <li>"I'm not a therapist, but I can help you find one."</li>
            </ul>
            <p>
              Compassionate boundaries build trust and model healthy relationships.
            </p>
          </div>
        )
      },
      {
        title: 'Recognizing Burnout & Compassion Fatigue',
        content: (
          <div>
            <p>
              Burnout and compassion fatigue are common risks for supporters. Signs include exhaustion, irritability, numbness, and withdrawal. It's important to notice these signs early and take action.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Feeling drained after support conversations.</li>
              <li>Difficulty sleeping or relaxing.</li>
              <li>Loss of empathy or feeling "shut down."</li>
              <li>Resentment or frustration toward the survivor.</li>
            </ul>
            <p>
              If you notice these signs, take a break, seek support, and practice self-care.
            </p>
          </div>
        )
      },
      {
        title: 'Self-Care Strategies',
        content: (
          <div>
            <p>
              Self-care is essential for effective support. It's not selfish—it's necessary. Self-care strategies include:
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Rest and sleep</li>
              <li>Healthy eating</li>
              <li>Movement and exercise</li>
              <li>Creative outlets (art, music, writing)</li>
              <li>Connecting with your own support network</li>
              <li>Spending time in nature</li>
            </ul>
            <p>
              Make self-care a regular part of your routine, not just something you do when you're overwhelmed.
            </p>
          </div>
        )
      },
      {
        title: 'Seeking Supervision & Support',
        content: (
          <div>
            <p>
              It's okay to ask for help. Supervision, peer support groups, or therapy can help you process your experiences as a supporter. You don't have to do this work alone.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Find a trusted colleague or supervisor to debrief with.</li>
              <li>Join a peer support group for supporters.</li>
              <li>Consider professional counseling if you need it.</li>
            </ul>
            <p>
              Example: "I need to talk to someone about a tough conversation I had. Can we debrief together?"
            </p>
          </div>
        )
      },
      {
        title: 'Balancing Support & Your Own Needs',
        content: (
          <div>
            <p>
              It's not selfish to prioritize your own well-being. You can't pour from an empty cup. Balancing support and your own needs is key to sustainable peer support.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Set limits on how much time and energy you can give.</li>
              <li>Communicate your needs clearly and kindly.</li>
              <li>Take breaks and recharge regularly.</li>
            </ul>
            <p>
              Example: "I care about you, but I need to take care of myself too. Let's check in again next week."
            </p>
          </div>
        )
      },
      {
        title: 'Repairing Boundary Ruptures',
        content: (
          <div>
            <p>
              If you cross a boundary, apologize and discuss how to prevent it in the future. Repair builds trust and models healthy relationships.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I'm sorry I overstepped. I want to respect your boundaries."</li>
              <li>"Let's talk about what would feel better next time."</li>
              <li>"Thank you for telling me how you feel."</li>
            </ul>
            <p>
              Everyone makes mistakes—what matters is how you repair and learn from them.
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: Your Boundaries',
        content: (
          <div>
            <p>
              Where do you need stronger boundaries in your support work? How can you set and maintain them with compassion?
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What boundaries are hardest for you to set?</li>
              <li>How do you feel when your boundaries are crossed?</li>
              <li>What support do you need to maintain healthy boundaries?</li>
            </ul>
            <p>
              Use this space to reflect on your own boundaries and how you can strengthen them.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Boundary-Setting Practice',
        content: <BoundarySettingPracticeSlide />,
        isInteractive: true
      }
    ]
  },
  // 8. Navigating Systems with Survivors (expanded)
  {
    lessonKey: 'peer-lesson-8',
    slides: [
      {
        title: 'Medical, Legal, and Campus Systems',
        content: (
          <div>
            <p>
              Survivors may need to navigate hospitals, police, courts, or campus offices. Each system has its own rules, language, and barriers. Allies can help demystify these systems and empower survivors to make informed choices.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Medical systems: hospitals, clinics, SANE nurses, mental health providers.</li>
              <li>Legal systems: police, courts, victim advocates, legal aid.</li>
              <li>Campus systems: Title IX offices, campus security, student support services.</li>
            </ul>
            <p>
              Example: "Would you like me to go with you to the hospital or help you find a campus advocate?"
            </p>
          </div>
        )
      },
      {
        title: 'How to Be an Advocate in Appointments',
        content: (
          <div>
            <p>
              Offer to accompany survivors, take notes, and ask questions. Respect their choices and privacy at all times. Your role is to support, not to take over.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask: "Would you like me to come with you?"</li>
              <li>Help the survivor prepare questions or concerns in advance.</li>
              <li>Be a calm, steady presence during appointments.</li>
            </ul>
            <p>
              Example: "I can take notes for you, or just be there for support—whatever you prefer."
            </p>
          </div>
        )
      },
      {
        title: 'Supporting with Paperwork & Procedures',
        content: (
          <div>
            <p>
              Help with forms, reports, and logistics. Don't take over—ask how you can help. Paperwork can be overwhelming, especially when dealing with trauma.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Offer to read forms aloud or explain confusing language.</li>
              <li>Help organize documents and keep track of deadlines.</li>
              <li>Encourage the survivor to ask for clarification if needed.</li>
            </ul>
            <p>
              Example: "Would you like me to help you fill this out, or just sit with you while you do it?"
            </p>
          </div>
        )
      },
      {
        title: 'Understanding Confidentiality & Reporting',
        content: (
          <div>
            <p>
              Know what must be reported (e.g., child abuse, imminent harm) and what is confidential. Explain these limits to survivors so they can make informed choices.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Mandatory reporting laws vary by state and setting.</li>
              <li>Let survivors know if you are a mandated reporter.</li>
              <li>Encourage survivors to ask professionals about confidentiality.</li>
            </ul>
            <p>
              Example: "I want you to know that if you share something that makes me worried about your safety, I may need to get help. I'll talk to you about it first."
            </p>
          </div>
        )
      },
      {
        title: 'Accompanying Survivors to Appointments',
        content: (
          <div>
            <p>
              Be present, listen, and offer comfort. Let the survivor lead the conversation with professionals. Your presence can help reduce anxiety and increase confidence.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Offer to wait in the lobby if the survivor wants privacy.</li>
              <li>Check in after the appointment: "How did it go? How are you feeling?"</li>
              <li>Respect the survivor's wishes about what to share or discuss.</li>
            </ul>
            <p>
              Example: "I'm here for you, whatever you need."
            </p>
          </div>
        )
      },
      {
        title: 'Barriers in Systems',
        content: (
          <div>
            <p>
              Systemic challenges can make navigation difficult. These may include long waits, complex paperwork, language barriers, or discrimination. Validate frustration and help problem-solve.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Encourage survivors to ask for accommodations or interpreters.</li>
              <li>Help brainstorm solutions to logistical barriers (transportation, childcare).</li>
              <li>Advocate for more accessible and inclusive services.</li>
            </ul>
            <p>
              Example: "It's not your fault the system is confusing. Let's see what we can do together."
            </p>
          </div>
        )
      },
      {
        title: 'Empowering Survivor Choice',
        content: (
          <div>
            <p>
              Support survivors' decisions, even if you disagree. Autonomy is key to healing. Offer information and options, but let the survivor decide what's best for them.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"What feels right for you right now?"</li>
              <li>"Would you like to hear about some options?"</li>
              <li>"I'll support whatever you decide."</li>
            </ul>
            <p>
              Example: "You know yourself best. I'm here to support your choices."
            </p>
          </div>
        )
      },
      {
        title: 'When to Step Back',
        content: (
          <div>
            <p>
              Know your limits. Sometimes, professionals or advocates are better equipped to help. Offer to connect survivors to these resources and step back when needed.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Recognize when you're out of your depth or feeling overwhelmed.</li>
              <li>Encourage survivors to seek specialized support if needed.</li>
              <li>Take care of yourself and avoid overextending.</li>
            </ul>
            <p>
              Example: "I want to make sure you get the best support possible. Would you like me to help you find an advocate or counselor?"
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: Your Role in Systems',
        content: (
          <div>
            <p>
              What's your comfort level with systems? Where do you need more knowledge? Reflect on your own experiences and how they influence your ability to support survivors in navigating systems.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What systems do you feel most comfortable with (medical, legal, campus)?</li>
              <li>Where do you feel less confident or need more information?</li>
              <li>How can you continue to learn and grow as an ally?</li>
            </ul>
            <p>
              Use this space to reflect on your strengths and areas for growth in system navigation.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: System Navigation Scenario',
        content: <SystemNavigationScenarioSlide />,
        isInteractive: true
      }
    ]
  },
  // 9. Communication Skills for Allies (expanded)
  {
    lessonKey: 'peer-lesson-9',
    slides: [
      {
        title: 'Assertive vs. Passive/Passive-Aggressive Communication',
        content: (
          <div>
            <p>
              Assertive communication is clear, direct, and respectful. It helps set boundaries and express needs without blame or aggression. In peer support, assertiveness builds trust and prevents misunderstandings.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Assertive:</b> "I feel... when... because..."</li>
              <li><b>Passive:</b> Avoiding conflict, not expressing needs.</li>
              <li><b>Passive-aggressive:</b> Indirect, sarcastic, or resentful communication.</li>
            </ul>
            <p>
              Example: "I want to support you, but I need to take a break now. Let's talk again soon."
            </p>
          </div>
        )
      },
      {
        title: 'Using "I" Statements',
        content: (
          <div>
            <p>
              "I feel... when... because..." statements help express your feelings and needs without blaming others. They invite dialogue and understanding.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I feel worried when I don't hear from you because I care about your safety."</li>
              <li>"I need to take a break because I'm feeling overwhelmed."</li>
            </ul>
            <p>
              "I" statements focus on your experience, not the other person's faults.
            </p>
          </div>
        )
      },
      {
        title: 'Open-Ended Questions',
        content: (
          <div>
            <p>
              Ask questions that invite survivors to share at their own pace. Open-ended questions encourage conversation and help survivors feel heard.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"How are you feeling?"</li>
              <li>"What would be helpful right now?"</li>
              <li>"Is there anything you want to talk about?"</li>
            </ul>
            <p>
              Avoid yes/no questions or those that pressure for details.
            </p>
          </div>
        )
      },
      {
        title: 'Mirroring & Paraphrasing',
        content: (
          <div>
            <p>
              Repeat or rephrase what you hear to show understanding. Mirroring and paraphrasing build trust and help clarify meaning.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"It sounds like you're saying..."</li>
              <li>"What I'm hearing is..."</li>
              <li>"Let me make sure I understand..."</li>
            </ul>
            <p>
              This gives survivors a chance to correct misunderstandings and feel truly heard.
            </p>
          </div>
        )
      },
      {
        title: 'Managing Difficult Conversations',
        content: (
          <div>
            <p>
              Stay calm, listen, and validate. If emotions run high, take a break and return to the conversation later. Difficult conversations are normal in peer support.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I can see this is really hard to talk about."</li>
              <li>"Let's take a break and come back to this."</li>
              <li>"I want to support you, even if we disagree."</li>
            </ul>
            <p>
              It's okay to pause and regroup if things get tense or emotional.
            </p>
          </div>
        )
      },
      {
        title: 'Apologizing & Repairing',
        content: (
          <div>
            <p>
              If you make a mistake, apologize sincerely. Repairing ruptures builds trust and models healthy communication.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>"I'm sorry I interrupted you. Please continue."</li>
              <li>"I realize what I said was hurtful. I want to do better."</li>
              <li>"Thank you for telling me how you feel."</li>
            </ul>
            <p>
              Everyone makes mistakes—what matters is how you repair and learn from them.
            </p>
          </div>
        )
      },
      {
        title: 'Nonverbal Communication',
        content: (
          <div>
            <p>
              Body language, facial expressions, and tone all communicate support or discomfort. Be aware of your signals and try to match your words with your actions.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Open posture, gentle eye contact, and nodding show engagement.</li>
              <li>Crossed arms, looking away, or a harsh tone can signal disinterest or judgment.</li>
              <li>Check in: "Is this conversation okay for you?"</li>
            </ul>
            <p>
              Nonverbal cues can be as powerful as words in building trust.
            </p>
          </div>
        )
      },
      {
        title: 'Digital Communication',
        content: (
          <div>
            <p>
              Text, chat, and email can be supportive, but lack nonverbal cues. Be clear, patient, and check in about preferences. Digital communication can be a lifeline for survivors who aren't ready for in-person support.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Ask: "Do you prefer texting or talking on the phone?"</li>
              <li>Be patient with response times and avoid pressure.</li>
              <li>Use clear, supportive language and check for understanding.</li>
            </ul>
            <p>
              Example: "I'm here for you, even if you just want to text."
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: Your Communication Strengths',
        content: (
          <div>
            <p>
              What's your strongest communication skill? What do you want to improve? Reflect on your own strengths and areas for growth as a supporter.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What comes naturally to you in conversations?</li>
              <li>What do you find challenging?</li>
              <li>How can you build on your strengths and address your challenges?</li>
            </ul>
            <p>
              Use this space to reflect on your communication style and goals.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Communication Skills Lab',
        content: <CommunicationSkillsLabSlide />,
        isInteractive: true
      }
    ]
  },
  // 10. Becoming a Peer Support Leader (expanded)
  {
    lessonKey: 'peer-lesson-10',
    slides: [
      {
        title: 'What is Peer Leadership?',
        content: (
          <div>
            <p>
              Peer leaders support, mentor, and inspire others. They model trauma-informed care, set boundaries, and foster inclusive communities. Leadership is not about authority—it's about service, example, and empowerment.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Peer leaders listen more than they speak.</li>
              <li>They create safe spaces for others to share and grow.</li>
              <li>They challenge stigma and advocate for change.</li>
            </ul>
            <p>
              Example: "As a peer leader, I want to make sure everyone feels welcome and heard."
            </p>
          </div>
        )
      },
      {
        title: 'Mentoring New Supporters',
        content: (
          <div>
            <p>
              Mentors guide new supporters, share knowledge, and encourage self-care. They help others grow without taking over. Mentoring is about walking alongside, not leading from above.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Share your experiences and lessons learned.</li>
              <li>Encourage questions and curiosity.</li>
              <li>Model healthy boundaries and self-care.</li>
            </ul>
            <p>
              Example: "It's okay to not have all the answers. What matters is that you care and are willing to learn."
            </p>
          </div>
        )
      },
      {
        title: 'Facilitating Support Groups',
        content: (
          <div>
            <p>
              Group leaders create safe, respectful spaces for sharing. They set ground rules, manage group dynamics, and ensure everyone is heard. Facilitation is about guiding, not controlling.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Start with clear agreements (confidentiality, respect, no advice-giving unless asked).</li>
              <li>Encourage participation from all members.</li>
              <li>Address conflicts or disruptions calmly and fairly.</li>
            </ul>
            <p>
              Example: "Let's make sure everyone has a chance to speak. Is there anyone who hasn't shared yet?"
            </p>
          </div>
        )
      },
      {
        title: 'Advocacy & Community Change',
        content: (
          <div>
            <p>
              Peer leaders can advocate for policy change, raise awareness, and build survivor-centered resources in their communities. Advocacy can be as simple as sharing information or as complex as organizing campaigns.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Speak up about the needs of survivors in your community.</li>
              <li>Partner with organizations to improve services and access.</li>
              <li>Challenge stigma and misinformation wherever you find it.</li>
            </ul>
            <p>
              Example: "I'm organizing a workshop on trauma-informed support for our campus."
            </p>
          </div>
        )
      },
      {
        title: 'Ethics & Responsibilities of Leadership',
        content: (
          <div>
            <p>
              Leaders uphold confidentiality, boundaries, and respect. They model ethical behavior and address issues promptly. Leadership comes with responsibility to the group and to oneself.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Be transparent about your role and limits.</li>
              <li>Address breaches of trust or safety quickly and fairly.</li>
              <li>Seek supervision or support when needed.</li>
            </ul>
            <p>
              Example: "If someone shares something that concerns me, I'll talk to them privately and seek guidance if needed."
            </p>
          </div>
        )
      },
      {
        title: 'Building Inclusive Communities',
        content: (
          <div>
            <p>
              Inclusion means welcoming all survivors, regardless of identity or experience. Leaders challenge stigma and foster belonging. An inclusive community is one where everyone feels safe, valued, and heard.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Use inclusive language and avoid assumptions.</li>
              <li>Make space for diverse voices and experiences.</li>
              <li>Address exclusion or bias when it arises.</li>
            </ul>
            <p>
              Example: "Let's make sure our group is accessible to everyone, including those with disabilities or language needs."
            </p>
          </div>
        )
      },
      {
        title: 'Handling Conflict & Group Dynamics',
        content: (
          <div>
            <p>
              Conflicts happen. Leaders mediate, listen, and help the group find solutions. They address harm and repair trust. Healthy conflict resolution strengthens the group.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Listen to all sides and validate feelings.</li>
              <li>Encourage respectful dialogue and problem-solving.</li>
              <li>Set clear expectations for behavior and participation.</li>
            </ul>
            <p>
              Example: "Let's take a break and come back to this conversation with fresh perspectives."
            </p>
          </div>
        )
      },
      {
        title: 'Sustaining Your Leadership',
        content: (
          <div>
            <p>
              Prevent burnout by delegating, seeking support, and celebrating successes. Leadership is a journey, not a solo act. Take care of yourself so you can continue to support others.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>Share responsibilities with co-leaders or group members.</li>
              <li>Take breaks and set boundaries around your time.</li>
              <li>Celebrate milestones and acknowledge progress.</li>
            </ul>
            <p>
              Example: "I'm taking a week off to recharge. I trust you all to keep things going."
            </p>
          </div>
        )
      },
      {
        title: 'Reflection: Your Leadership Journey',
        content: (
          <div>
            <p>
              What kind of leader do you want to be? What values will guide you? Reflect on your own strengths, challenges, and goals as a peer support leader.
            </p>
            <ul className="list-disc ml-6 my-2">
              <li>What qualities do you admire in leaders you've known?</li>
              <li>How do you want to support and inspire others?</li>
              <li>What support do you need to sustain your leadership?</li>
            </ul>
            <p>
              Use this space to reflect on your leadership journey and set intentions for the future.
            </p>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Interactive: Peer Leadership Challenge',
        content: <PeerLeadershipChallengeSlide />,
        isInteractive: true
      }
    ]
  },
];

const PROGRESS_KEY = 'allyai-progress';

export default function PeerSupportActiveListeningPage() {
  // Track completion state for each lesson
  const [completedLessons, setCompletedLessons] = useState<boolean[]>(Array(lessons.length).fill(false));
  const [showCongrats, setShowCongrats] = useState(false);

  // Load completion state from localStorage
  useEffect(() => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (saved) {
        const progress = JSON.parse(saved);
        const peerProgress = progress['peer'] || [];
        setCompletedLessons(Array(lessons.length).fill(false).map((_, i) => !!peerProgress[i]));
    }
  }
  }, []);

  // Show congratulations modal when all lessons are complete
  useEffect(() => {
    if (completedLessons.every(Boolean) && completedLessons.length === lessons.length) {
      setShowCongrats(true);
    }
  }, [completedLessons]);

  // Handler to mark a lesson complete
  const handleComplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
    updated[idx] = true;
      // Update localStorage for ProgressDashboard
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const peerProgress = progress['peer'] || Array(lessons.length).fill(false);
        peerProgress[idx] = true;
        progress['peer'] = peerProgress;
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      }
      return updated;
    });
  };

  // Handler to uncomplete a lesson
  const handleUncomplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
      updated[idx] = false;
      // Update localStorage for ProgressDashboard
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const peerProgress = progress['peer'] || Array(lessons.length).fill(false);
        peerProgress[idx] = false;
        progress['peer'] = peerProgress;
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
      }
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      {showCongrats && (
        <BadgeEarnedModal
          badgeName="Peer Support & Active Listening Bootcamp Completed!"
          description="Congratulations on completing all 10 minilessons and building your peer support skills! You're now ready to support others with empathy, boundaries, and leadership."
          onClose={() => setShowCongrats(false)}
        />
      )}
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Peer Support & Active Listening Bootcamp</h1>
          <p className="text-xl mb-6">Learn how to really listen, validate, and sit with someone in crisis—without trying to "fix" them. This journey is packed with interactive tools, real-world scenarios, and practical skills for allies and students, with a focus on supporting sexual assault survivors.</p>
        </section>
        <section className="space-y-8">
          {lessons.map((lesson, idx) => (
            <SlideLesson
              key={lesson.lessonKey}
              slides={lesson.slides}
              lessonKey={lesson.lessonKey}
              completed={completedLessons[idx]}
              onComplete={() => handleComplete(idx)}
              onUncomplete={() => handleUncomplete(idx)}
            />
          ))}
        </section>
      </div>
    </div>
  );
} 