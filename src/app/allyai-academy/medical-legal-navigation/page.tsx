'use client';

import React, { useState, useEffect } from 'react';
import SlideLesson from '../components/SlideLesson';
import BadgeEarnedModal from '../components/BadgeEarnedModal';
import CaseFileExplorer from '../components/CaseFileExplorer';
import FlowchartBuilder from '../components/FlowchartBuilder';
import HospitalVisitSim from '../components/HospitalVisitSim';
import MedicalRightsChecklist from '../components/MedicalRightsChecklist';
import HospitalStaffRoleExplorer from '../components/HospitalStaffRoleExplorer';
import LegalSystemFlowchartExplorer from '../components/LegalSystemFlowchartExplorer';
import LegalRightsScenarioBuilder from '../components/LegalRightsScenarioBuilder';
import LegalRightsCardSort from '../components/LegalRightsCardSort'; 
import ReportingOptionsScenarioExplorer from '../components/ReportingOptionsScenarioExplorer';
import ReportingDecisionPathways from '../components/ReportingDecisionPathways';
import DocumentationPracticeTool from '../components/DocumentationPracticeTool';
import AdvocateOutreachSimulator from '../components/AdvocateOutreachSimulator';
import NavigationPlanBuilder from '../components/CaseFileExplorer';

const PROGRESS_KEY = 'allyai-progress';
const TRACK_KEY = 'legal';
const LESSON_COUNT = 10;

export default function MedicalLegalNavigationTrack() {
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

  // 10 detailed minilessons, each as a SlideLesson with 10 slides (9 info, 1 unique interactive)
  const lessons = [
    // 1. Why Navigation Matters
    {
      lessonKey: 'legal-lesson-1',
      slides: [
        { title: 'Why Navigation Matters', content: <div><p>Medical and legal systems are often intimidating, especially for survivors of trauma. These systems use complex language, have strict procedures, and can feel impersonal or even hostile. Many survivors feel overwhelmed, anxious, or powerless when trying to access care or justice. Understanding how these systems work—and your rights within them—can transform fear into empowerment. Knowledge is a powerful tool for self-advocacy and healing. By learning to navigate these systems, you can make informed choices, protect your rights, and access the support you deserve.</p><div className="my-2 p-3 bg-blue-50 border-l-4 border-blue-300 rounded"><b>Key Point:</b> You are not alone. There are resources, advocates, and legal protections designed to help you.</div></div> },
        { title: 'Common Myths & Misconceptions', content: <div><p>There are many myths about medical and legal systems that can discourage survivors from seeking help. For example, some believe you must report to police to get medical care, or that you have to pay for a forensic exam. In reality, you can access care without reporting, and in most states, forensic exams are free. Another myth is that you can't have an advocate with you—this is false. Advocates are available in many hospitals and legal settings to support you. Busting these myths is the first step to feeling confident and prepared.</p><ul className="list-disc ml-6 my-2"><li><b>Myth:</b> You must report to police to get medical care. <b>Fact:</b> You can get care without reporting.</li><li><b>Myth:</b> You have to pay for a forensic exam. <b>Fact:</b> In most states, forensic exams are free for survivors.</li><li><b>Myth:</b> You can't have an advocate with you. <b>Fact:</b> You can always ask for an advocate.</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Rape Kit FAQ</a></div></div> },
        { title: 'Barriers Survivors Face', content: <div><p>Survivors face many barriers when seeking help, including fear of not being believed, worry about confidentiality, financial concerns, and lack of transportation or access. Cultural stigma, language barriers, and previous negative experiences with authorities can also play a role. These barriers can make it difficult to reach out, but knowing they exist—and that you are not alone in facing them—can help you prepare and seek support.</p><ul className="list-disc ml-6 my-2"><li>Fear of not being believed or being blamed</li><li>Worry about confidentiality and privacy</li><li>Financial concerns (cost of care, missing work)</li><li>Lack of transportation or access to services</li><li>Cultural or language barriers</li><li>Previous negative experiences with police or hospitals</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.nsvrc.org/statistics" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">NSVRC: Barriers to Reporting</a></div></div> },
        { title: 'The Role of Advocates', content: <div><p>Advocates are trained professionals who support survivors through medical and legal processes. They can explain your rights, help you understand procedures, and provide emotional support. Advocates can accompany you to appointments, help you communicate with staff, and ensure your voice is heard. Many hospitals and legal organizations have advocates available 24/7. You can also find community-based advocates through local crisis centers. Don't hesitate to ask for an advocate—they are there for you.</p><ul className="list-disc ml-6 my-2"><li>Hospital advocates: support during exams and treatment</li><li>Legal advocates: help with police, court, and paperwork</li><li>Community-based advocates: ongoing support and resources</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div></div> },
        { title: 'Confidentiality & Privacy', content: <div><p>Your information is protected by law. Medical and legal professionals must follow strict confidentiality rules, but there are some exceptions (like mandatory reporting for minors or imminent harm). HIPAA protects your medical information, and many advocates have additional confidentiality protections. Always ask about privacy policies at each step, and know that you can request information in writing. If you have concerns, speak up—your privacy matters.</p><ul className="list-disc ml-6 my-2"><li>HIPAA: Federal law protecting medical information</li><li>Advocate confidentiality: often stricter than medical staff</li><li>Mandatory reporting: required in some cases (e.g., minors)</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.hhs.gov/hipaa/for-individuals/index.html" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">HHS: HIPAA Rights</a></div></div> },
        { title: 'Your Rights as a Survivor', content: <div><p>You have the right to be treated with respect, to make your own choices, and to access support. No one can force you to report or participate in any process you don't want to. You can refuse any part of an exam, request an interpreter, and have a support person present. If you feel your rights are being violated, ask to speak to a supervisor or advocate. Document your concerns and seek help from advocacy organizations if needed.</p><ul className="list-disc ml-6 my-2"><li>Right to refuse any part of an exam</li><li>Right to an interpreter</li><li>Right to a support person</li><li>Right to privacy and confidentiality</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div></div> },
        { title: 'Navigating Emotions', content: <div><p>It's normal to feel a range of emotions when navigating these systems. You might feel scared, angry, numb, or hopeful. All feelings are valid. Trauma can affect memory, concentration, and decision-making. It's okay to ask for breaks, bring a support person, or write down questions in advance. Self-care is essential—practice grounding techniques, take time to rest, and seek counseling if needed. Remember, healing is not linear, and you are doing your best.</p><ul className="list-disc ml-6 my-2"><li>Allow yourself to feel and process emotions</li><li>Seek support from trusted people</li><li>Practice self-care and grounding techniques</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-care-after-trauma" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Care After Trauma</a></div></div> },
        { title: 'Building a Support Network', content: <div><p>Having a support network can make a big difference. This can include friends, family, advocates, and professionals. Identify safe people to reach out to, join support groups or online communities, and know how to access crisis lines. You are not alone, and there are people who care and want to help. Building a support network takes time, but it's worth the effort.</p><ul className="list-disc ml-6 my-2"><li>Friends and family</li><li>Advocates and counselors</li><li>Support groups (in-person or online)</li><li>Crisis hotlines</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/national-resources-sexual-assault-survivors-and-their-loved-ones" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: National Resources</a></div></div> },
        { title: 'Self-Advocacy Skills', content: <div><p>Self-advocacy means speaking up for your needs and rights. Practice asking questions, requesting accommodations, and saying "no" when needed. Prepare questions before appointments, practice assertive communication, and know your rights and options. If you feel overwhelmed, bring a written list or ask a support person to help. Remember, you are your own best advocate, and it's okay to ask for what you need.</p><ul className="list-disc ml-6 my-2"><li>Prepare questions before appointments</li><li>Practice assertive communication</li><li>Know your rights and options</li></ul><div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div></div> },
        { title: 'Reflection: Your Navigation Journey', content: <div><p>Reflect on what you've learned about navigating medical and legal systems. What myths surprised you? What barriers do you anticipate, and how might you overcome them? Who can you turn to for support? How will you advocate for yourself or others in the future? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p><ul className="list-disc ml-6 my-2"><li>What is your biggest fear about navigating these systems?</li><li>What resources or strategies will you use?</li><li>How can you support others in your community?</li></ul></div>, isReflection: true },
        { title: 'Interactive: Myth-Busting Quiz', content: <div><p>Which of these statements are true? (Select all that apply)</p><ul className="list-disc ml-6 my-2"><li>You always have to report to police to get medical care.</li><li>You can ask for an advocate at the hospital.</li><li>You can refuse any part of a medical exam.</li><li>You must pay for a forensic exam out of pocket.</li></ul>{/* Interactive quiz logic handled in SlideLesson */}</div>, isQuiz: true },
      ],
    },
    // 2. Understanding Medical Care After Trauma
    {
      lessonKey: 'legal-lesson-2',
      slides: [
        {
          title: 'What Happens When You Seek Medical Care?',
          content: (
            <div>
              <p>After a traumatic event, seeking medical care can be overwhelming. Understanding what to expect can help reduce anxiety and empower you to make informed choices. When you arrive at a hospital or clinic, you will typically check in at the front desk and may be asked basic questions about your health and the reason for your visit. You have the right to privacy and can request to speak to someone in private if needed.</p>
              <ul className="list-disc ml-6 my-2">
                <li>You do not have to disclose details you are uncomfortable sharing at check-in.</li>
                <li>You can request a support person or advocate at any time.</li>
                <li>Emergency rooms are required to provide care regardless of your ability to pay.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: What to Expect at the Hospital</a></div>
            </div>
          ),
        },
        {
          title: 'Who Will You Meet at the Hospital?',
          content: (
            <div>
              <p>During your visit, you may interact with several professionals, each with a specific role:</p>
              <ul className="list-disc ml-6 my-2">
                <li><b>SANE Nurse (Sexual Assault Nurse Examiner):</b> Specially trained to care for survivors and collect forensic evidence.</li>
                <li><b>Doctors:</b> Provide medical treatment and assess injuries.</li>
                <li><b>Advocates:</b> Offer emotional support, explain your rights, and help you navigate the process.</li>
                <li><b>Social Workers:</b> Connect you to resources and follow-up care.</li>
                <li><b>Law Enforcement (optional):</b> Only involved if you choose to report.</li>
              </ul>
              <div className="my-2">You can always ask for an advocate or support person, and you can refuse to speak to law enforcement if you do not wish to report.</div>
            </div>
          ),
        },
        {
          title: 'What is a Forensic Exam?',
          content: (
            <div>
              <p>A forensic exam (sometimes called a "rape kit") is a medical and legal process to collect evidence after a sexual assault. The exam is voluntary, and you can refuse any part of it. The process may include:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Medical history and consent forms</li>
                <li>Physical examination and documentation of injuries</li>
                <li>Collection of evidence (swabs, clothing, photographs)</li>
                <li>Testing for sexually transmitted infections (STIs) and pregnancy</li>
                <li>Provision of emergency contraception and medications</li>
              </ul>
              <div className="my-2">You have the right to stop the exam at any time and to ask questions about each step.</div>
            </div>
          ),
        },
        {
          title: 'Your Rights During Medical Care',
          content: (
            <div>
              <p>As a patient and survivor, you have important rights:</p>
              <ul className="list-disc ml-6 my-2">
                <li>The right to refuse any part of the exam</li>
                <li>The right to an advocate or support person</li>
                <li>The right to privacy and confidentiality</li>
                <li>The right to receive care regardless of your decision to report</li>
                <li>The right to free forensic exams in most states</li>
              </ul>
              <div className="my-2">If you feel your rights are not being respected, ask to speak to a supervisor or advocate.</div>
            </div>
          ),
        },
        {
          title: 'Medical Documentation and Follow-Up',
          content: (
            <div>
              <p>Medical staff will document your visit, including injuries, treatments, and evidence collected. This documentation can be important for your care and any future legal action. You can request copies of your records and ask questions about what is being documented. Follow-up care may include:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Counseling or mental health support</li>
                <li>STI and pregnancy testing</li>
                <li>Referrals to advocacy or legal services</li>
              </ul>
              <div className="my-2">You are encouraged to seek follow-up care, even if you feel okay immediately after the event.</div>
            </div>
          ),
        },
        {
          title: 'Barriers to Medical Care',
          content: (
            <div>
              <p>Many survivors face barriers to accessing medical care, such as:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Fear of not being believed or being blamed</li>
                <li>Concerns about cost or insurance</li>
                <li>Lack of transportation or access to services</li>
                <li>Cultural or language barriers</li>
                <li>Previous negative experiences with healthcare providers</li>
              </ul>
              <div className="my-2">Advocates and social workers can help you address these barriers and connect you to resources.</div>
            </div>
          ),
        },
        {
          title: 'Trauma-Informed Care',
          content: (
            <div>
              <p>Trauma-informed care means that providers understand the impact of trauma and work to avoid re-traumatization. This includes:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Explaining each step of the process</li>
                <li>Asking for your consent before any procedure</li>
                <li>Allowing you to have a support person present</li>
                <li>Respecting your choices and boundaries</li>
                <li>Providing emotional support and resources</li>
              </ul>
              <div className="my-2">If you do not feel safe or respected, you can request a different provider or ask for an advocate.</div>
            </div>
          ),
        },
        {
          title: 'Self-Advocacy in Medical Settings',
          content: (
            <div>
              <p>Self-advocacy means speaking up for your needs and rights. In medical settings, this can include:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Asking questions about procedures and your care</li>
                <li>Requesting breaks or a support person</li>
                <li>Refusing any part of the exam</li>
                <li>Requesting written information or resources</li>
              </ul>
              <div className="my-2">You are your own best advocate, and it's okay to ask for what you need.</div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Medical Care Journey',
          content: (
            <div>
              <p>Reflect on what you've learned about seeking medical care after trauma. What steps feel most intimidating? What rights or resources are most important to you? How can you prepare for a hospital visit, or support someone else who is going through this process? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about seeking medical care?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Choose Your Path Hospital Scenario',
          content: (props: { onComplete: () => void }) => (
            <HospitalVisitSim onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 3. Your Medical Rights
    {
      lessonKey: 'legal-lesson-3',
      slides: [
        {
          title: 'Introduction to Your Medical Rights',
          content: (
            <div>
              <p>Understanding your medical rights is crucial for navigating healthcare after trauma. These rights are protected by law and ensure you receive respectful, safe, and appropriate care. Knowing your rights helps you advocate for yourself and others, avoid re-traumatization, and make informed decisions about your health.</p>
              <ul className="list-disc ml-6 my-2">
                <li>You have the right to refuse any part of a medical exam.</li>
                <li>You have the right to an advocate or support person.</li>
                <li>You have the right to privacy and confidentiality.</li>
                <li>You have the right to receive care regardless of your decision to report.</li>
                <li>You have the right to free forensic exams in most states.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Refusing Any Part of the Exam',
          content: (
            <div>
              <p>You are in control of your body and your care. You can refuse any part of a medical or forensic exam, even if you initially agreed. Medical staff must respect your decision and explain your options. If you feel pressured, ask for an advocate or supervisor.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Consent is ongoing—you can change your mind at any time.</li>
                <li>Refusing an exam does not affect your right to other care or support.</li>
                <li>Document any concerns about pressure or disrespect.</li>
              </ul>
              <div className="my-2"><b>Example:</b> "I'm not comfortable with this part of the exam. I'd like to skip it."</div>
            </div>
          ),
        },
        {
          title: 'The Right to an Advocate or Support Person',
          content: (
            <div>
              <p>You can ask for an advocate or support person at any time during your medical visit. Advocates provide emotional support, explain your rights, and help you communicate with staff. You can also bring a trusted friend or family member. If you are denied an advocate, ask to speak to a supervisor or contact a local crisis center.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Advocates are available 24/7 in many hospitals.</li>
                <li>Support people can help you remember information and ask questions.</li>
                <li>You can request a different advocate if you don't feel comfortable.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Privacy and Confidentiality',
          content: (
            <div>
              <p>Your medical information is protected by law (HIPAA). Staff must keep your records confidential, except in rare cases (like mandatory reporting for minors or imminent harm). You can ask who will see your information and request written privacy policies. If you have concerns, ask for clarification or a supervisor.</p>
              <ul className="list-disc ml-6 my-2">
                <li>HIPAA protects your medical records and information.</li>
                <li>Advocates may have even stricter confidentiality rules.</li>
                <li>You can request copies of your records and ask for corrections.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.hhs.gov/hipaa/for-individuals/index.html" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">HHS: HIPAA Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Receiving Care Without Reporting',
          content: (
            <div>
              <p>You can receive medical care and support even if you choose not to report to law enforcement. Hospitals are required to provide treatment regardless of your reporting decision. You can have evidence collected and stored anonymously in many states, giving you time to decide about reporting later.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Anonymous evidence storage is available in many states.</li>
                <li>Reporting is always your choice—there is no deadline for care.</li>
                <li>Advocates can explain your options and help you decide.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Rape Kit FAQ</a></div>
            </div>
          ),
        },
        {
          title: 'Free Forensic Exams',
          content: (
            <div>
              <p>In most states, forensic exams (rape kits) are free for survivors. You cannot be billed for the exam, even if you do not have insurance or do not report to police. If you receive a bill, contact the hospital billing department or a local advocacy organization for help.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Billing errors can happen—advocates can help resolve them.</li>
                <li>Emergency contraception and STI testing are often included.</li>
                <li>Ask for a written explanation of any charges.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Rape Kit FAQ</a></div>
            </div>
          ),
        },
        {
          title: 'Advocating for Your Rights',
          content: (
            <div>
              <p>Advocating for your rights means speaking up when something doesn't feel right. You can ask questions, request a different provider, or bring in an advocate at any time. If you feel your rights are being violated, document your concerns and seek help from advocacy organizations. Remember, you are not alone—there are people and resources ready to support you.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Keep a written record of your experience and any issues.</li>
                <li>Ask for written policies and procedures.</li>
                <li>Contact advocacy organizations for support and guidance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Common Barriers to Exercising Your Rights',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to assert your rights. Language barriers, cultural differences, and systemic biases may also play a role. Advocates and support people can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Bring a trusted person to appointments.</li>
                <li>Practice what you want to say in advance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Rights in Action',
          content: (
            <div>
              <p>Reflect on what you've learned about your medical rights. Which rights feel most important to you? What barriers might you face in exercising your rights? How can you prepare to advocate for yourself or support others? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Which right do you feel most confident about?</li>
                <li>What would you do if your rights were challenged?</li>
                <li>How can you help others understand their rights?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Medical Rights Checklist',
          content: (props: { onComplete: () => void }) => (
            <MedicalRightsChecklist onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 4. Navigating the ER/Hospital
    {
      lessonKey: 'legal-lesson-4',
      slides: [
        {
          title: 'Introduction: Navigating the ER/Hospital',
          content: (
            <div>
              <p>Hospitals and emergency rooms can be overwhelming, especially after trauma. Understanding what to expect, who you'll meet, and how to advocate for yourself can help you feel more prepared and empowered. This minilesson will walk you through each stage of a hospital visit, your rights, and practical tips for getting the care you need.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Know your rights at every stage of your visit.</li>
                <li>Learn about the roles of different staff members.</li>
                <li>Discover strategies for self-advocacy and support.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: What to Expect at the Hospital</a></div>
            </div>
          ),
        },
        {
          title: 'Arrival and Check-In',
          content: (
            <div>
              <p>When you arrive at the ER, you'll check in at the front desk. You can request a private space and ask for a support person or advocate. You do not have to share details you're uncomfortable with at this stage. If you feel unsafe or overwhelmed, let the staff know and ask for help.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request privacy and support at any time.</li>
                <li>Bring a trusted person if possible.</li>
                <li>Ask for information in your preferred language.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can always ask for an advocate or interpreter.</div>
            </div>
          ),
        },
        {
          title: 'Triage and Initial Assessment',
          content: (
            <div>
              <p>After check-in, a nurse will perform triage to assess your immediate needs. You can share as much or as little as you feel comfortable. The nurse will ask about your health, symptoms, and any injuries. You can request a trauma-informed provider and ask for an advocate to be present during this process.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Share only what you are comfortable with.</li>
                <li>Request breaks or a support person if needed.</li>
                <li>Ask questions about any procedures or forms.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-nurse-examiners" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Nurse Examiners</a></div>
            </div>
          ),
        },
        {
          title: 'Medical Exam and Treatment',
          content: (
            <div>
              <p>The medical exam may include checking for injuries, providing treatment, and offering medications to prevent infections or pregnancy. You can refuse any part of the exam and ask questions about each step. The provider should explain what they are doing and why. You can have a support person or advocate with you at all times.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Consent is required for every part of the exam.</li>
                <li>Ask for explanations and written information.</li>
                <li>Request a break or stop the exam at any time.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You are in control of your care. Speak up if you feel uncomfortable.</div>
            </div>
          ),
        },
        {
          title: 'Forensic Evidence Collection',
          content: (
            <div>
              <p>If you choose, a Sexual Assault Forensic Exam (SAFE kit) can be performed to collect evidence. This is voluntary, and you can refuse any part of it. The provider should explain the process, answer your questions, and respect your decisions. Evidence can often be stored anonymously if you are unsure about reporting.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask what will happen to the evidence and how long it will be stored.</li>
                <li>Request written information about your options.</li>
                <li>Bring a support person or advocate for emotional support.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/rape-kit" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Rape Kit FAQ</a></div>
            </div>
          ),
        },
        {
          title: 'Discharge and Follow-Up Care',
          content: (
            <div>
              <p>Before you leave, you should receive written information about follow-up care, counseling, and resources. Ask questions about medications, symptoms to watch for, and how to access additional support. You can request a follow-up appointment or call, and you can always return for more help if needed.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request written instructions and referrals.</li>
                <li>Ask for a summary of your visit and any test results.</li>
                <li>Know how to access crisis lines and support services.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can always call back with questions or concerns.</div>
            </div>
          ),
        },
        {
          title: 'Self-Advocacy and Support Strategies',
          content: (
            <div>
              <p>Self-advocacy means speaking up for your needs and rights. Bring a list of questions, request breaks, and ask for written information. If you feel your rights are not being respected, ask to speak to a supervisor or advocate. Support people can help you remember information and provide emotional support.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Practice what you want to say in advance.</li>
                <li>Bring a trusted person to appointments.</li>
                <li>Document your experience and any concerns.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Common Barriers and How to Overcome Them',
          content: (
            <div>
              <p>Barriers like fear, confusion, language differences, or previous negative experiences can make it hard to navigate the ER. Advocates, interpreters, and support people can help you overcome these barriers. Don't hesitate to ask for help, and remember you are not alone.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Request an advocate or interpreter at any time.</li>
                <li>Practice self-care and seek support after your visit.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Hospital Navigation Plan',
          content: (
            <div>
              <p>Reflect on what you've learned about navigating the ER or hospital. What steps feel most intimidating? What strategies or resources will help you feel more prepared? How can you support yourself or others during a hospital visit? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about visiting the ER?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Hospital Staff Role Explorer',
          content: (props: { onComplete: () => void }) => (
            <HospitalStaffRoleExplorer onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 5. Understanding the Legal System
    {
      lessonKey: 'legal-lesson-5',
      slides: [
        {
          title: 'Introduction: Understanding the Legal System',
          content: (
            <div>
              <p>The legal system can be confusing and intimidating, especially for survivors of trauma. Understanding how it works, what your options are, and who can support you is essential for making informed decisions. This minilesson will break down the legal process step by step, explain your rights, and provide practical tips for navigating each stage.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Learn about police reports, investigations, and court proceedings.</li>
                <li>Discover your rights and options at every stage.</li>
                <li>Find out who can support you and how to access resources.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-criminal-justice-system" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: The Criminal Justice System</a></div>
            </div>
          ),
        },
        {
          title: 'What is a Police Report?',
          content: (
            <div>
              <p>A police report is a written record of an incident, created when you contact law enforcement. Making a report is your choice, and you can decide how much information to share. The report may be used for legal, medical, or insurance purposes. You can ask for a copy and request an advocate to be present during the process.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Reporting is voluntary—you can choose if, when, and how to report.</li>
                <li>You can provide as much or as little detail as you feel comfortable.</li>
                <li>Advocates can help you understand the process and your rights.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can ask for a written summary of your report.</div>
            </div>
          ),
        },
        {
          title: 'The Investigation Process',
          content: (
            <div>
              <p>After a report is made, law enforcement may open an investigation. This can include interviews, evidence collection, and follow-up questions. You have the right to have an advocate present, to ask questions, and to take breaks. You can also choose not to participate at any time.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Investigations can take time—ask for updates and support.</li>
                <li>You can request to review your statement for accuracy.</li>
                <li>Advocates can help you communicate with investigators.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-investigations" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Investigations</a></div>
            </div>
          ),
        },
        {
          title: 'Prosecutors and Legal Representation',
          content: (
            <div>
              <p>Prosecutors decide whether to file charges and pursue a case in court. You have the right to be informed about the process, to have an advocate or attorney, and to ask questions. If you are called as a witness, you can request support and preparation. Legal aid organizations may be available to help you understand your options.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for updates and explanations at every stage.</li>
                <li>Request an advocate or attorney for support.</li>
                <li>Prepare questions in advance and take notes.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-legal-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Legal Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Court Hearings and Testimony',
          content: (
            <div>
              <p>If your case goes to court, you may be asked to testify. You have the right to support, privacy, and preparation. The court process can be stressful, but you can request breaks, ask for explanations, and have an advocate or attorney with you. You can also ask about special accommodations, such as testifying via video or behind a screen.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for a tour of the courtroom in advance if possible.</li>
                <li>Request privacy protections and support people.</li>
                <li>Prepare for questions and take breaks as needed.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can ask for a victim/witness advocate to help you navigate court.</div>
            </div>
          ),
        },
        {
          title: 'Your Rights and Options at Every Stage',
          content: (
            <div>
              <p>You have rights and options at every stage of the legal process. You can choose to participate or withdraw, request support, and ask questions. Advocates and attorneys can help you understand your rights, prepare for each step, and address any concerns.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Right to an advocate or attorney</li>
                <li>Right to privacy and support</li>
                <li>Right to make your own choices about participation</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Alternatives to Criminal Prosecution',
          content: (
            <div>
              <p>Not all cases go to court, and you have options beyond criminal prosecution. These can include civil lawsuits, protective orders, restorative justice programs, or simply seeking support and healing. Advocates and legal aid organizations can help you explore your options and decide what feels right for you.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Civil lawsuits for damages or protection</li>
                <li>Protective or restraining orders</li>
                <li>Restorative justice or mediation</li>
                <li>Support and healing without legal action</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/civil-lawsuits" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Civil Lawsuits</a></div>
            </div>
          ),
        },
        {
          title: 'Barriers to Justice and How to Overcome Them',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to navigate the legal system. Language barriers, cultural differences, and systemic biases may also play a role. Advocates, attorneys, and support people can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Request an advocate or interpreter at any time.</li>
                <li>Practice self-care and seek support throughout the process.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Legal System Navigation Plan',
          content: (
            <div>
              <p>Reflect on what you've learned about the legal system. What steps feel most intimidating? What strategies or resources will help you feel more prepared? How can you support yourself or others during a legal process? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about the legal system?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Legal Rights Scenario Builder',
          content: (props: { onComplete: () => void }) => (
            <LegalRightsScenarioBuilder onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 6. Your Legal Rights
    {
      lessonKey: 'legal-lesson-6',
      slides: [
        {
          title: 'Introduction: Your Legal Rights',
          content: (
            <div>
              <p>Knowing your legal rights is essential for navigating the justice system after trauma. These rights are protected by law and ensure you are treated fairly, have access to support, and can make informed decisions. Understanding your rights helps you advocate for yourself, avoid re-traumatization, and seek justice on your own terms.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Right to an advocate or attorney</li>
                <li>Right to privacy and support</li>
                <li>Right to make your own choices about participation</li>
                <li>Right to be informed about the process</li>
                <li>Right to protection from retaliation</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Right to an Advocate or Attorney',
          content: (
            <div>
              <p>You have the right to an advocate or attorney at every stage of the legal process. Advocates provide emotional support, explain your rights, and help you communicate with law enforcement and prosecutors. Attorneys can provide legal advice, represent you in court, and help you understand your options.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request an advocate or attorney at any time.</li>
                <li>Ask for explanations and written information.</li>
                <li>Prepare questions in advance and take notes.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-legal-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Legal Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Right to Privacy and Support',
          content: (
            <div>
              <p>Your privacy is protected by law. You can request that your identity and information be kept confidential, and you can ask for support people to be present during interviews, court, and other proceedings. If you feel your privacy is being violated, speak up and ask for an advocate or attorney.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request privacy protections at every stage.</li>
                <li>Ask who will have access to your information.</li>
                <li>Bring a support person or advocate to all meetings.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Right to Make Your Own Choices',
          content: (
            <div>
              <p>You are in control of your participation in the legal process. You can choose to participate or withdraw at any time, request support, and ask questions. Advocates and attorneys can help you understand your rights, prepare for each step, and address any concerns.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Participation is always your choice.</li>
                <li>Change your mind at any time and seek support.</li>
                <li>Ask for written explanations of your options.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can always ask for clarification or support at any stage.</div>
            </div>
          ),
        },
        {
          title: 'Right to Be Informed',
          content: (
            <div>
              <p>You have the right to be informed about the progress of your case, your options, and any decisions that affect you. Law enforcement, prosecutors, and advocates should keep you updated and answer your questions. If you feel left out, ask for updates and explanations.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request regular updates from your advocate or attorney.</li>
                <li>Ask for written summaries of meetings and decisions.</li>
                <li>Prepare questions in advance and take notes.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-criminal-justice-system" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: The Criminal Justice System</a></div>
            </div>
          ),
        },
        {
          title: 'Right to Protection from Retaliation',
          content: (
            <div>
              <p>You are protected by law from retaliation for participating in the legal process. If you experience threats, harassment, or intimidation, report it to law enforcement and your advocate or attorney. Protective orders and other legal remedies may be available to keep you safe.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Report any threats or harassment immediately.</li>
                <li>Request a protective order if needed.</li>
                <li>Ask your advocate or attorney for safety planning resources.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/civil-lawsuits" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Civil Lawsuits</a></div>
            </div>
          ),
        },
        {
          title: 'Barriers to Exercising Your Rights',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to assert your rights. Language barriers, cultural differences, and systemic biases may also play a role. Advocates and attorneys can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Practice what you want to say in advance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Self-Advocacy and Support Strategies',
          content: (
            <div>
              <p>Self-advocacy means speaking up for your needs and rights. Bring a list of questions, request breaks, and ask for written information. If you feel your rights are not being respected, ask to speak to a supervisor, advocate, or attorney. Support people can help you remember information and provide emotional support.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Practice what you want to say in advance.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Document your experience and any concerns.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Legal Rights in Action',
          content: (
            <div>
              <p>Reflect on what you've learned about your legal rights. Which rights feel most important to you? What barriers might you face in exercising your rights? How can you prepare to advocate for yourself or support others? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Which right do you feel most confident about?</li>
                <li>What would you do if your rights were challenged?</li>
                <li>How can you help others understand their rights?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Legal Rights Card Sort',
          content: (props: { onComplete: () => void }) => (
            <LegalRightsCardSort onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 7. Reporting Options & Alternatives
    {
      lessonKey: 'legal-lesson-7',
      slides: [
        {
          title: 'Introduction: Reporting Options & Alternatives',
          content: (
            <div>
              <p>Reporting an incident is a deeply personal decision. There are many options and alternatives, and no single right answer for everyone. This minilesson will help you understand your choices, what to expect, and how to get support at every step.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Learn about criminal, civil, and anonymous reporting.</li>
                <li>Discover alternatives to formal reporting.</li>
                <li>Find out how to get support and make the decision that's right for you.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/should-i-report-sexual-assault" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Should I Report?</a></div>
            </div>
          ),
        },
        {
          title: 'Criminal Reporting',
          content: (
            <div>
              <p>Criminal reporting involves contacting law enforcement and starting a police investigation. This can lead to prosecution and court proceedings. You have the right to an advocate, to decide how much to share, and to withdraw at any time. Reporting is voluntary and can be done at any time, even if some time has passed since the incident.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for an advocate before speaking to police.</li>
                <li>Request written summaries and explanations.</li>
                <li>Take breaks and ask questions as needed.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can report anonymously in some states.</div>
            </div>
          ),
        },
        {
          title: 'Civil Reporting and Lawsuits',
          content: (
            <div>
              <p>Civil reporting involves filing a lawsuit for damages or protection, such as a restraining order. This process is separate from criminal prosecution and can provide different forms of justice and support. Legal aid organizations can help you understand your options and rights in civil cases.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Seek legal advice before filing a civil suit.</li>
                <li>Ask for explanations of the process and possible outcomes.</li>
                <li>Request support from advocates or attorneys.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/civil-lawsuits" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Civil Lawsuits</a></div>
            </div>
          ),
        },
        {
          title: 'Anonymous and Third-Party Reporting',
          content: (
            <div>
              <p>Anonymous reporting allows you to share information without revealing your identity. Third-party reporting lets someone else (like an advocate or medical provider) report on your behalf. These options can help you access support and resources while maintaining privacy and control.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask about anonymous and third-party reporting in your area.</li>
                <li>Request information about how your data will be used and protected.</li>
                <li>Decide if and when you want to follow up or make a formal report.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> You can change your mind and make a formal report later if you wish.</div>
            </div>
          ),
        },
        {
          title: 'Alternatives to Reporting',
          content: (
            <div>
              <p>Alternatives to formal reporting include seeking counseling, joining support groups, using restorative justice programs, or focusing on healing and recovery. You can access medical care, advocacy, and legal advice without making a report. Your healing journey is valid, no matter what you choose.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Explore restorative justice or mediation programs.</li>
                <li>Join survivor support groups or counseling.</li>
                <li>Focus on self-care and personal healing.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/should-i-report-sexual-assault" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Alternatives to Reporting</a></div>
            </div>
          ),
        },
        {
          title: 'Barriers to Reporting and How to Overcome Them',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to report. Language barriers, cultural differences, and systemic biases may also play a role. Advocates and support people can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Practice what you want to say in advance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Self-Advocacy and Support Strategies',
          content: (
            <div>
              <p>Self-advocacy means speaking up for your needs and rights. Bring a list of questions, request breaks, and ask for written information. If you feel your rights are not being respected, ask to speak to a supervisor, advocate, or attorney. Support people can help you remember information and provide emotional support.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Practice what you want to say in advance.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Document your experience and any concerns.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Reporting Plan',
          content: (
            <div>
              <p>Reflect on what you've learned about reporting options and alternatives. What steps feel most intimidating? What strategies or resources will help you feel more prepared? How can you support yourself or others in making these decisions? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about reporting?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Reporting Decision Pathways',
          content: (props: { onComplete: () => void }) => (
            <ReportingDecisionPathways onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 8. Documentation & Advocacy Skills
    {
      lessonKey: 'legal-lesson-8',
      slides: [
        {
          title: 'Introduction: Documentation & Advocacy Skills',
          content: (
            <div>
              <p>Documentation and advocacy are powerful tools for protecting your rights and supporting your healing. Keeping accurate records, speaking up for your needs, and seeking support can make a big difference in your journey. This minilesson will teach you practical skills for documenting events, advocating for yourself, and helping others.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Learn what to document and how to do it safely.</li>
                <li>Discover advocacy strategies for medical and legal settings.</li>
                <li>Find out how to support others as an advocate.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'What to Document',
          content: (
            <div>
              <p>Documentation can include notes about incidents, medical visits, conversations, and your own feelings. Accurate records can help you remember details, support your case, and protect your rights. Keep your documentation safe and share it only with trusted people.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Write down dates, times, locations, and people involved.</li>
                <li>Include your feelings and reactions.</li>
                <li>Keep copies of important documents and communications.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> Use a secure journal or app for sensitive information.</div>
            </div>
          ),
        },
        {
          title: 'How to Document Safely',
          content: (
            <div>
              <p>Safety is key when documenting sensitive information. Use secure methods, protect your privacy, and consider who may have access to your records. If you are concerned about safety, ask an advocate or attorney for advice.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Use password-protected files or locked journals.</li>
                <li>Store documents in a safe place.</li>
                <li>Be cautious about sharing information electronically.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Advocacy in Medical Settings',
          content: (
            <div>
              <p>Advocacy in medical settings means speaking up for your needs, asking questions, and requesting support. Bring a list of questions, request breaks, and ask for written information. If you feel your rights are not being respected, ask to speak to a supervisor or advocate.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Practice what you want to say in advance.</li>
                <li>Bring a trusted person to appointments.</li>
                <li>Document your experience and any concerns.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Advocacy in Legal Settings',
          content: (
            <div>
              <p>Advocacy in legal settings means understanding your rights, asking for support, and seeking legal advice when needed. Advocates and attorneys can help you prepare for meetings, court, and other proceedings. Don't hesitate to ask for help and speak up for your needs.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Request an advocate or attorney at any time.</li>
                <li>Ask for explanations and written information.</li>
                <li>Prepare questions in advance and take notes.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-legal-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Legal Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Supporting Others as an Advocate',
          content: (
            <div>
              <p>Supporting others as an advocate means listening, believing, and helping them access resources. You can offer to accompany someone to appointments, help them document their experience, and connect them to support services. Respect their choices and empower them to make their own decisions.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Listen without judgment and offer validation.</li>
                <li>Share resources and information.</li>
                <li>Respect privacy and confidentiality.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Barriers to Documentation and Advocacy',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to document or advocate. Language barriers, cultural differences, and systemic biases may also play a role. Advocates and support people can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Practice what you want to say in advance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Documentation & Advocacy Plan',
          content: (
            <div>
              <p>Reflect on what you've learned about documentation and advocacy. What steps feel most intimidating? What strategies or resources will help you feel more prepared? How can you support yourself or others in documenting and advocating? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about documentation or advocacy?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Documentation Practice Tool',
          content: (props: { onComplete: () => void }) => (
            <DocumentationPracticeTool onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 9. Finding & Working With Advocates
    {
      lessonKey: 'legal-lesson-9',
      slides: [
        {
          title: 'Introduction: Finding & Working With Advocates',
          content: (
            <div>
              <p>Advocates are trained professionals who support survivors through medical and legal processes. They can explain your rights, help you understand procedures, and provide emotional support. Advocates can accompany you to appointments, help you communicate with staff, and ensure your voice is heard. Many hospitals and legal organizations have advocates available 24/7. You can also find community-based advocates through local crisis centers. Don't hesitate to ask for an advocate—they are there for you.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Hospital advocates: support during exams and treatment</li>
                <li>Legal advocates: help with police, court, and paperwork</li>
                <li>Community-based advocates: ongoing support and resources</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'How to Find an Advocate',
          content: (
            <div>
              <p>You can find advocates through hospitals, community centers, or online resources. Look for those who specialize in trauma-informed care. Ask about confidentiality, availability, and the types of support they offer. If you don't feel comfortable with one advocate, you can request another.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for an advocate at any time during medical or legal processes.</li>
                <li>Contact local crisis centers or advocacy organizations.</li>
                <li>Request information about confidentiality and support options.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'What to Expect from Advocacy Services',
          content: (
            <div>
              <p>Advocates can accompany you to appointments, help you understand your rights, and provide emotional support. They can also help you navigate the legal system, communicate with staff, and access resources. Advocacy services are confidential and survivor-centered.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for explanations of services and confidentiality policies.</li>
                <li>Request support for medical, legal, and emotional needs.</li>
                <li>Advocates can help you prepare for meetings and court.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'How to Communicate Your Needs',
          content: (
            <div>
              <p>When reaching out to an advocate, be clear about your needs, concerns, and goals. Practice assertive communication and ask questions. Advocates are there to support you, not judge or pressure you. If you don't feel comfortable, you can request a different advocate.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Prepare a list of questions or concerns before meetings.</li>
                <li>Be honest about your needs and boundaries.</li>
                <li>Ask for written information and resources.</li>
              </ul>
              <div className="my-2"><b>Tip:</b> Advocates are there to support your choices, not make decisions for you.</div>
            </div>
          ),
        },
        {
          title: 'Key Point: Reaching Out is a Sign of Strength',
          content: (
            <div>
              <p>Reaching out for help is a sign of strength, not weakness. Advocates are trained to support you without judgment. You can ask for help at any time, even if you're not sure what you need. Support is available 24/7 in many communities.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Contact hotlines or crisis centers for immediate support.</li>
                <li>Ask for an advocate at any stage of the process.</li>
                <li>Support is available for survivors, friends, and family.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/sexual-assault-advocates" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Sexual Assault Advocates</a></div>
            </div>
          ),
        },
        {
          title: 'Barriers to Advocacy and How to Overcome Them',
          content: (
            <div>
              <p>Barriers like fear, confusion, lack of information, or previous negative experiences can make it hard to reach out. Language barriers, cultural differences, and systemic biases may also play a role. Advocates and support people can help you overcome these barriers and ensure your voice is heard.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Ask for information in your preferred language.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Practice what you want to say in advance.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Self-Advocacy and Support Strategies',
          content: (
            <div>
              <p>Self-advocacy means speaking up for your needs and rights. Bring a list of questions, request breaks, and ask for written information. If you feel your rights are not being respected, ask to speak to a supervisor, advocate, or attorney. Support people can help you remember information and provide emotional support.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Practice what you want to say in advance.</li>
                <li>Bring a trusted person to meetings and court.</li>
                <li>Document your experience and any concerns.</li>
              </ul>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/self-advocacy" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Self-Advocacy</a></div>
            </div>
          ),
        },
        {
          title: 'Reflection: Your Advocacy Plan',
          content: (
            <div>
              <p>Reflect on what you've learned about finding and working with advocates. What steps feel most intimidating? What strategies or resources will help you feel more prepared? How can you support yourself or others in reaching out for help? Take a moment to write down your thoughts, feelings, and any questions you still have. Reflection helps deepen learning and build confidence.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is your biggest concern about reaching out for help?</li>
                <li>What resources or strategies will you use?</li>
                <li>How can you support others in your community?</li>
              </ul>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Interactive: Advocate Outreach Simulator',
          content: (props: { onComplete: () => void }) => (
            <AdvocateOutreachSimulator onComplete={props.onComplete} />
          ),
          isInteractive: true,
        },
      ],
    },
    // 10. Building Your Own Navigation Plan
    {
      lessonKey: 'legal-lesson-10',
      slides: [
        {
          title: 'Introduction: What is a Navigation Plan?',
          content: (
            <div>
              <p>A navigation plan is a personalized roadmap for handling medical and legal systems after trauma. It helps you anticipate challenges, know your rights, and take confident steps toward healing and justice. Building a plan empowers you to make informed choices, access support, and protect your well-being.</p>
              <ul className="list-disc ml-6 my-2">
                <li>Why make a plan? To reduce stress, increase safety, and feel more in control.</li>
                <li>Who is it for? Survivors, supporters, and anyone facing complex systems.</li>
                <li>What does it include? Your needs, rights, resources, support network, and next steps.</li>
              </ul>
            </div>
          ),
        },
        {
          title: 'Step 1: Assess Your Needs',
          content: (
            <div>
              <p>Start by thinking about your unique situation. What are your immediate needs? What challenges do you anticipate? Consider these areas:</p>
              <ul className="list-disc ml-6 my-2">
                <li><b>Medical:</b> Do you need a forensic exam, medical care, or follow-up treatment?</li>
                <li><b>Legal:</b> Are you considering reporting, seeking a protective order, or getting legal advice?</li>
                <li><b>Emotional:</b> Would you benefit from counseling, support groups, or advocacy?</li>
                <li><b>Safety:</b> Do you need a safety plan or help with housing, transportation, or finances?</li>
              </ul>
              <div className="my-2"><b>Tip:</b> Your needs may change over time. It's okay to revisit and update your plan.</div>
            </div>
          ),
        },
        {
          title: 'Step 2: Know Your Rights',
          content: (
            <div>
              <p>Understanding your rights is key to self-advocacy. Here are some important rights to remember:</p>
              <ul className="list-disc ml-6 my-2">
                <li>You have the right to refuse any part of a medical exam.</li>
                <li>You can ask for an advocate or support person at any time.</li>
                <li>Your information is confidential, with some exceptions (like mandatory reporting for minors).</li>
                <li>You can request an interpreter or accommodations for disabilities.</li>
                <li>You have the right to be treated with respect and dignity.</li>
              </ul>
              <div className="my-2"><b>Example:</b> "I'd like an advocate present for this conversation."</div>
              <div className="my-2"><b>Resource:</b> <a href="https://www.rainn.org/articles/your-legal-rights" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN: Your Legal Rights</a></div>
            </div>
          ),
        },
        {
          title: 'Step 3: Identify Resources',
          content: (
            <div>
              <p>There are many resources available to help you. Consider these options:</p>
              <ul className="list-disc ml-6 my-2">
                <li><b>Advocates:</b> Hospital, legal, and community-based advocates can explain your rights and support you.</li>
                <li><b>Hotlines:</b> 24/7 support for crisis, information, and referrals (e.g., <a href="https://www.rainn.org/" target="_blank" rel="noopener noreferrer" className="underline text-[#5c4db0]">RAINN</a>).</li>
                <li><b>Legal Aid:</b> Free or low-cost legal advice and representation.</li>
                <li><b>Medical Care:</b> Hospitals, clinics, and SANE nurses for exams and treatment.</li>
                <li><b>Support Groups:</b> In-person or online communities for survivors and supporters.</li>
                <li><b>Online Tools:</b> Safety planning apps, documentation tools, and resource directories.</li>
              </ul>
            </div>
          ),
        },
        {
          title: 'Step 4: Build Your Support Network',
          content: (
            <div>
              <p>Support is essential. Think about who you can trust and how to ask for help:</p>
              <ul className="list-disc ml-6 my-2">
                <li>Friends and family who listen and respect your choices.</li>
                <li>Advocates and counselors for professional support.</li>
                <li>Support groups for shared experiences and encouragement.</li>
                <li>Crisis hotlines for immediate help.</li>
              </ul>
              <div className="my-2"><b>How to ask for help:</b> "I'm going through something difficult. Can you listen or help me find resources?"</div>
              <div className="my-2"><b>What if you don't have support?</b> You can still access advocates, hotlines, and online communities.</div>
            </div>
          ),
        },
        {
          title: 'Step 5: Make an Action Plan',
          content: (
            <div>
              <p>Break down your goals into small, manageable steps. Use this template to get started:</p>
              <ul className="list-disc ml-6 my-2">
                <li><b>Goal:</b> (e.g., Get a forensic exam)</li>
                <li><b>Step 1:</b> Find the nearest hospital with a SANE nurse</li>
                <li><b>Step 2:</b> Call to ask about the process and your rights</li>
                <li><b>Step 3:</b> Arrange transportation and a support person</li>
                <li><b>Step 4:</b> Prepare questions and documents</li>
              </ul>
              <div className="my-2"><b>Tip:</b> Write your plan down and keep it in a safe place. Update it as your needs change.</div>
            </div>
          ),
        },
        {
          title: 'Step 6: Prepare for Challenges',
          content: (
            <div>
              <p>Barriers are common, but you can plan ahead. Here are some strategies:</p>
              <ul className="list-disc ml-6 my-2">
                <li><b>Fear of not being believed:</b> Bring an advocate or support person.</li>
                <li><b>Lack of resources:</b> Use hotlines and legal aid for free help.</li>
                <li><b>Re-traumatization:</b> Take breaks, ask for trauma-informed care, and use grounding techniques.</li>
                <li><b>Language or disability barriers:</b> Request interpreters or accommodations.</li>
              </ul>
              <div className="my-2"><b>Script:</b> "I need a break right now." "Can you explain my options again?"</div>
            </div>
          ),
        },
        {
          title: 'Step 7: Practice Self-Advocacy',
          content: (
            <div>
              <p>Self-advocacy is a skill you can practice. Here are some scripts and tips:</p>
              <ul className="list-disc ml-6 my-2">
                <li>"I have the right to refuse any part of this exam."</li>
                <li>"Can I have an advocate or support person with me?"</li>
                <li>"I'd like information in writing, please."</li>
                <li>"I need an interpreter."</li>
                <li>"Can you explain that in simpler terms?"</li>
              </ul>
              <div className="my-2"><b>Practice:</b> Try saying these out loud or writing your own scripts for common situations.</div>
            </div>
          ),
        },
        {
          title: 'Step 8: Reflection and Next Steps',
          content: (
            <div>
              <p>Congratulations on building your navigation plan! Take a moment to reflect on what you've learned and what you'll do next.</p>
              <ul className="list-disc ml-6 my-2">
                <li>What is one thing you feel more confident about?</li>
                <li>What resources or strategies will you use?</li>
                <li>How will you support yourself or others in the future?</li>
              </ul>
              <div className="my-2">Write your thoughts below. Reflection helps deepen learning and build confidence.</div>
            </div>
          ),
          isReflection: true,
        },
        {
          title: 'Step 9: Interactive Planning Tool',
          content: (props: { onComplete: () => void }) => <NavigationPlanBuilder onComplete={props.onComplete} />, isInteractive: true
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Medical & Legal Navigation 101</h1>
          <p className="text-xl mb-6">Break down intimidating legal and medical systems into understandable, step-by-step knowledge. This journey is packed with interactive tools, real-world scenarios, and practical skills for survivors and advocates.</p>
        </section>
        <section className="space-y-8">
          {lessons.map((lesson, idx) => (
            <SlideLesson
              key={lesson.lessonKey}
              slides={lesson.slides}
              onComplete={() => handleComplete(idx)}
              completed={completed[idx]}
              lessonKey={lesson.lessonKey}
              onUncomplete={() => {
                const updated = [...completed];
                updated[idx] = false;
                setCompleted(updated);
                if (typeof window !== 'undefined') {
                  const saved = localStorage.getItem(PROGRESS_KEY);
                  const allProgress = saved ? JSON.parse(saved) : {};
                  allProgress[TRACK_KEY] = updated;
                  localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
                }
              }}
            />
          ))}
        </section>
        {showBadge && (
          <BadgeEarnedModal
            badgeName="Legal/Medical Navigator"
            description="You've completed the Medical & Legal Navigation 101 track!"
            onClose={() => setShowBadge(false)}
          />
        )}
      </div>
    </div>
  );
} 

// Add wrappers for interactive components
const DocumentationPracticeToolSlide = (props: { onComplete: () => void }) => <DocumentationPracticeTool onComplete={props.onComplete} />;
const ReportingDecisionPathwaysSlide = (props: { onComplete: () => void }) => <ReportingDecisionPathways onComplete={props.onComplete} />;