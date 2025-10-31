"use client";

import React, { useState, useRef, useEffect } from 'react';

interface Slide {
  title: string;
  content: React.ReactNode;
  isInteractive?: boolean;
  isQuiz?: boolean;
  isReflection?: boolean; // New property for reflection slide
}

interface SlideLessonProps {
  slides: Slide[];
  onComplete?: () => void;
  completed?: boolean;
  lessonKey: string; // unique key for localStorage
  onUncomplete?: () => void; // New prop for uncompleting the lesson
}

export default function SlideLesson({ slides, onComplete, completed, lessonKey, onUncomplete }: SlideLessonProps) {
  const [idx, setIdx] = useState(0);
  const [reflection, setReflection] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<(string | null)[]>(Array(10).fill(null));
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isLast = idx === slides.length - 1;
  const [interactiveComplete, setInteractiveComplete] = useState(false);
  const [userResponse3, setUserResponse3] = useState('');
  const [submitted3, setSubmitted3] = useState(false);
  const [feedback3, setFeedback3] = useState('');
  // Add state for the fourth minilesson interactive activity
  const [userResponse4, setUserResponse4] = useState('');
  const [submitted4, setSubmitted4] = useState(false);
  const [feedback4, setFeedback4] = useState('');
  // Add state for the fifth minilesson interactive activity
  const [userResponse5, setUserResponse5] = useState('');
  const [submitted5, setSubmitted5] = useState(false);
  const [feedback5, setFeedback5] = useState('');
  // Add state for the sixth minilesson interactive activity
  const [userResponse6, setUserResponse6] = useState('');
  const [submitted6, setSubmitted6] = useState(false);
  const [feedback6, setFeedback6] = useState('');
  // Add state for the seventh minilesson interactive activity
  const [userResponse7, setUserResponse7] = useState('');
  const [submitted7, setSubmitted7] = useState(false);
  const [feedback7, setFeedback7] = useState('');
  // Add state for the eighth minilesson interactive activity
  const [userResponse8, setUserResponse8] = useState('');
  const [submitted8, setSubmitted8] = useState(false);
  const [feedback8, setFeedback8] = useState('');
  // Add state for the ninth minilesson interactive activity
  const [userResponse9, setUserResponse9] = useState('');
  const [submitted9, setSubmitted9] = useState(false);
  const [feedback9, setFeedback9] = useState('');
  // Add state for the tenth minilesson interactive activity
  const [userResponse10, setUserResponse10] = useState('');
  const [submitted10, setSubmitted10] = useState(false);
  const [feedback10, setFeedback10] = useState('');

  // Load progress from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('allyai-lesson-' + lessonKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.idx !== undefined) setIdx(parsed.idx);
        if (parsed.reflection !== undefined) setReflection(parsed.reflection);
        if (parsed.quizAnswers !== undefined) setQuizAnswers(parsed.quizAnswers);
        if (parsed.quizSubmitted !== undefined) setQuizSubmitted(parsed.quizSubmitted);
      }
    }
    // eslint-disable-next-line
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        'allyai-lesson-' + lessonKey,
        JSON.stringify({ idx, reflection, quizAnswers, quizSubmitted })
      );
    }
  }, [idx, reflection, quizAnswers, quizSubmitted, lessonKey]);

  useEffect(() => {
    // Reset interactiveComplete if not on the last slide or if slide is not interactive
    if (!slides[idx].isInteractive) setInteractiveComplete(false);
  }, [idx, slides]);

  const handleListen = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const slide = slides[idx];
    const utter = new window.SpeechSynthesisUtterance(
      `${slide.title}. ${typeof slide.content === 'string' ? slide.content : getTextFromReactNode(slide.content)}`
    );
    synthRef.current = utter;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  function getTextFromReactNode(node: React.ReactNode): string {
    if (typeof node === 'string') return node;
    if (Array.isArray(node)) return node.map(getTextFromReactNode).join(' ');
    if (React.isValidElement(node)) {
      const el = node as React.ReactElement<any, any>;
      return getTextFromReactNode(el.props.children);
    }
    return '';
  }

  // Custom quiz questions for legal track
  const quizQuestionsLegal = [
    {
      q: 'True or False: You must report to police to get medical care after an assault.',
      a: 'False',
      options: ['True', 'False'],
    },
    {
      q: 'Who can you ask for at the hospital for support?',
      a: 'An advocate',
      options: ['A judge', 'An advocate', 'A police officer', 'A lawyer'],
    },
    {
      q: 'Which of the following is a right you have as a survivor?',
      a: 'To refuse any part of a medical exam',
      options: [
        'To refuse any part of a medical exam',
        'To be forced to report to police',
        'To pay for a forensic exam out of pocket',
        'To be denied an interpreter'
      ],
    },
    {
      q: 'True or False: Forensic exams are free for survivors in most states.',
      a: 'True',
      options: ['True', 'False'],
    },
    {
      q: 'Which of these is NOT a barrier survivors face?',
      a: 'Guaranteed immediate justice',
      options: [
        'Fear of not being believed',
        'Worry about confidentiality',
        'Guaranteed immediate justice',
        'Financial concerns'
      ],
    },
    {
      q: 'Who can help you understand your rights and provide support during medical/legal processes?',
      a: 'An advocate',
      options: ['A stranger', 'An advocate', 'A bystander', 'A judge'],
    },
    {
      q: 'True or False: You can always ask for an advocate at the hospital.',
      a: 'True',
      options: ['True', 'False'],
    },
    {
      q: 'Which law protects your medical information?',
      a: 'HIPAA',
      options: ['HIPAA', 'FERPA', 'FOIA', 'ADA'],
    },
    {
      q: 'What is a good self-advocacy strategy?',
      a: 'Prepare questions before appointments',
      options: [
        'Stay silent',
        'Prepare questions before appointments',
        'Never ask for help',
        'Avoid all communication'
      ],
    },
    {
      q: 'Which of these is a resource for survivors?',
      a: 'RAINN.org',
      options: ['RAINN.org', 'IRS.gov', 'DMV.org', 'USPS.com'],
    },
  ];

  // Custom quiz questions for legal-lesson-2
  const quizQuestionsLegal2 = [
    {
      q: 'Who is a SANE nurse?',
      a: 'A Sexual Assault Nurse Examiner',
      options: [
        'A Sexual Assault Nurse Examiner',
        'A School Administrator',
        'A Social Advocate for Newcomers',
        'A Security and Nursing Expert'
      ],
    },
    {
      q: 'True or False: You can refuse any part of a forensic exam.',
      a: 'True',
      options: ['True', 'False'],
    },
    {
      q: 'What is the purpose of a forensic exam?',
      a: 'To collect evidence and check for injuries',
      options: [
        'To collect evidence and check for injuries',
        'To assign blame',
        'To determine guilt',
        'To provide a diagnosis only'
      ],
    },
    {
      q: 'Who can you ask for support at the hospital?',
      a: 'An advocate',
      options: ['A judge', 'An advocate', 'A police officer', 'A lawyer'],
    },
    {
      q: 'True or False: You must pay for a forensic exam out of pocket.',
      a: 'False',
      options: ['True', 'False'],
    },
    {
      q: 'What is trauma-informed care?',
      a: 'Care that avoids re-traumatization and centers survivor needs',
      options: [
        'Care that avoids re-traumatization and centers survivor needs',
        'Routine medical care',
        'Legal advice',
        'A type of insurance'
      ],
    },
    {
      q: 'Which of these is a right during medical care?',
      a: 'Right to privacy',
      options: [
        'Right to privacy',
        'Right to be forced to report',
        'Right to be denied care',
        'Right to pay extra fees'
      ],
    },
    {
      q: 'What should you do if you feel overwhelmed during a hospital visit?',
      a: 'Ask for a break or support',
      options: [
        'Ask for a break or support',
        'Leave without telling anyone',
        'Say nothing',
        'Ignore your feelings'
      ],
    },
    {
      q: 'Who can help you understand your rights at the hospital?',
      a: 'An advocate',
      options: ['A stranger', 'An advocate', 'A bystander', 'A judge'],
    },
    {
      q: 'What is a good follow-up step after medical care?',
      a: 'Seek counseling or support services',
      options: [
        'Seek counseling or support services',
        'Do nothing',
        'Avoid all help',
        'Move to another city'
      ],
    },
  ];

  // Quiz logic (for last slide)
  const quizQuestions = lessonKey === 'legal-lesson-1'
    ? quizQuestionsLegal
    : lessonKey === 'legal-lesson-2'
    ? quizQuestionsLegal2
    : lessonKey === 'trauma-lesson-1'
    ? [
        {
          q: 'What is sexual assault?',
          a: 'Any unwanted sexual contact or behavior without consent',
          options: [
            'Any unwanted sexual contact or behavior without consent',
            'A mutual romantic relationship',
            'A misunderstanding',
            'Only physical violence'
          ],
        },
        {
          q: 'Which of the following is a trauma response to sexual assault?',
          a: 'Freeze',
          options: ['Freeze', 'Ignore', 'Smile', 'Laugh'],
        },
        {
          q: 'Which brain region may become hypervigilant after trauma?',
          a: 'Amygdala',
          options: ['Amygdala', 'Cerebellum', 'Occipital lobe', 'Medulla'],
        },
        {
          q: 'What is a best practice for supporting a survivor?',
          a: 'Listen without judgment',
          options: ['Listen without judgment', 'Demand details', 'Blame them', 'Ignore them'],
        },
        {
          q: 'Which of these is NOT a myth about sexual assault?',
          a: 'Healing is possible',
          options: [
            'If you don’t remember, it didn’t happen',
            'Healing is possible',
            'If you didn’t fight back, it wasn’t really assault',
            'Trauma is a sign of weakness'
          ],
        },
        {
          q: 'What is a recommended self-care strategy for healing from sexual assault?',
          a: 'Grounding techniques',
          options: ['Grounding techniques', 'Avoiding all help', 'Suppressing emotions', 'None'],
        },
        {
          q: 'What is vicarious trauma?',
          a: 'Emotional impact from hearing about/supporting someone else’s experience',
          options: [
            'Emotional impact from hearing about/supporting someone else’s experience',
            'A physical injury',
            'A legal term',
            'A type of therapy'
          ],
        },
        {
          q: 'What is a public health impact of sexual assault?',
          a: 'Decreased productivity and increased mental health issues',
          options: [
            'Decreased productivity and increased mental health issues',
            'Better sleep',
            'Increased happiness',
            'None'
          ],
        },
        {
          q: 'What is a key point about sexual assault?',
          a: 'It’s about power and control',
          options: [
            'It’s about power and control',
            'It’s always physical',
            'It only happens at work',
            'It’s rare'
          ],
        },
        {
          q: 'What is a possible effect of trauma on memory?',
          a: 'Memory gaps or fragmented memories',
          options: [
            'Memory gaps or fragmented memories',
            'Perfect recall',
            'No effect',
            'Super memory'
          ],
        },
      ]
    : slides[idx].isQuiz
    ? [
        {
          q: 'Which of the following is a trauma response?',
          a: 'Freeze',
          options: ['Freeze', 'Ignore', 'Smile', 'Laugh'],
        },
        {
          q: 'True or False: Trauma can affect anyone.',
          a: 'True',
          options: ['True', 'False'],
        },
        {
          q: 'Which is NOT a myth about trauma?',
          a: 'Healing is possible',
          options: ['If you don’t remember, it didn’t happen', 'Healing is possible', 'If you didn’t fight back, it wasn’t assault', 'Trauma is a sign of weakness'],
        },
        {
          q: 'What is a common effect of trauma on memory?',
          a: 'Memory gaps',
          options: ['Memory gaps', 'Perfect recall', 'No effect', 'Super memory'],
        },
        {
          q: 'Which of these is a helpful response to a survivor?',
          a: 'I believe you',
          options: ['Why didn’t you fight back?', 'Are you sure?', 'I believe you', 'It’s not a big deal'],
        },
        {
          q: 'Which of these is a type of trauma?',
          a: 'Complex',
          options: ['Simple', 'Complex', 'Minor', 'None'],
        },
        {
          q: 'What is the “freeze” response?',
          a: 'Inability to move or speak',
          options: ['Running away', 'Inability to move or speak', 'Getting angry', 'Crying'],
        },
        {
          q: 'True or False: There is a “right” way to heal from trauma.',
          a: 'False',
          options: ['True', 'False'],
        },
        {
          q: 'Which of these is a trauma-informed principle?',
          a: 'Safety',
          options: ['Judgment', 'Safety', 'Blame', 'Doubt'],
        },
        {
          q: 'What should you do if you don’t know what to say to a survivor?',
          a: 'Listen and validate',
          options: ['Give advice', 'Change the subject', 'Listen and validate', 'Ignore them'],
        },
      ]
    : [];

  const allQuizAnswered = quizAnswers.every((a) => a !== null);
  const quizCorrect = quizAnswers.filter((a, i) => a === quizQuestions[i]?.a).length;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-xl font-bold flex-1">{slides[idx].title}</h3>
        <button
          onClick={handleListen}
          className={`px-3 py-1 rounded text-sm font-medium ${speaking ? 'bg-[#b7a4f9] text-white' : 'bg-white border border-[#b7a4f9] text-[#5c4db0]'}`}
          aria-label={speaking ? 'Stop audio' : 'Listen to slide'}
        >
          {speaking ? 'Stop' : 'Listen'}
        </button>
      </div>
      <div className="mb-4 text-base text-gray-700 min-h-[80px]">
        {/* Reflection input only on the dedicated reflection slide (e.g., isReflection) */}
        {slides[idx].isReflection ? (
          <>
            {slides[idx].content}
            <div className="mt-4">
              <input
                type="text"
                className="w-full border rounded p-2"
                value={reflection}
                onChange={e => setReflection(e.target.value)}
                placeholder="Write your thoughts..."
              />
            </div>
          </>
        ) : slides[idx].isQuiz ? (
          <div>
            {quizSubmitted && (
              <div className="mb-4 text-lg font-bold">
                Your Score: {quizCorrect} / 10
              </div>
            )}
            {quizQuestions.map((q, i) => (
              <div key={i} className="mb-3">
                <div className="mb-1">{i + 1}. {q.q}</div>
                <div className="flex flex-wrap gap-2">
                  {q.options.map(opt => (
                    <button
                      key={opt}
                      className={`px-3 py-1 rounded border ${quizAnswers[i] === opt ? 'bg-[#b7a4f9] text-white' : 'bg-white text-[#5c4db0] border-[#b7a4f9]'} font-medium`}
                      onClick={() => {
                        const updated = [...quizAnswers];
                        updated[i] = opt;
                        setQuizAnswers(updated);
                      }}
                      disabled={quizSubmitted}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {quizSubmitted && (
                  <div className={quizAnswers[i] === q.a ? 'text-green-700' : 'text-red-700'}>
                    {quizAnswers[i] === q.a ? 'Correct!' : `Incorrect. Correct answer: ${q.a}`}
                  </div>
                )}
              </div>
            ))}
            {!quizSubmitted && (
              <button
                className="mt-2 bg-[#b7a4f9] text-white px-6 py-2 rounded hover:bg-[#f0ebff] hover:text-[#5c4db0] transition"
                onClick={() => setQuizSubmitted(true)}
                disabled={!allQuizAnswered}
              >
                Submit Quiz
              </button>
            )}
            {quizSubmitted && quizCorrect < 7 && (
              <div className="mt-2 text-red-700 font-semibold">You need at least 7 out of 10 correct to complete this lesson. Please review your answers and try again.</div>
            )}
            {quizSubmitted && quizCorrect >= 7 && (
              <div className="mt-2 text-green-700 font-semibold">Congratulations! You passed the quiz and can mark this lesson as complete.</div>
            )}
            {quizSubmitted && (
              <button
                className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                onClick={() => {
                  setQuizSubmitted(false);
                  setQuizAnswers(Array(10).fill(null));
                }}
              >
                Retake Quiz
              </button>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-10' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your supportive, boundary-respecting response..."
              value={userResponse10}
              onChange={e => { setUserResponse10(e.target.value); setSubmitted10(false); setFeedback10(''); }}
              disabled={submitted10}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted10(true);
                const resp = userResponse10.toLowerCase();
                if (
                  resp.includes('i respect') ||
                  resp.includes('thank you for telling me') ||
                  resp.includes('i understand') ||
                  resp.includes('i appreciate your honesty') ||
                  resp.includes('your boundary') ||
                  resp.includes('i won\'t push') ||
                  resp.includes('relationship')
                ) {
                  setFeedback10('Great job! Your response shows respect for your partner\'s boundary and healthy communication in relationships.');
                } else if (resp.trim().length < 10) {
                  setFeedback10('Try to write a bit more. Focus on being supportive and respectful of your partner\'s boundary.');
                } else {
                  setFeedback10('Thank you for your response. Consider including phrases that show you respect and appreciate your partner\'s boundary.');
                }
                if (userResponse10.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted10 || !userResponse10.trim()}
            >
              Submit
            </button>
            {submitted10 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback10}</div>
                <div className="font-semibold mb-1">Example Supportive Responses:</div>
                <ul className="list-disc ml-6">
                  <li>I respect your boundary, and I appreciate you telling me.</li>
                  <li>Thank you for being honest with me. I want our relationship to feel safe for both of us.</li>
                  <li>I understand and I won\'t push you to do anything you don\'t want to do.</li>
                  <li>Your comfort matters to me. Let\'s talk about what feels good for both of us.</li>
                  <li>I\'m glad you shared your feelings. I want to support you and respect your boundaries.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted10(false);
                    setUserResponse10('');
                    setFeedback10('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-9' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your supportive, boundary-respecting response..."
              value={userResponse9}
              onChange={e => { setUserResponse9(e.target.value); setSubmitted9(false); setFeedback9(''); }}
              disabled={submitted9}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted9(true);
                const resp = userResponse9.toLowerCase();
                if (
                  resp.includes('i respect') ||
                  resp.includes('thank you for telling me') ||
                  resp.includes('i understand') ||
                  resp.includes('i appreciate your honesty') ||
                  resp.includes('your boundary') ||
                  resp.includes('i won\'t push')
                ) {
                  setFeedback9('Great job! Your response shows respect for the other person\'s boundary.');
                } else if (resp.trim().length < 10) {
                  setFeedback9('Try to write a bit more. Focus on being supportive and respectful of the boundary.');
                } else {
                  setFeedback9('Thank you for your response. Consider including phrases that show you respect and appreciate the other person\'s boundary.');
                }
                if (userResponse9.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted9 || !userResponse9.trim()}
            >
              Submit
            </button>
            {submitted9 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback9}</div>
                <div className="font-semibold mb-1">Example Supportive Responses:</div>
                <ul className="list-disc ml-6">
                  <li>I respect your boundary. Thank you for telling me.</li>
                  <li>I appreciate your honesty, and I won\'t push you.</li>
                  <li>Thank you for letting me know. I understand and support your decision.</li>
                  <li>Your comfort is important to me. I\'m glad you told me.</li>
                  <li>I won\'t ask again. Thanks for being clear.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted9(false);
                    setUserResponse9('');
                    setFeedback9('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-8' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your safe, boundary-setting response..."
              value={userResponse8}
              onChange={e => { setUserResponse8(e.target.value); setSubmitted8(false); setFeedback8(''); }}
              disabled={submitted8}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted8(true);
                const resp = userResponse8.toLowerCase();
                if (
                  resp.includes('no') ||
                  resp.includes('not comfortable') ||
                  resp.includes('please don\'t') ||
                  resp.includes('not okay') ||
                  resp.includes('pressure') ||
                  resp.includes('don\'t want to') ||
                  resp.includes('my choice')
                ) {
                  setFeedback8('Great job! Your response uses clear, safe, boundary-setting language and addresses power dynamics.');
                } else if (resp.trim().length < 10) {
                  setFeedback8('Try to write a bit more. Focus on being clear, direct, and respectful about your boundaries and your right to choose.');
                } else {
                  setFeedback8('Thank you for your response. Consider including phrases that set a clear boundary and assert your autonomy.');
                }
                if (userResponse8.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted8 || !userResponse8.trim()}
            >
              Submit
            </button>
            {submitted8 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback8}</div>
                <div className="font-semibold mb-1">Example Safe Responses:</div>
                <ul className="list-disc ml-6">
                  <li>No, I\'m not comfortable with this and I don\'t want to do it.</li>
                  <li>Please don\'t pressure me. I\'ve made my decision.</li>
                  <li>It\'s my choice, and I\'m saying no.</li>
                  <li>I don\'t want to do that, and I need you to respect my decision.</li>
                  <li>Let\'s do something else instead.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted8(false);
                    setUserResponse8('');
                    setFeedback8('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-7' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your safe, boundary-setting response..."
              value={userResponse7}
              onChange={e => { setUserResponse7(e.target.value); setSubmitted7(false); setFeedback7(''); }}
              disabled={submitted7}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted7(true);
                const resp = userResponse7.toLowerCase();
                if (
                  resp.includes('no') ||
                  resp.includes('not comfortable') ||
                  resp.includes('please don\'t') ||
                  resp.includes('not okay') ||
                  resp.includes('can\'t consent') ||
                  resp.includes('drunk') ||
                  resp.includes('alcohol')
                ) {
                  setFeedback7('Great job! Your response uses clear, safe, boundary-setting language and recognizes impaired consent.');
                } else if (resp.trim().length < 10) {
                  setFeedback7('Try to write a bit more. Focus on being clear, direct, and respectful about your boundaries and the importance of consent.');
                } else {
                  setFeedback7('Thank you for your response. Consider including phrases that set a clear boundary and acknowledge that consent cannot be given when someone is drunk.');
                }
                if (userResponse7.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted7 || !userResponse7.trim()}
            >
              Submit
            </button>
            {submitted7 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback7}</div>
                <div className="font-semibold mb-1">Example Safe Responses:</div>
                <ul className="list-disc ml-6">
                  <li>No, I\'m not comfortable with this—you\'ve been drinking and can\'t consent right now.</li>
                  <li>We shouldn\'t do anything while you\'re drunk. Consent isn\'t possible.</li>
                  <li>Let\'s wait until you\'re sober to talk about this.</li>
                  <li>I care about you, and I want to make sure everything is safe and consensual.</li>
                  <li>Alcohol makes it hard to give real consent. Let\'s stop here.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted7(false);
                    setUserResponse7('');
                    setFeedback7('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-6' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your safe, boundary-setting response..."
              value={userResponse6}
              onChange={e => { setUserResponse6(e.target.value); setSubmitted6(false); setFeedback6(''); }}
              disabled={submitted6}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted6(true);
                const resp = userResponse6.toLowerCase();
                if (
                  resp.includes('no') ||
                  resp.includes('not comfortable') ||
                  resp.includes('please don\'t') ||
                  resp.includes('i don\'t share') ||
                  resp.includes('not okay') ||
                  resp.includes('personal information')
                ) {
                  setFeedback6('Great job! Your response uses clear, safe, boundary-setting language.');
                } else if (resp.trim().length < 10) {
                  setFeedback6('Try to write a bit more. Focus on being clear, direct, and respectful about your boundaries.');
                } else {
                  setFeedback6('Thank you for your response. Consider including phrases that set a clear boundary, like “No, I don\'t share my number with people I don\'t know.”');
                }
                if (userResponse6.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted6 || !userResponse6.trim()}
            >
              Submit
            </button>
            {submitted6 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback6}</div>
                <div className="font-semibold mb-1">Example Safe Responses:</div>
                <ul className="list-disc ml-6">
                  <li>No, I don\'t share my phone number with people I don\'t know.</li>
                  <li>I\'m not comfortable giving out my number.</li>
                  <li>Sorry, I don\'t give personal information to strangers.</li>
                  <li>Please don\'t ask me for my number again.</li>
                  <li>I prefer to keep my contact information private.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted6(false);
                    setUserResponse6('');
                    setFeedback6('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-5' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your supportive, boundary-setting response..."
              value={userResponse5}
              onChange={e => { setUserResponse5(e.target.value); setSubmitted5(false); setFeedback5(''); }}
              disabled={submitted5}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted5(true);
                const resp = userResponse5.toLowerCase();
                if (
                  resp.includes('no') ||
                  resp.includes('not comfortable') ||
                  resp.includes('please don\'t') ||
                  resp.includes('i need space') ||
                  resp.includes('not okay')
                ) {
                  setFeedback5('Great job! Your response uses clear, boundary-setting language.');
                } else if (resp.trim().length < 10) {
                  setFeedback5('Try to write a bit more. Focus on being clear, direct, and respectful about your boundaries.');
                } else {
                  setFeedback5('Thank you for your response. Consider including phrases that set a clear boundary, like “No, I\'m not comfortable with that” or “Please don\'t hug me.”');
                }
                if (userResponse5.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted5 || !userResponse5.trim()}
            >
              Submit
            </button>
            {submitted5 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback5}</div>
                <div className="font-semibold mb-1">Example Supportive Responses:</div>
                <ul className="list-disc ml-6">
                  <li>No, I\'m not comfortable with hugs right now.</li>
                  <li>Thank you, but I need some space.</li>
                  <li>Please don\'t hug me—I\'m not okay with that.</li>
                  <li>I\'d rather not be touched right now.</li>
                  <li>Let\'s just talk instead.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted5(false);
                    setUserResponse5('');
                    setFeedback5('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-4' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your supportive, consent-focused question or statement..."
              value={userResponse4}
              onChange={e => { setUserResponse4(e.target.value); setSubmitted4(false); setFeedback4(''); }}
              disabled={submitted4}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted4(true);
                const resp = userResponse4.toLowerCase();
                if (
                  resp.includes('okay') ||
                  resp.includes('comfortable') ||
                  resp.includes('want to stop') ||
                  resp.includes('how are you feeling') ||
                  resp.includes('is this still good') ||
                  resp.includes('do you want to keep going')
                ) {
                  setFeedback4('Great job! Your response uses supportive, consent-focused language.');
                } else if (resp.trim().length < 10) {
                  setFeedback4('Try to write a bit more. Focus on checking in, asking about comfort, and not pressuring for details.');
                } else {
                  setFeedback4('Thank you for your response. Consider including phrases that check in, validate, or offer presence, like “Are you okay?” or “Do you want to stop?”');
                }
                if (userResponse4.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted4 || !userResponse4.trim()}
            >
              Submit
            </button>
            {submitted4 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback4}</div>
                <div className="font-semibold mb-1">Example Supportive Responses:</div>
                <ul className="list-disc ml-6">
                  <li>Are you okay with this?</li>
                  <li>Do you want to stop or take a break?</li>
                  <li>How are you feeling right now?</li>
                  <li>We can slow down or stop at any time—just let me know.</li>
                  <li>Is there anything you need to feel more comfortable?</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted4(false);
                    setUserResponse4('');
                    setFeedback4('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive && lessonKey === 'trauma-lesson-3' ? (
          <div>
            {slides[idx].content}
            <input
              type="text"
              className="w-full border rounded p-2 mt-2"
              placeholder="Type your supportive response here..."
              value={userResponse3}
              onChange={e => { setUserResponse3(e.target.value); setSubmitted3(false); setFeedback3(''); }}
              disabled={submitted3}
            />
            <button
              className="mt-2 px-4 py-2 bg-[#b7a4f9] text-white rounded hover:bg-[#8f81d6]"
              onClick={() => {
                setSubmitted3(true);
                const resp = userResponse3.toLowerCase();
                if (
                  resp.includes('here for you') ||
                  resp.includes('not your fault') ||
                  resp.includes('believe you') ||
                  resp.includes('thank you for sharing') ||
                  resp.includes('trusting me') ||
                  resp.includes('you’re not alone') ||
                  resp.includes('you are not alone')
                ) {
                  setFeedback3('Great job! Your response uses supportive, validating language.');
                } else if (resp.trim().length < 10) {
                  setFeedback3('Try to write a bit more. Focus on empathy, validation, and not pressuring for details.');
                } else {
                  setFeedback3('Thank you for your response. Consider including phrases that validate, reassure, or offer presence, like “I’m here for you” or “You’re not alone.”');
                }
                if (userResponse3.trim().length > 0) setInteractiveComplete(true);
              }}
              disabled={submitted3 || !userResponse3.trim()}
            >
              Submit
            </button>
            {submitted3 && (
              <div className="mt-4">
                <div className="font-semibold mb-2">Feedback:</div>
                <div className="mb-2">{feedback3}</div>
                <div className="font-semibold mb-1">Example Supportive Responses:</div>
                <ul className="list-disc ml-6">
                  <li>Thank you for trusting me. You’re not alone, and I’m here for you.</li>
                  <li>I’m so sorry you’re feeling this way. You don’t have to talk about it, but I’m here if you ever want to.</li>
                  <li>It’s not your fault, and you deserve support. Let me know how I can help.</li>
                </ul>
                <button
                  className="mt-4 bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] px-4 py-2 rounded hover:bg-[#f0ebff] transition font-semibold"
                  onClick={() => {
                    setSubmitted3(false);
                    setUserResponse3('');
                    setFeedback3('');
                    setInteractiveComplete(false);
                  }}
                >
                  Resubmit
                </button>
              </div>
            )}
          </div>
        ) : slides[idx].isInteractive
          ? React.isValidElement(slides[idx].content)
            ? React.cloneElement(slides[idx].content as React.ReactElement<any>, { 
                onComplete: () => {
                  setInteractiveComplete(true);
                  if (onComplete) onComplete();
                }
              })
            : null
          : slides[idx].content
        }
      </div>
      <div className="flex gap-2 mt-4">
        <button
          className="px-4 py-2 rounded bg-[#f9f7ff] border border-[#b7a4f9] text-[#5c4db0] font-semibold hover:bg-[#f0ebff]"
          onClick={() => setIdx(idx - 1)}
          disabled={idx === 0}
        >
          Back
        </button>
        {isLast ? (
          <>
            <button
              className={`px-6 py-2 rounded transition font-semibold ${
                completed ||
                (slides[idx].isQuiz && (!quizSubmitted || quizCorrect < 7)) ||
                (slides[idx].isInteractive && !interactiveComplete)
                  ? 'bg-green-200 text-green-800 cursor-default'
                  : 'bg-[#b7a4f9] text-white hover:bg-[#f0ebff] hover:text-[#5c4db0] cursor-pointer'
              }`}
              onClick={
                completed ||
                (slides[idx].isQuiz && (!quizSubmitted || quizCorrect < 7)) ||
                (slides[idx].isInteractive && !interactiveComplete)
                  ? undefined
                  : onComplete
              }
              disabled={
                completed ||
                (slides[idx].isQuiz && (!quizSubmitted || quizCorrect < 7)) ||
                (slides[idx].isInteractive && !interactiveComplete)
              }
            >
              {completed ? <span className="inline-flex items-center"><span className="mr-2">✔️</span>Completed</span> : 'Mark Complete'}
            </button>
            {completed && (
              <button
                className="ml-4 px-6 py-2 rounded transition font-semibold bg-red-200 text-red-800 border border-red-400 hover:bg-red-300 shadow"
                style={{ fontWeight: 700, fontSize: '1rem' }}
                onClick={() => {
                  if (typeof onUncomplete === 'function') onUncomplete();
                  // Reset interactive state for trauma and peer lessons
                  const keys = ['trauma-lesson-', 'peer-lesson-'];
                  for (let i = 3; i <= 10; i++) {
                    for (const prefix of keys) {
                      if (slides[idx].isInteractive && lessonKey === `${prefix}${i}`) {
                        switch (i) {
                          case 3:
                            setInteractiveComplete(false);
                            setSubmitted3(false);
                            setUserResponse3('');
                            setFeedback3('');
                            break;
                          case 4:
                            setInteractiveComplete(false);
                            setSubmitted4(false);
                            setUserResponse4('');
                            setFeedback4('');
                            break;
                          case 5:
                            setInteractiveComplete(false);
                            setSubmitted5(false);
                            setUserResponse5('');
                            setFeedback5('');
                            break;
                          case 6:
                            setInteractiveComplete(false);
                            setSubmitted6(false);
                            setUserResponse6('');
                            setFeedback6('');
                            break;
                          case 7:
                            setInteractiveComplete(false);
                            setSubmitted7(false);
                            setUserResponse7('');
                            setFeedback7('');
                            break;
                          case 8:
                            setInteractiveComplete(false);
                            setSubmitted8(false);
                            setUserResponse8('');
                            setFeedback8('');
                            break;
                          case 9:
                            setInteractiveComplete(false);
                            setSubmitted9(false);
                            setUserResponse9('');
                            setFeedback9('');
                            break;
                          case 10:
                            setInteractiveComplete(false);
                            setSubmitted10(false);
                            setUserResponse10('');
                            setFeedback10('');
                            break;
                        }
                      }
                    }
                  }
                }}
              >
                Uncomplete Lesson
              </button>
            )}
          </>
        ) : idx === slides.length - 2 ? (
          <button
            className={`px-4 py-2 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#f0ebff] hover:text-[#5c4db0] ${!reflection.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => reflection.trim() && setIdx(idx + 1)}
            disabled={!reflection.trim()}
          >
            Next
          </button>
        ) : (
          <button
            className="px-4 py-2 rounded bg-[#b7a4f9] text-white font-semibold hover:bg-[#f0ebff] hover:text-[#5c4db0]"
            onClick={() => setIdx(idx + 1)}
          >
            Next
          </button>
        )}
      </div>
      <div className="mt-2 text-xs text-gray-500">Slide {idx + 1} of {slides.length}</div>
    </div>
  );
} 