'use client';

import React, { useState, useEffect } from 'react';
import DigitalRiskScanner from '../components/DigitalRiskScanner';
import SafetyPlanBuilder from '../components/SafetyPlanBuilder';
import TriggerSandbox from '../components/TriggerSandbox';
import SlideLesson from '../components/SlideLesson';
import DigitalSafetySelfAssessmentQuiz from '../components/DigitalSafetySelfAssessmentQuiz';
import DeviceSecurityChecklist from '../components/DeviceSecurityChecklist';
import SafeMessagingSimulator from '../components/SafeMessagingSimulator';
import SocialMediaPrivacyLab from '../components/SocialMediaPrivacyLab';
import HarassmentResponseTrainer from '../components/HarassmentResponseTrainer';
import DigitalEvidenceLab from '../components/DigitalEvidenceLab';
import TechAbuseScenario from '../components/TechAbuseScenario';
import SupportResourceExplorer from '../components/SupportResourceExplorer';
import DigitalRedFlagSpotter from '../components/DigitalRedFlagSpotter';
import BadgeEarnedModal from '../components/BadgeEarnedModal';

const PROGRESS_KEY = 'allyai-progress';
const TRACK_KEY = 'digital';
const LESSON_COUNT = 10;

const minilessons = [
  // 1. Digital Safety Self-Assessment (already present)
  {
    lessonKey: 'digital-lesson-1',
    slides: [
      {
        title: 'What is Digital Safety?',
        content: (
          <div>
            <p>Digital safety means protecting your privacy, autonomy, and well-being in online spaces. For sexual assault survivors, it’s about having control over your digital presence, communications, and data, and knowing how to avoid or respond to tech-facilitated abuse.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Digital safety covers everything from passwords to privacy settings to how you interact on social media.</li>
              <li>It’s not just about technology—it’s about your right to feel safe and respected online.</li>
              <li>Survivors may face unique risks, such as harassment, doxxing, or unwanted contact from perpetrators.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Why Survivors Face Unique Digital Risks',
        content: (
          <div>
            <p>Sexual assault survivors are often targeted for online harassment, threats, or privacy violations. Abusers may use technology to continue control, intimidation, or retaliation. This targeting can be particularly intense and persistent, as perpetrators often see the internet as a way to maintain power and control even after the original assault. The digital realm provides abusers with new tools for surveillance, harassment, and intimidation that can be difficult to escape.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Online harassment can include threats, stalking, doxxing, or spreading rumors.</li>
              <li>Perpetrators may try to access your accounts, track your location, or share private information or images.</li>
              <li>Understanding these risks is the first step to protecting yourself and your community.</li>
              <li>Abusers may use multiple platforms simultaneously to maximize their reach and impact.</li>
              <li>Digital harassment can be 24/7, making it feel inescapable and overwhelming.</li>
              <li>Perpetrators may enlist others to help with online harassment campaigns.</li>
              <li>Digital abuse can escalate quickly from minor annoyances to serious threats.</li>
            </ul>
            <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-400 rounded">
              <p className="font-semibold text-red-800">Important:</p>
              <p className="text-red-700">If you're experiencing digital harassment, you're not alone. Support is available, and there are legal and technical tools to help protect you. Document everything and reach out to trusted advocates or law enforcement if needed.</p>
            </div>
            <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
              <p className="font-semibold text-blue-800">Resources & Support:</p>
              <ul className="text-blue-700 space-y-1">
                <li>• <a href="https://www.rainn.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">RAINN National Sexual Assault Hotline</a> - 800.656.HOPE (4673)</li>
                <li>• <a href="https://www.cybercivilrights.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">Cyber Civil Rights Initiative</a> - Help with image-based abuse</li>
                <li>• <a href="https://www.techsafety.org/resources-survivors" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">Tech Safety Resources for Survivors</a></li>
                <li>• <a href="https://www.withoutmyconsent.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-900">Without My Consent</a> - Legal resources for online harassment</li>
              </ul>
            </div>
          </div>
        )
      },
      {
        title: 'Types of Tech-Facilitated Abuse',
        content: (
          <div>
            <p>Tech-facilitated abuse includes any use of technology to harm, control, or intimidate someone. This can happen through phones, computers, apps, or social media.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Doxxing: Publishing private info (address, phone, etc.) without consent.</li>
              <li>Stalking: Using GPS, social media, or spyware to track someone’s movements.</li>
              <li>Image-based abuse: Sharing or threatening to share intimate images without consent.</li>
              <li>Impersonation: Creating fake accounts to harass or deceive.</li>
              <li>Harassment: Sending repeated, unwanted messages or threats.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'The Importance of Privacy & Autonomy',
        content: (
          <div>
            <p>Privacy is your right to control who sees your information, communications, and online activity. Autonomy means making your own choices about what you share and with whom.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Survivors may need extra privacy to avoid contact with abusers or to heal safely.</li>
              <li>Autonomy is about reclaiming control after trauma—online and offline.</li>
              <li>Setting boundaries is a key part of digital safety.</li>
            </ul>
            <div className="mt-4 p-4 bg-purple-50 border-l-4 border-purple-400 rounded">
              <p className="font-semibold text-purple-800">Privacy & Autonomy Resources:</p>
              <ul className="text-purple-700 space-y-1">
                <li>• <a href="https://www.eff.org/issues/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-900">Electronic Frontier Foundation: Privacy Resources</a></li>
                <li>• <a href="https://ssd.eff.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-900">Surveillance Self-Defense Guide</a></li>
                <li>• <a href="https://www.rainn.org/articles/rebuilding-trust-after-trauma" target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-900">RAINN: Rebuilding Trust After Trauma</a></li>
                <li>• <a href="https://www.nsvrc.org/publications/understanding-trauma" target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-900">NSVRC: Understanding Trauma</a></li>
              </ul>
            </div>
          </div>
        )
      },
      {
        title: 'Understanding Digital Consent',
        content: (
          <div>
            <p>Digital consent means giving clear, informed permission for how your data, images, or communications are used. It’s as important online as it is offline.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Consent applies to sharing photos, tagging, forwarding messages, and more.</li>
              <li>You can withdraw consent at any time—online boundaries can change.</li>
              <li>Never feel pressured to share or post anything you’re not comfortable with.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Common Myths About Online Safety',
        content: (
          <div>
            <p>There are many myths about digital safety that can put survivors at risk. Let’s bust a few:</p>
            <ul className="list-disc ml-6 my-2">
              <li>Myth: “If my account is private, I’m totally safe.” (Reality: Privacy settings help, but aren’t foolproof.)</li>
              <li>Myth: “Only celebrities get doxxed or harassed.” (Reality: Anyone can be targeted.)</li>
              <li>Myth: “Deleting a message means it’s gone forever.” (Reality: Screenshots and backups can persist.)</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Recognizing Red Flags in Digital Spaces',
        content: (
          <div>
            <p>Red flags are warning signs that your digital safety may be at risk. Learn to spot them early:</p>
            <ul className="list-disc ml-6 my-2">
              <li>Unwanted friend requests or messages from strangers or ex-partners.</li>
              <li>Requests for personal info, photos, or location.</li>
              <li>Pressure to communicate on encrypted or disappearing-message apps.</li>
              <li>Accounts with no profile photo or suspicious activity.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'The Role of Boundaries Online',
        content: (
          <div>
            <p>Boundaries are limits you set to protect your well-being. Online, this means deciding who can contact you, what you share, and how you respond to requests.</p>
            <ul className="list-disc ml-6 my-2">
              <li>It’s okay to block, mute, or unfriend anyone who makes you uncomfortable.</li>
              <li>Boundaries can change over time—check in with yourself regularly.</li>
              <li>Communicate your boundaries clearly and assertively.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'How Abusers Use Technology',
        content: (
          <div>
            <p>Abusers may use technology to monitor, control, or intimidate survivors. Understanding these tactics can help you stay safer.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Spyware or stalkerware apps installed on devices.</li>
              <li>Using social media to track your location or activities.</li>
              <li>Impersonating you online to damage your reputation.</li>
              <li>Threatening to share private messages or images.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'The Impact of Digital Abuse on Survivors',
        content: (
          <div>
            <p>Digital abuse can have serious emotional, psychological, and social impacts. It can increase anxiety, depression, isolation, and fear.</p>
            <ul className="list-disc ml-6 my-2">
              <li>It’s normal to feel overwhelmed or scared after digital abuse.</li>
              <li>Support is available—reach out to trusted friends, advocates, or hotlines.</li>
              <li>Healing is possible, and you deserve safety and respect.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'The Importance of Support Networks',
        content: (
          <div>
            <p>Having a support network can make a big difference in your digital safety. Allies can help you spot risks, document abuse, and recover from incidents.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Identify trusted friends, family, or professionals you can turn to.</li>
              <li>Share your safety plan with someone you trust.</li>
              <li>Support others in your community—digital safety is a team effort.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Your Rights Online',
        content: (
          <div>
            <p>You have the right to privacy, safety, and respect online. Laws and platform policies exist to protect you, though enforcement can vary.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Know your rights under local, state, and federal law.</li>
              <li>Familiarize yourself with reporting tools on each platform.</li>
              <li>Advocate for better protections if you feel current policies fall short.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Key Terms & Definitions',
        content: (
          <div>
            <p>Understanding key terms can help you navigate digital safety resources and conversations.</p>
            <ul className="list-disc ml-6 my-2">
              <li><b>Doxxing:</b> Publishing private info without consent.</li>
              <li><b>Stalkerware:</b> Apps used to secretly monitor someone’s device.</li>
              <li><b>Two-factor authentication:</b> Extra security for your accounts.</li>
              <li><b>Metadata:</b> Hidden info in files/photos that can reveal location or device details.</li>
              <li><b>Consent:</b> Clear, informed agreement to share or participate.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Reflection: What does digital safety mean to you?',
        content: (
          <div>
            <p>Take a moment to reflect on your own digital safety. What are your biggest concerns? What strengths do you already have? Where do you want to grow?</p>
            <ul className="list-disc ml-6 my-2">
              <li>What’s one thing you learned from this lesson?</li>
              <li>What’s one digital safety habit you want to try?</li>
              <li>How can you support others in your community?</li>
            </ul>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Digital Safety Self-Assessment Quiz',
        content: <DigitalSafetySelfAssessmentQuiz />,
        isInteractive: true
      }
    ]
  },
  // 2. Understanding Digital Risks for Sexual Assault Survivors
  {
    lessonKey: 'digital-lesson-2',
    slides: [
      {
        title: 'What Are Digital Risks for Sexual Assault Survivors?',
        content: (
          <div>
            <p>Digital risks for sexual assault survivors are unique and often more severe. Perpetrators may use technology to continue control, retaliation, or intimidation long after the assault. These risks can include harassment, stalking, exposure of private information, or threats to share intimate images.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Risks often come from the perpetrator, their friends, or online communities that support abusers.</li>
              <li>Technology can be used to monitor survivors' movements, communications, and social connections.</li>
              <li>Understanding these risks is crucial for survivors seeking justice, healing, or simply living safely.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Types of Digital Risks for Survivors',
        content: (
          <div>
            <p>Sexual assault survivors face specific digital risks that can compound trauma:</p>
            <ul className="list-disc ml-6 my-2">
              <li>Online harassment and threats from perpetrators or their supporters</li>
              <li>Impersonation accounts used to discredit or harass survivors</li>
              <li>Phishing attempts targeting survivors' legal or support communications</li>
              <li>Location tracking to continue stalking or intimidation</li>
              <li>Unauthorized access to accounts containing evidence or support communications</li>
              <li>Non-consensual sharing of intimate images or private messages</li>
              <li>Doxxing to expose survivors' personal information to harassment</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Why Survivors Are Targeted',
        content: (
          <div>
            <p>Survivors may be targeted online because abusers want to maintain control, retaliate, or silence them. Technology can make it easier for abusers to reach survivors even after physical separation.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Abusers may use technology to monitor, threaten, or shame survivors.</li>
              <li>Online spaces can feel unsafe if you’ve experienced harassment or stalking.</li>
              <li>It’s not your fault if you are targeted—responsibility always lies with the abuser.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Recognizing Red Flags for Sexual Assault Survivors',
        content: (
          <div>
            <p>Red flags for sexual assault survivors include warning signs that a perpetrator or their supporters may be trying to continue abuse online:</p>
            <ul className="list-disc ml-6 my-2">
              <li>Unusual login activity on your accounts (perpetrator may have gained access)</li>
              <li>Receiving messages from unknown accounts that seem to know personal details</li>
              <li>Requests for personal information or photos from suspicious sources</li>
              <li>Pressure to use certain apps or platforms that may be used for monitoring</li>
              <li>Messages that reference your assault or legal case</li>
              <li>Fake accounts pretending to be support organizations or legal help</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Harassment & Cyberbullying Against Sexual Assault Survivors',
        content: (
          <div>
            <p>Sexual assault survivors often face targeted harassment and cyberbullying from perpetrators, their supporters, or online communities that defend abusers. This can include threats, victim-blaming, or attempts to silence survivors.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Block and report harassers whenever possible—don't engage with them.</li>
              <li>Document abusive messages for legal cases or restraining orders.</li>
              <li>Reach out to sexual assault support organizations if you feel threatened.</li>
              <li>Remember: You have the right to speak out about your experience without harassment.</li>
              <li>Consider using a pseudonym online if you're concerned about retaliation.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Doxxing & Privacy Violations Against Survivors',
        content: (
          <div>
            <p>Doxxing is when someone publishes your private information online without your consent. For sexual assault survivors, this can be especially dangerous as perpetrators may use this information to continue stalking or intimidation.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Never share more personal information than necessary online, especially if you have an active legal case.</li>
              <li>Check your privacy settings regularly and consider using a PO box or different address.</li>
              <li>If you are doxxed, document the incident and contact sexual assault support organizations.</li>
              <li>Consider changing your phone number or email if you're being targeted.</li>
              <li>Be especially careful about sharing your workplace or school information online.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Stalking & Location Tracking',
        content: (
          <div>
            <p>Some apps and devices can reveal your location to others. Abusers may use GPS, social media check-ins, or shared accounts to track survivors.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Turn off location sharing on apps you don’t trust.</li>
              <li>Be cautious about posting your location in real time.</li>
              <li>Review which apps have access to your location data.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Phishing & Scams',
        content: (
          <div>
            <p>Phishing is when someone tries to trick you into giving up personal information, often through fake emails or messages. Scams can target anyone, but survivors may be at higher risk if their information has been leaked.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Be wary of messages asking for passwords or financial info.</li>
              <li>Check the sender’s email address or phone number for signs of fraud.</li>
              <li>When in doubt, don’t click suspicious links.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Impersonation & Fake Accounts',
        content: (
          <div>
            <p>Impersonation happens when someone creates a fake account using your name or photos. This can be used to harass, scam, or damage your reputation.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Report fake accounts to the platform immediately.</li>
              <li>Warn your friends and contacts if you suspect impersonation.</li>
              <li>Keep evidence (screenshots, links) in case you need to prove the impersonation.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Account Takeovers',
        content: (
          <div>
            <p>Account takeovers occur when someone gains unauthorized access to your online accounts. This can lead to loss of privacy, harassment, or financial harm.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Use strong, unique passwords for each account.</li>
              <li>Enable two-factor authentication wherever possible.</li>
              <li>Change your passwords if you suspect an account has been compromised.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Image-Based Abuse',
        content: (
          <div>
            <p>Image-based abuse is when someone shares or threatens to share intimate images without your consent. This is a serious violation of privacy and can be deeply traumatic.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Know your rights—many places have laws against this behavior.</li>
              <li>Report image-based abuse to the platform and, if safe, to authorities.</li>
              <li>Seek support from trusted friends, advocates, or hotlines.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Apps & Devices: Hidden Risks',
        content: (
          <div>
            <p>Some apps and devices may have hidden risks, such as spyware or excessive data collection. Survivors should be especially cautious about what they install and use.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Only download apps from trusted sources.</li>
              <li>Review app permissions and privacy policies.</li>
              <li>Be alert for signs of spyware (battery drain, strange behavior).</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Digital Footprints & Data Trails',
        content: (
          <div>
            <p>Everything you do online leaves a digital footprint. This data can be collected, shared, or sold—sometimes without your knowledge.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Be mindful of what you post and share online.</li>
              <li>Regularly review your privacy settings on social media and apps.</li>
              <li>Consider using privacy-focused browsers or search engines.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Building Awareness & Resilience',
        content: (
          <div>
            <p>Awareness is your best defense against digital risks. By learning about threats and how to respond, you can build resilience and confidence online.</p>
            <ul className="list-disc ml-6 my-2">
              <li>Stay informed about new risks and scams.</li>
              <li>Share what you learn with your community.</li>
              <li>Remember: You have the right to feel safe and respected online.</li>
            </ul>
          </div>
        )
      },
      {
        title: 'Reflection: What digital risks concern you most?',
        content: (
          <div>
            <p>Take a moment to reflect on the digital risks that feel most relevant to you. What steps can you take to protect yourself? Who can you turn to for support if you feel unsafe online?</p>
            <ul className="list-disc ml-6 my-2">
              <li>What’s one risk you want to learn more about?</li>
              <li>What strengths do you already have for staying safe?</li>
              <li>How can you support others in your community?</li>
            </ul>
          </div>
        ),
        isReflection: true
      },
      {
        title: 'Digital Red Flag Spotter',
        content: <DigitalRedFlagSpotter />,
        isInteractive: true
      }
    ]
  },
  // 3. Protecting Your Devices & Accounts (SA survivor-focused)
  {
    lessonKey: 'digital-lesson-3',
    slides: [
      { title: 'Why Device Security Matters for Survivors', content: (<div><p>For sexual assault survivors, device security is not just about privacy—it’s about safety. Abusers may use technology to monitor, control, or intimidate survivors, even after the relationship ends. Protecting your devices helps you reclaim autonomy and reduce the risk of ongoing harm.</p></div>) },
      { title: 'Common Device Threats for Survivors', content: (<div><ul className="list-disc ml-6 my-2"><li>Spyware or stalkerware secretly installed by an abuser</li><li>Physical theft of your phone or laptop to access private messages or photos</li><li>Abusers using shared devices or accounts to monitor your activity</li><li>Malware from suspicious links sent by perpetrators</li></ul></div>) },
      { title: 'Strong Passwords: Your First Line of Defense', content: (<div><p>Survivors are often targeted by people who know personal details. Use strong, unique passwords that an abuser couldn’t guess. Avoid using names, birthdays, or information your abuser might know.</p></div>) },
      { title: 'Two-Factor Authentication (2FA) for Survivors', content: (<div><p>2FA adds a layer of protection if someone tries to access your accounts. If you’re worried an abuser has access to your phone or email, use an authenticator app or a trusted device only you control.</p></div>) },
      { title: 'Keeping Software Updated', content: (<div><p>Abusers may exploit outdated software to gain access. Regularly update your device’s operating system and apps to patch security holes.</p></div>) },
      { title: 'Recognizing Spyware & Stalkerware', content: (<div><p>If your abuser had physical access to your device, they may have installed spyware. Signs include rapid battery drain, overheating, or apps you don’t recognize. Trust your instincts—if something feels off, seek help from a tech advocate or support organization.</p></div>) },
      { title: 'Safe App Downloads for Survivors', content: (<div><p>Abusers may encourage you to install certain apps to monitor you. Only download apps from trusted sources, and review app permissions. If you’re unsure, ask a trusted friend or advocate for help.</p></div>) },
      { title: 'Locking Your Device: Physical & Digital Safety', content: (<div><p>Always use a PIN, password, or biometric lock. If you’re worried an abuser knows your code, change it as soon as it’s safe to do so. Consider using a longer passcode or biometric option if available.</p></div>) },
      { title: 'Physical Security: Protecting Your Space', content: (<div><p>Keep your device with you, especially if you’re concerned about someone accessing it without your consent. If you must leave it behind, log out of sensitive accounts and turn it off if possible.</p></div>) },
      { title: 'Bluetooth & Wi-Fi: Hidden Risks', content: (<div><p>Abusers can use Bluetooth or Wi-Fi to connect to your device. Turn these off when not in use, and avoid public Wi-Fi for sensitive activities. If you suspect your device is being tracked, seek help from a digital safety advocate.</p></div>) },
      { title: 'Backing Up Data: Preparing for the Unexpected', content: (<div><p>Back up important data in case your device is lost, stolen, or compromised by an abuser. Use secure, private storage options and keep backup access information safe from anyone you don’t trust.</p></div>) },
      { title: 'Account Recovery: Planning for Safety', content: (<div><p>Set up account recovery options that an abuser can’t access. Use a backup email or phone number only you control. If you’re leaving an abusive situation, update your recovery info as soon as it’s safe.</p></div>) },
      { title: 'Device Sharing: Risks for Survivors', content: (<div><p>Sharing devices with an abuser or others can put your privacy at risk. Log out of accounts and clear browsing history if you must share. If possible, use a device only you control for sensitive communication.</p></div>) },
      { title: 'Signs Your Device May Be Compromised', content: (<div><p>If your device behaves strangely, or you notice messages or calls you didn’t send, it could be a sign of compromise. Change your passwords from a safe device and seek help from a support organization if you’re concerned.</p></div>) },
      { title: 'Reflection: How can you protect your devices as a survivor?', content: (<div><p>Reflect on your current device security habits. What’s one thing you can do to make your devices safer from someone who might want to harm or monitor you?</p></div>), isReflection: true },
      { title: 'Device Security Checklist', content: <DeviceSecurityChecklist />, isInteractive: true }
    ]
  },
  // 4. Safe Communication & Messaging
  {
    lessonKey: 'digital-lesson-4',
    slides: [
      { title: 'Why Safe Communication Matters for Sexual Assault Survivors', content: (<div><p>Safe communication is crucial for sexual assault survivors who may need to communicate with legal advocates, therapists, support groups, or law enforcement without fear of interception by perpetrators or their supporters. Your communications about your case and healing journey deserve privacy and protection.</p></div>) },
      { title: 'Risks in Messaging for Sexual Assault Survivors', content: (<div><ul className="list-disc ml-6 my-2"><li>Unencrypted messages that perpetrators can intercept</li><li>Phishing attempts pretending to be from legal services or support organizations</li><li>Impersonation of advocates, lawyers, or support workers</li><li>Message forwarding without consent to perpetrators or their supporters</li><li>Fake accounts claiming to be from law enforcement or legal aid</li></ul></div>) },
      { title: 'Choosing Secure Apps for Legal & Support Communications', content: (<div><p>Use messaging apps with end-to-end encryption (like Signal or WhatsApp) for conversations with legal advocates, therapists, support groups, or law enforcement. These apps ensure that only you and the intended recipient can read your messages about your case and healing journey.</p></div>) },
      { title: 'Recognizing Phishing Targeting Sexual Assault Survivors', content: (<div><p>Be extremely wary of messages claiming to be from legal services, support organizations, or law enforcement. Perpetrators may create fake accounts pretending to be advocates or legal aid to gain access to information about your case. Always verify the sender through official channels before responding.</p></div>) },
      { title: 'Safe Sharing Practices for Sexual Assault Survivors', content: (<div><p>Think carefully before sharing personal details, photos, or locations, especially information about your assault, legal case, or healing journey. Ask yourself if you trust the recipient and whether the information could be used against you by perpetrators or their supporters.</p></div>) },
      { title: 'Disappearing Messages for Legal & Support Communications', content: (<div><p>Some apps offer disappearing messages. Use this feature for conversations about your legal case, therapy sessions, or support group discussions, but remember screenshots can still be taken. This adds an extra layer of protection for sensitive information about your assault and healing journey.</p></div>) },
      { title: 'Group Chats & Privacy for Sexual Assault Survivors', content: (<div><p>Be extremely cautious in group chats, especially support groups or legal discussion groups. Others may see your messages or add new members without your consent. Perpetrators or their supporters may infiltrate these groups to gather information about your case or healing journey.</p></div>) },
      { title: 'Blocking & Reporting Perpetrators & Supporters', content: (<div><p>Block and report anyone who harasses or threatens you, especially perpetrators or their supporters. Most apps have built-in tools for this. Document all harassment for potential legal action or restraining orders. Don't hesitate to block anyone who makes you feel unsafe or tries to gather information about your case.</p></div>) },
      { title: 'Recognizing Manipulation by Perpetrators', content: (<div><p>Watch for manipulative language or pressure to respond quickly, especially from perpetrators or their supporters. They may try to guilt-trip you, threaten you, or pressure you to share information about your case. Take your time and trust your instincts—you don't owe anyone information about your assault or healing journey.</p></div>) },
      { title: 'Avoiding Public Wi-Fi', content: (<div><p>Don’t send sensitive messages over public Wi-Fi unless you use a VPN. Public networks can be insecure.</p></div>) },
      { title: 'Deleting Message History', content: (<div><p>Regularly delete sensitive messages and clear chat history, especially on shared devices.</p></div>) },
      { title: 'Voice & Video Calls', content: (<div><p>Use secure apps for calls. Be aware of your surroundings and who might overhear.</p></div>) },
      { title: 'Recognizing Catfishing', content: (<div><p>Catfishing is when someone pretends to be someone else online. Be cautious with new contacts and verify identities.</p></div>) },
      { title: 'Setting Communication Boundaries', content: (<div><p>It’s okay to set boundaries about who can contact you and when. Communicate your preferences clearly.</p></div>) },
      { title: 'Reflection: What makes you feel safe when messaging?', content: (<div><p>Reflect on your communication habits. What helps you feel safe when messaging others?</p></div>), isReflection: true },
      { title: 'Safe Messaging Simulator', content: <SafeMessagingSimulator />, isInteractive: true }
    ]
  },
  // 5. Social Media Privacy & Boundaries
  {
    lessonKey: 'digital-lesson-5',
    slides: [
      { title: 'Why Social Media Privacy Matters for Sexual Assault Survivors', content: (<div><p>Social media can connect you with others, but it can also expose you to risks from perpetrators or their supporters. Protecting your privacy helps you control your story, protect your legal case, and maintain your safety. Perpetrators may use social media to monitor, harass, or gather information about you.</p></div>) },
      { title: 'Privacy Settings for Sexual Assault Survivors', content: (<div><p>Review and update your privacy settings regularly. Limit who can see your posts, photos, and personal info, especially if you have an active legal case or restraining order. Consider making your accounts private and being very selective about who you allow to follow you.</p></div>) },
      { title: 'Friend Requests & Followers', content: (<div><p>Be selective about accepting friend requests or followers. Don’t feel pressured to connect with everyone.</p></div>) },
      { title: 'Blocking & Reporting', content: (<div><p>Block or report anyone who makes you uncomfortable. Use platform tools to protect yourself.</p></div>) },
      { title: 'Location Sharing', content: (<div><p>Turn off location sharing on posts and stories. Avoid posting your location in real time.</p></div>) },
      { title: 'Tagging & Mentions', content: (<div><p>Control who can tag or mention you in posts. Review tags before they appear on your profile.</p></div>) },
      { title: 'Managing Old Posts', content: (<div><p>Review and delete old posts or photos that you no longer want online. Some platforms offer tools to help with this.</p></div>) },
      { title: 'Recognizing Fake Accounts', content: (<div><p>Watch for fake or impersonation accounts. Report them to the platform immediately.</p></div>) },
      { title: 'Direct Messages & Safety', content: (<div><p>Be cautious with direct messages from strangers. Don’t click links or share personal info.</p></div>) },
      { title: 'Group Privacy', content: (<div><p>Check the privacy settings of groups you join. Some groups are public and may expose your posts to a wider audience.</p></div>) },
      { title: 'Sharing Boundaries', content: (<div><p>Decide what you’re comfortable sharing online. It’s okay to keep some things private.</p></div>) },
      { title: 'Responding to Pressure', content: (<div><p>If someone pressures you to share or post, remember you have the right to say no.</p></div>) },
      { title: 'Recognizing Social Engineering', content: (<div><p>Social engineering is when someone manipulates you into revealing information. Be cautious with requests for info, even from people you know.</p></div>) },
      { title: 'Protecting Your Community', content: (<div><p>Help friends and community members stay safe by sharing tips and supporting each other.</p></div>) },
      { title: 'Reflection: What are your social media boundaries?', content: (<div><p>Reflect on your social media use. What boundaries help you feel safe and respected?</p></div>), isReflection: true },
      { title: 'Social Media Privacy Lab', content: <SocialMediaPrivacyLab />, isInteractive: true }
    ]
  },
  // 6. Responding to Online Harassment & Threats
  {
    lessonKey: 'digital-lesson-6',
    slides: [
      { title: 'What is Online Harassment Against Sexual Assault Survivors?', content: (<div><p>Online harassment against sexual assault survivors includes any unwanted, threatening, or abusive behavior through digital platforms. This can include targeted attacks from perpetrators or their supporters, threats to expose private information, victim-blaming, or attempts to silence survivors from speaking out about their experiences.</p></div>) },
      { title: 'Types of Harassment Against Sexual Assault Survivors', content: (<div><ul className="list-disc ml-6 my-2"><li>Cyberbullying and victim-blaming from perpetrators or their supporters</li><li>Doxxing to expose personal information for further harassment</li><li>Threats and intimidation to silence survivors from speaking out</li><li>Impersonation of advocates, legal services, or support organizations</li><li>Non-consensual sharing of intimate images or private messages</li><li>Coordinated attacks from online communities that defend abusers</li></ul></div>) },
      { title: 'Recognizing Harassment Against Sexual Assault Survivors', content: (<div><p>Harassment against sexual assault survivors can be obvious or subtle. Watch for repeated unwanted contact, threats, victim-blaming comments, or attempts to embarrass you or discredit your experience. Perpetrators may use multiple accounts or enlist others to harass you.</p></div>) },
      { title: 'Documenting Abuse for Legal Cases', content: (<div><p>Save evidence of harassment (screenshots, messages, emails) for potential legal action, restraining orders, or police reports. This documentation can be crucial for protecting yourself and holding perpetrators accountable. Store evidence securely and consider sharing copies with trusted advocates or legal professionals.</p></div>) },
      { title: 'Blocking & Reporting Perpetrators & Supporters', content: (<div><p>Block and report perpetrators, their supporters, and anyone who harasses you on all platforms. Use built-in tools to protect yourself. Don't hesitate to block anyone who makes you feel unsafe or tries to gather information about your case. Document all harassment for potential legal action.</p></div>) },
      { title: 'Responding to Threats from Perpetrators', content: (<div><p>If you receive threats from perpetrators or their supporters, take them seriously. Reach out to trusted friends, sexual assault advocates, legal professionals, or law enforcement if needed. Document all threats for potential restraining orders or legal action. Your safety is the priority.</p></div>) },
      { title: 'Emotional Impact of Harassment on Sexual Assault Survivors', content: (<div><p>Harassment can cause anxiety, fear, and isolation, especially for sexual assault survivors who may already be dealing with trauma. Online harassment can trigger PTSD symptoms and make healing more difficult. Remember, you are not alone and support is available from sexual assault advocates, therapists, and support groups.</p></div>) },
      { title: 'Supporting Other Sexual Assault Survivors', content: (<div><p>If you see another sexual assault survivor being harassed online, offer support and report the behavior. Bystander intervention can make a difference. Share resources, validate their experience, and help them connect with sexual assault support organizations. Remember that supporting others can also be healing for you.</p></div>) },
      { title: 'Legal Protections for Sexual Assault Survivors', content: (<div><p>Many places have laws against online harassment, stalking, and cyberstalking. Sexual assault survivors may be eligible for restraining orders, protective orders, or other legal protections. Know your rights and how to seek help from legal advocates, law enforcement, or sexual assault support organizations.</p></div>) },
      { title: 'Safety Planning', content: (<div><p>Have a plan for what to do if you are targeted. Know who you can contact and what steps to take.</p></div>) },
      { title: 'Avoiding Engagement', content: (<div><p>Don’t engage with harassers. Responding can escalate the situation. Focus on your safety and well-being.</p></div>) },
      { title: 'Self-Care Strategies', content: (<div><p>Take breaks from technology if needed. Practice self-care and reach out for support.</p></div>) },
      { title: 'Community Resources', content: (<div><p>Many organizations offer support for those facing online harassment. Don’t hesitate to seek help.</p></div>) },
      { title: 'Empowering Yourself', content: (<div><p>Knowledge is power. The more you know about harassment and your options, the more confident you’ll feel in responding.</p></div>) },
      { title: 'Reflection: How would you respond to online harassment?', content: (<div><p>Reflect on your feelings and strategies for responding to harassment. What support would you want?</p></div>), isReflection: true },
      { title: 'Harassment Response Trainer', content: <HarassmentResponseTrainer />, isInteractive: true }
    ]
  },
  // 7. Digital Evidence & Documentation
  {
    lessonKey: 'digital-lesson-7',
    slides: [
      { title: 'What is Digital Evidence for Sexual Assault Cases?', content: (<div><p>Digital evidence for sexual assault cases includes any information stored or transmitted electronically that can be used to support your legal case, protect yourself from further harm, or hold perpetrators accountable. This can include messages, photos, location data, and other digital traces that document abuse or harassment.</p></div>) },
      { title: 'Types of Digital Evidence for Sexual Assault Cases', content: (<div><ul className="list-disc ml-6 my-2"><li>Messages and emails from perpetrators or their supporters</li><li>Photos and videos documenting abuse or harassment</li><li>Call logs showing unwanted contact or threats</li><li>Social media posts by perpetrators or their supporters</li><li>Location data showing stalking or unwanted proximity</li><li>Online harassment and threats</li></ul></div>) },
      { title: 'Why Documentation Matters for Sexual Assault Survivors', content: (<div><p>Documenting abuse or harassment can help you seek support, take legal action, or protect yourself from further harm. For sexual assault survivors, this documentation can be crucial for restraining orders, legal cases, police reports, or simply proving that harassment is occurring. It can also help you track patterns of abuse over time.</p></div>) },
      { title: 'How to Document for Sexual Assault Cases', content: (<div><p>Take screenshots, save messages, and keep a record of incidents. Store evidence in a safe place that perpetrators cannot access. Consider using multiple secure storage options and sharing copies with trusted advocates or legal professionals. Document dates, times, and context for each incident.</p></div>) },
      { title: 'Safe Storage for Sexual Assault Evidence', content: (<div><p>Store digital evidence in secure, password-protected locations that perpetrators cannot access. Consider using cloud storage with strong security, encrypted drives, or secure apps. Share copies with trusted advocates or legal professionals. Never store evidence on devices that perpetrators might have access to.</p></div>) },
      { title: 'Metadata & Hidden Info for Sexual Assault Cases', content: (<div><p>Be aware that photos and files may contain metadata (like location or device info). Remove or protect this data if needed, especially if it could reveal your location or other sensitive information to perpetrators. Consider using tools to strip metadata from evidence before sharing with legal professionals.</p></div>) },
      { title: 'Organizing Evidence for Sexual Assault Cases', content: (<div><p>Keep evidence organized by date and type. This makes it easier to find and use if needed for legal cases, restraining orders, or police reports. Consider creating separate folders for different types of evidence (harassment, threats, stalking) and maintaining a timeline of incidents.</p></div>) },
      { title: 'Sharing Evidence Safely with Legal Professionals', content: (<div><p>Only share evidence with trusted legal professionals, advocates, or law enforcement. Be cautious about sending sensitive info electronically. Use secure methods to share evidence and verify the identity of anyone requesting your evidence. Consider meeting in person to share sensitive information when possible.</p></div>) },
      { title: 'Legal Considerations for Sexual Assault Evidence', content: (<div><p>Know your rights regarding digital evidence for sexual assault cases. Laws vary by location and situation. Digital evidence can be crucial for restraining orders, legal cases, and police reports. Consult with legal advocates or attorneys who specialize in sexual assault cases to understand how to properly preserve and present your evidence.</p></div>) },
      { title: 'When to Seek Help for Sexual Assault Survivors', content: (<div><p>If you feel unsafe or overwhelmed, reach out to sexual assault advocates, legal professionals, or support organizations immediately. Don't wait until the situation escalates. Sexual assault support organizations can help you navigate legal options, find resources, and connect you with professionals who understand the unique challenges survivors face.</p></div>) },
      { title: 'Protecting Others', content: (<div><p>Be mindful of others’ privacy when documenting group chats or shared content.</p></div>) },
      { title: 'Backing Up Evidence', content: (<div><p>Keep backup copies of important evidence in separate, secure locations.</p></div>) },
      { title: 'Reviewing Evidence Regularly', content: (<div><p>Review your evidence periodically to ensure it’s up to date and securely stored.</p></div>) },
      { title: 'Empowering Yourself', content: (<div><p>Documenting your experiences can be empowering. It’s a way to take control and protect yourself.</p></div>) },
      { title: 'Reflection: What would you want to document?', content: (<div><p>Reflect on what types of evidence you might want to keep. How would you store it safely?</p></div>), isReflection: true },
      { title: 'Digital Evidence Lab', content: <DigitalEvidenceLab />, isInteractive: true }
    ]
  },
  // 8. Technology-Facilitated Abuse
  {
    lessonKey: 'digital-lesson-8',
    slides: [
      { title: 'What is Technology-Facilitated Abuse?', content: (<div><p>This type of abuse uses technology to control, harass, or harm someone. It can include stalking, monitoring, or spreading harmful content.</p></div>) },
      { title: 'Common Tactics', content: (<div><ul className="list-disc ml-6 my-2"><li>Spyware and stalkerware</li><li>Impersonation</li><li>Threats and blackmail</li><li>Non-consensual sharing of images</li></ul></div>) },
      { title: 'Recognizing Signs', content: (<div><p>Signs of tech-facilitated abuse include sudden device issues, feeling watched, or receiving strange messages.</p></div>) },
      { title: 'Protecting Your Privacy', content: (<div><p>Review your privacy settings and app permissions regularly. Remove apps you don’t recognize.</p></div>) },
      { title: 'Responding to Abuse', content: (<div><p>If you suspect abuse, document incidents and seek help from trusted sources.</p></div>) },
      { title: 'Safe Device Use', content: (<div><p>Use secure passwords, enable 2FA, and keep your device updated to reduce risk.</p></div>) },
      { title: 'Location Tracking Risks', content: (<div><p>Turn off location sharing and be cautious about posting your location online.</p></div>) },
      { title: 'Social Media & Abuse', content: (<div><p>Abusers may use social media to monitor or harass. Block and report suspicious accounts.</p></div>) },
      { title: 'Legal Protections', content: (<div><p>Many places have laws against tech-facilitated abuse. Know your rights and how to seek help.</p></div>) },
      { title: 'Supporting Others', content: (<div><p>If you know someone experiencing tech abuse, offer support and share resources.</p></div>) },
      { title: 'Community Resources', content: (<div><p>Many organizations offer help for those facing tech-facilitated abuse. Don’t hesitate to reach out.</p></div>) },
      { title: 'Safety Planning', content: (<div><p>Have a plan for what to do if you are targeted. Know who you can contact and what steps to take.</p></div>) },
      { title: 'Empowering Yourself', content: (<div><p>Learning about tech-facilitated abuse helps you protect yourself and others.</p></div>) },
      { title: 'Healing & Moving Forward', content: (<div><p>Healing is possible. Support, knowledge, and community can help you move forward after abuse.</p></div>) },
      { title: 'Reflection: What’s one sign of tech-facilitated abuse you learned?', content: (<div><p>Reflect on what you’ve learned about tech-facilitated abuse. What steps can you take to protect yourself?</p></div>), isReflection: true },
      { title: 'Tech Abuse Scenario', content: <TechAbuseScenario />, isInteractive: true }
    ]
  },
  // 9. Community, Support, & Resources
  {
    lessonKey: 'digital-lesson-9',
    slides: [
      { title: 'Why Community Matters', content: (<div><p>Community can provide support, resources, and a sense of belonging. Survivors don’t have to face digital risks alone.</p></div>) },
      { title: 'Finding Support', content: (<div><p>Look for support groups, hotlines, or online communities focused on digital safety and survivor support.</p></div>) },
      { title: 'Trusted Allies', content: (<div><p>Identify trusted friends, family, or professionals you can turn to for help.</p></div>) },
      { title: 'Reporting Resources', content: (<div><p>Know how to report abuse or harassment on different platforms. Each has its own tools and policies.</p></div>) },
      { title: 'Legal Help', content: (<div><p>Legal professionals and advocacy organizations can help you understand your rights and options.</p></div>) },
      { title: 'Mental Health Support', content: (<div><p>Mental health professionals can help you cope with the emotional impact of digital risks.</p></div>) },
      { title: 'Online Safety Networks', content: (<div><p>Join networks or forums focused on digital safety. Share tips and learn from others’ experiences.</p></div>) },
      { title: 'Supporting Others', content: (<div><p>Offer support to others in your community. Share resources and encourage safe practices.</p></div>) },
      { title: 'Building Resilience', content: (<div><p>Resilience comes from knowledge, support, and self-care. Build your skills and confidence over time.</p></div>) },
      { title: 'Advocacy & Awareness', content: (<div><p>Advocate for better digital safety policies and resources in your community.</p></div>) },
      { title: 'Inclusive Support', content: (<div><p>Ensure support is accessible and inclusive for all survivors, regardless of identity or background.</p></div>) },
      { title: 'Resource Lists', content: (<div><p>Keep a list of helpful resources (hotlines, websites, organizations) handy for yourself and others.</p></div>) },
      { title: 'Self-Advocacy', content: (<div><p>Learn to advocate for your own needs and boundaries in digital spaces.</p></div>) },
      { title: 'Celebrating Progress', content: (<div><p>Celebrate your progress and the progress of your community in building digital safety.</p></div>) },
      { title: 'Reflection: Who could you reach out to for digital safety support?', content: (<div><p>Reflect on your support network. Who can you turn to for help or advice?</p></div>), isReflection: true },
      { title: 'Support Resource Explorer', content: <SupportResourceExplorer />, isInteractive: true }
    ]
  },
  // 10. Building Your Digital Safety Plan
  {
    lessonKey: 'digital-lesson-10',
    slides: [
      { title: 'What is a Digital Safety Plan?', content: (<div><p>A digital safety plan is a personalized set of steps to protect your privacy, security, and well-being online.</p></div>) },
      { title: 'Why Make a Plan?', content: (<div><p>Having a plan helps you respond quickly to risks and feel more confident online.</p></div>) },
      { title: 'Assessing Your Risks', content: (<div><p>Identify the digital risks most relevant to you. Consider your devices, accounts, and online activities.</p></div>) },
      { title: 'Setting Priorities', content: (<div><p>Decide which safety steps are most important for your situation. Focus on what matters most to you.</p></div>) },
      { title: 'Choosing Tools & Strategies', content: (<div><p>Pick tools and strategies that fit your needs (e.g., password managers, VPNs, secure messaging apps).</p></div>) },
      { title: 'Sharing Your Plan', content: (<div><p>Share your plan with trusted allies if you feel comfortable. They can help you stay accountable and safe.</p></div>) },
      { title: 'Updating Your Plan', content: (<div><p>Review and update your plan regularly as your needs and risks change.</p></div>) },
      { title: 'Emergency Contacts', content: (<div><p>Keep a list of emergency contacts and resources handy in case you need help quickly.</p></div>) },
      { title: 'Safe Storage', content: (<div><p>Store your plan in a secure, private location. Consider both digital and physical copies.</p></div>) },
      { title: 'Practicing Your Plan', content: (<div><p>Practice using your safety tools and following your plan so you’re ready if a risk arises.</p></div>) },
      { title: 'Supporting Others', content: (<div><p>Help friends or community members build their own digital safety plans.</p></div>) },
      { title: 'Overcoming Barriers', content: (<div><p>Identify and address any barriers to following your plan (e.g., lack of resources, technical skills).</p></div>) },
      { title: 'Celebrating Success', content: (<div><p>Celebrate your progress in building and following your plan. Every step counts!</p></div>) },
      { title: 'Staying Empowered', content: (<div><p>Remember, you have the right to feel safe and empowered online. Your plan is a tool for self-advocacy.</p></div>) },
      { title: 'Reflection: What’s one step you want to add to your digital safety plan?', content: (<div><p>Reflect on your plan. What’s one new step you want to try?</p></div>), isReflection: true },
      { title: 'Safety Plan Builder', content: <SafetyPlanBuilder />, isInteractive: true }
    ]
  }
];

export default function DigitalSafetyTrack() {
  const [completedLessons, setCompletedLessons] = useState<boolean[]>(Array(minilessons.length).fill(false));
  const [showCongrats, setShowCongrats] = useState(false);

  // Load completion state from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const digitalProgress = parsed[TRACK_KEY] || [];
        setCompletedLessons(Array(minilessons.length).fill(false).map((_, i) => !!digitalProgress[i]));
      }
    }
  }, []);

  // Show congratulations modal when all lessons are complete
  useEffect(() => {
    if (completedLessons.every(Boolean) && completedLessons.length === minilessons.length) {
      setShowCongrats(true);
    }
  }, [completedLessons]);

  // Helper function to update progress with activity dates
  const updateProgressWithActivity = (progress: any, trackKey: string, lessonIndex: number, completed: boolean) => {
    const trackProgress = progress[trackKey] || Array(minilessons.length).fill(false);
    trackProgress[lessonIndex] = completed;
    progress[trackKey] = trackProgress;
    
    // Add activity date if completing a lesson
    if (completed) {
      const today = new Date().toDateString();
      const dates = progress.dates || [];
      if (!dates.includes(today)) {
        dates.push(today);
        progress.dates = dates;
      }
    }
    
    return progress;
  };

  // Handler to mark a lesson complete
  const handleComplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
      updated[idx] = true;
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const updatedProgress = updateProgressWithActivity(progress, TRACK_KEY, idx, true);
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
      }
      return updated;
    });
  };

  // Handler to uncomplete a lesson
  const handleUncomplete = (idx: number) => {
    setCompletedLessons(prev => {
      const updated = [...prev];
      updated[idx] = false;
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(PROGRESS_KEY);
        const progress = saved ? JSON.parse(saved) : {};
        const updatedProgress = updateProgressWithActivity(progress, TRACK_KEY, idx, false);
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
      }
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-[#f9f7ff] font-serif text-[#3a3a3a] px-4 py-12">
      {showCongrats && (
        <BadgeEarnedModal
          badgeName="Digital Safety for Sexual Assault Survivors Completed!"
          description="Congratulations on completing all 10 minilessons and building your digital safety skills! You're now equipped with the knowledge and tools to protect your privacy, autonomy, and well-being online."
          onClose={() => setShowCongrats(false)}
        />
      )}
      <div className="max-w-[1400px] mx-auto space-y-16">
        <section>
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">Digital Safety for Sexual Assault Survivors</h1>
          <p className="text-xl mb-6">Learn how to protect your privacy, autonomy, and mental health online—especially as a survivor. This journey is packed with interactive tools, real-world knowledge, and practical skills for survivors and allies facing tech-facilitated abuse, harassment, or privacy risks.</p>
        </section>
        <section className="space-y-8">
          {minilessons.map((lesson, idx) => (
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