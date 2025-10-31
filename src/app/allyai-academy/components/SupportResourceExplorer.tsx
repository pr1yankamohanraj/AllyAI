"use client";
import React, { useState } from "react";

interface SupportResource {
  id: string;
  name: string;
  type: 'crisis' | 'legal' | 'medical' | 'therapy' | 'advocacy' | 'community';
  description: string;
  services: string[];
  contactInfo: string;
  availability: string;
  cost: string;
  location: string;
  accessibility: string[];
  languages: string[];
  specializations: string[];
}

interface ResourceCategory {
  id: number;
  title: string;
  description: string;
  icon: string;
  resources: SupportResource[];
  priority: 'immediate' | 'urgent' | 'ongoing';
}

const resourceCategories: ResourceCategory[] = [
  {
    id: 1,
    title: "Crisis & Emergency Support",
    description: "Immediate help for urgent situations",
    icon: "🚨",
    priority: 'immediate',
    resources: [
      {
        id: "crisis1",
        name: "National Sexual Assault Hotline",
        type: 'crisis',
        description: "24/7 confidential crisis support and information",
        services: [
          "Crisis counseling and emotional support",
          "Information about medical and legal options",
          "Help finding local resources",
          "Support for friends and family"
        ],
        contactInfo: "1-800-656-HOPE (4673) | Online chat available",
        availability: "24/7",
        cost: "Free",
        location: "National",
        accessibility: ["Phone", "Online chat", "TTY available"],
        languages: ["English", "Spanish", "200+ languages via interpreter"],
        specializations: ["Sexual assault survivors", "Crisis intervention", "Resource referrals"]
      },
      {
        id: "crisis2",
        name: "National Domestic Violence Hotline",
        type: 'crisis',
        description: "Support for domestic violence and intimate partner violence",
        services: [
          "Crisis intervention and safety planning",
          "Emergency shelter referrals",
          "Legal advocacy information",
          "Support for LGBTQ+ survivors"
        ],
        contactInfo: "1-800-799-SAFE (7233) | Text START to 88788",
        availability: "24/7",
        cost: "Free",
        location: "National",
        accessibility: ["Phone", "Text", "Online chat", "TTY available"],
        languages: ["English", "Spanish", "200+ languages via interpreter"],
        specializations: ["Domestic violence", "Intimate partner violence", "Safety planning"]
      }
    ]
  },
  {
    id: 2,
    title: "Legal Support & Advocacy",
    description: "Legal assistance and rights information",
    icon: "⚖️",
    priority: 'urgent',
    resources: [
      {
        id: "legal1",
        name: "Legal Aid Services",
        type: 'legal',
        description: "Free legal assistance for low-income individuals",
        services: [
          "Restraining order assistance",
          "Family law support",
          "Housing rights advocacy",
          "Employment discrimination help"
        ],
        contactInfo: "Find local office at legalaid.org",
        availability: "Business hours, some emergency services",
        cost: "Free for qualifying individuals",
        location: "Local offices nationwide",
        accessibility: ["In-person", "Phone", "Online applications"],
        languages: ["English", "Spanish", "Local language support"],
        specializations: ["Civil legal issues", "Low-income individuals", "Family law"]
      },
      {
        id: "legal2",
        name: "Victim Rights Advocates",
        type: 'advocacy',
        description: "Support navigating the criminal justice system",
        services: [
          "Criminal case accompaniment",
          "Victim rights education",
          "Court preparation support",
          "Restitution assistance"
        ],
        contactInfo: "Contact local prosecutor's office or victim services",
        availability: "Business hours, some 24/7 response",
        cost: "Free",
        location: "Local communities",
        accessibility: ["In-person", "Phone", "Video calls"],
        languages: ["English", "Local language support"],
        specializations: ["Criminal justice system", "Victim rights", "Court support"]
      }
    ]
  },
  {
    id: 3,
    title: "Medical & Healthcare Support",
    description: "Medical care and health services",
    icon: "🏥",
    priority: 'urgent',
    resources: [
      {
        id: "medical1",
        name: "Sexual Assault Nurse Examiner (SANE)",
        type: 'medical',
        description: "Specialized medical care and evidence collection",
        services: [
          "Medical examination and treatment",
          "Evidence collection for legal cases",
          "Pregnancy and STI testing",
          "Mental health referrals"
        ],
        contactInfo: "Contact local hospital emergency department",
        availability: "24/7 at designated hospitals",
        cost: "Free in most states, covered by victim compensation",
        location: "Designated hospitals",
        accessibility: ["In-person", "Transportation assistance available"],
        languages: ["English", "Interpreter services available"],
        specializations: ["Sexual assault medical care", "Forensic evidence", "Trauma-informed care"]
      },
      {
        id: "medical2",
        name: "Trauma-Informed Healthcare Providers",
        type: 'medical',
        description: "Healthcare providers trained in trauma-informed care",
        services: [
          "Primary care with trauma awareness",
          "Mental health screening",
          "Referrals to specialists",
          "Ongoing health monitoring"
        ],
        contactInfo: "Ask your primary care provider or local health department",
        availability: "Regular business hours",
        cost: "Insurance accepted, sliding scale available",
        location: "Local healthcare providers",
        accessibility: ["In-person", "Telehealth", "Transportation assistance"],
        languages: ["English", "Local language support"],
        specializations: ["Trauma-informed care", "Primary care", "Mental health"]
      }
    ]
  },
  {
    id: 4,
    title: "Mental Health & Therapy",
    description: "Counseling and mental health support",
    icon: "🧠",
    priority: 'ongoing',
    resources: [
      {
        id: "therapy1",
        name: "Trauma-Specialized Therapists",
        type: 'therapy',
        description: "Therapists trained in trauma and sexual assault recovery",
        services: [
          "Individual trauma therapy",
          "EMDR and other evidence-based treatments",
          "PTSD and anxiety treatment",
          "Support for complex trauma"
        ],
        contactInfo: "Psychology Today therapist finder or local mental health agencies",
        availability: "Regular business hours, some evening appointments",
        cost: "Insurance accepted, sliding scale, some free services",
        location: "Local communities",
        accessibility: ["In-person", "Telehealth", "Some home visits"],
        languages: ["English", "Various languages available"],
        specializations: ["Trauma therapy", "Sexual assault recovery", "PTSD treatment"]
      },
      {
        id: "therapy2",
        name: "Support Groups",
        type: 'community',
        description: "Peer support and group therapy options",
        services: [
          "Peer support groups",
          "Group therapy sessions",
          "Educational workshops",
          "Social connection opportunities"
        ],
        contactInfo: "Local rape crisis centers, mental health agencies, or online directories",
        availability: "Various schedules, some 24/7 online groups",
        cost: "Most free or low-cost",
        location: "Local communities and online",
        accessibility: ["In-person", "Online", "Phone"],
        languages: ["English", "Various languages available"],
        specializations: ["Peer support", "Group therapy", "Community connection"]
      }
    ]
  },
  {
    id: 5,
    title: "Community & Advocacy Organizations",
    description: "Local and national advocacy groups",
    icon: "🤝",
    priority: 'ongoing',
    resources: [
      {
        id: "community1",
        name: "Local Rape Crisis Centers",
        type: 'advocacy',
        description: "Comprehensive local support and advocacy services",
        services: [
          "Crisis intervention and hotlines",
          "Accompaniment to medical and legal appointments",
          "Support groups and individual counseling",
          "Community education and prevention"
        ],
        contactInfo: "Find local center at rainn.org or search 'rape crisis center [your city]'",
        availability: "24/7 crisis services, regular business hours for other services",
        cost: "Most services free",
        location: "Local communities",
        accessibility: ["In-person", "Phone", "Online", "Mobile advocacy"],
        languages: ["English", "Local language support"],
        specializations: ["Comprehensive sexual assault services", "Local advocacy", "Community support"]
      },
      {
        id: "community2",
        name: "Survivor-Led Organizations",
        type: 'community',
        description: "Organizations run by and for survivors",
        services: [
          "Peer mentoring programs",
          "Survivor leadership development",
          "Community organizing and advocacy",
          "Creative healing programs"
        ],
        contactInfo: "Search online for 'survivor-led organizations' or ask local advocates",
        availability: "Varies by organization",
        cost: "Most free or low-cost",
        location: "Local and national",
        accessibility: ["In-person", "Online", "Phone"],
        languages: ["English", "Various languages available"],
        specializations: ["Peer support", "Survivor leadership", "Community organizing"]
      }
    ]
  }
];

export default function SupportResourceExplorer({ onComplete }: { onComplete?: () => void }) {
  const [currentCategory, setCurrentCategory] = useState(0);
  const [selectedResources, setSelectedResources] = useState<string[]>([]);
  const [showResourceDetails, setShowResourceDetails] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [userNeeds, setUserNeeds] = useState<string[]>([]);

  const category = resourceCategories[currentCategory];

  const handleResourceSelect = (resourceId: string) => {
    if (selectedResources.includes(resourceId)) {
      setSelectedResources(prev => prev.filter(id => id !== resourceId));
    } else {
      setSelectedResources(prev => [...prev, resourceId]);
    }
  };

  const showResource = (resourceId: string) => {
    setShowResourceDetails(resourceId);
  };

  const nextCategory = () => {
    if (currentCategory < resourceCategories.length - 1) {
      setCurrentCategory(prev => prev + 1);
      setSelectedResources([]);
      setShowResourceDetails(null);
    } else {
      setCompleted(true);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'immediate': return 'text-red-600 bg-red-100 border-red-300';
      case 'urgent': return 'text-orange-600 bg-orange-100 border-orange-300';
      case 'ongoing': return 'text-blue-600 bg-blue-100 border-blue-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'crisis': return '🚨';
      case 'legal': return '⚖️';
      case 'medical': return '🏥';
      case 'therapy': return '🧠';
      case 'advocacy': return '🤝';
      case 'community': return '👥';
      default: return '📋';
    }
  };

  if (completed) {
    const totalSelected = selectedResources.length;
    const categoriesExplored = resourceCategories.length;
    
    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Support Resource Discovery Complete!</h3>
        
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-[#8f81d6]">{totalSelected}</div>
              <div className="text-sm text-gray-600">Resources Selected</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{categoriesExplored}</div>
              <div className="text-sm text-gray-600">Categories Explored</div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Your Selected Resources:</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {selectedResources.map((resourceId) => {
              const resource = resourceCategories
                .flatMap(cat => cat.resources)
                .find(r => r.id === resourceId);
              if (!resource) return null;
              
              return (
                <div key={resourceId} className="bg-white rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center gap-2">
                    <span>{getTypeIcon(resource.type)}</span>
                    <span className="font-semibold">{resource.name}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded">{resource.type}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                  <p className="text-xs text-gray-500 mt-1">Contact: {resource.contactInfo}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Next Steps:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Contact the resources you selected to learn more</li>
            <li>Ask about availability, costs, and specific services</li>
            <li>Consider reaching out to multiple resources</li>
            <li>Don't hesitate to ask for help with transportation or accessibility</li>
            <li>Remember that you deserve support and help is available</li>
            <li>Keep this list handy for future reference</li>
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="font-bold mb-2">Important Reminders:</h4>
          <ul className="list-disc ml-6 space-y-1">
            <li>Most services are free or low-cost</li>
            <li>You can access services anonymously in many cases</li>
            <li>It's okay to try different resources until you find the right fit</li>
            <li>You don't have to navigate this alone</li>
            <li>Your healing journey is unique - take it at your own pace</li>
          </ul>
        </div>

        <div className="space-y-3">
          <button
            className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={onComplete}
          >
            Complete Activity
          </button>
          <button
            className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors block w-full"
            onClick={() => {
              setCurrentCategory(0);
              setSelectedResources([]);
              setShowResourceDetails(null);
              setCompleted(false);
              setUserNeeds([]);
            }}
          >
            Explore Again
          </button>
        </div>
      </div>
    );
  }

  if (showResourceDetails) {
    const resource = resourceCategories
      .flatMap(cat => cat.resources)
      .find(r => r.id === showResourceDetails);
    
    if (!resource) return null;

    return (
      <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Resource Details</h3>
        
        <div className="bg-white rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">{getTypeIcon(resource.type)}</span>
            <div>
              <h4 className="font-bold text-lg">{resource.name}</h4>
              <p className="text-gray-600">{resource.description}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <h5 className="font-semibold mb-2">Services Offered:</h5>
              <ul className="list-disc ml-4 space-y-1 text-sm">
                {resource.services.map((service, index) => (
                  <li key={index}>{service}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Contact Information:</h5>
              <p className="text-sm mb-2">{resource.contactInfo}</p>
              <p className="text-sm"><strong>Availability:</strong> {resource.availability}</p>
              <p className="text-sm"><strong>Cost:</strong> {resource.cost}</p>
              <p className="text-sm"><strong>Location:</strong> {resource.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h5 className="font-semibold mb-2">Accessibility:</h5>
              <ul className="list-disc ml-4 text-sm space-y-1">
                {resource.accessibility.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Languages:</h5>
              <ul className="list-disc ml-4 text-sm space-y-1">
                {resource.languages.map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-2">Specializations:</h5>
              <ul className="list-disc ml-4 text-sm space-y-1">
                {resource.specializations.map((spec, index) => (
                  <li key={index}>{spec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <button
            className="w-full bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
            onClick={() => setShowResourceDetails(null)}
          >
            Back to Resources
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7ff] rounded-lg shadow p-6">
      <h3 className="text-xl font-bold mb-4 text-[#8f81d6]">Support Resource Discovery</h3>
      
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-gray-600">Category {currentCategory + 1} of {resourceCategories.length}</span>
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-[#8f81d6] h-2 rounded-full" 
              style={{ width: `${((currentCategory + 1) / resourceCategories.length) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">{category.icon}</span>
            <div>
              <h4 className="text-lg font-bold">{category.title}</h4>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>
          
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(category.priority)}`}>
            {category.priority.toUpperCase()} PRIORITY
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h4 className="font-bold mb-3">Available Resources:</h4>
        <div className="space-y-3">
          {category.resources.map((resource) => (
            <div key={resource.id} className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getTypeIcon(resource.type)}</span>
                  <div>
                    <h5 className="font-semibold">{resource.name}</h5>
                    <p className="text-sm text-gray-600">{resource.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">{resource.type}</span>
                  <input
                    type="checkbox"
                    checked={selectedResources.includes(resource.id)}
                    onChange={() => handleResourceSelect(resource.id)}
                    className="w-4 h-4 text-[#8f81d6]"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div>
                  <span className="font-semibold">Contact:</span> {resource.contactInfo}
                </div>
                <div>
                  <span className="font-semibold">Availability:</span> {resource.availability}
                </div>
                <div>
                  <span className="font-semibold">Cost:</span> {resource.cost}
                </div>
              </div>
              
              <button
                className="mt-3 text-[#8f81d6] text-sm font-semibold hover:underline"
                onClick={() => showResource(resource.id)}
              >
                View Full Details →
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Resources Selected: {selectedResources.length}/{category.resources.length}
        </div>
        
        <button
          className="bg-[#b7a4f9] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#8f81d6] transition-colors"
          onClick={nextCategory}
        >
          {currentCategory < resourceCategories.length - 1 ? 'Next Category' : 'Complete Discovery'}
        </button>
      </div>
    </div>
  );
} 