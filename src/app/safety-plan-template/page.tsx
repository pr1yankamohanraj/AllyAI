'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';


interface FormData {
  name: string;
  date: string;
  trustedPerson1: { name: string; phone: string; relationship: string };
  trustedPerson2: { name: string; phone: string; relationship: string };
  safePlaces: string[];
  essentialItems: {
    id: boolean;
    money: boolean;
    phone: boolean;
    medications: boolean;
    keys: boolean;
    clothes: boolean;
    hygiene: boolean;
    numbers: boolean;
  };
  safetyStrategies: {
    phoneCharged: boolean;
    safeRoutes: boolean;
    codeWord: boolean;
    documents: boolean;
    shelters: boolean;
    transportation: boolean;
  };
  technologySafety: {
    passwords: boolean;
    browserHistory: boolean;
    locationSharing: boolean;
    secureMessaging: boolean;
    spywareCheck: boolean;
  };
  legalResources: {
    police: string;
    legalAid: string;
    advocate: string;
  };
  notes: string;
}

export default function SafetyPlanTemplatePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    date: new Date().toISOString().split('T')[0],
    trustedPerson1: { name: '', phone: '', relationship: '' },
    trustedPerson2: { name: '', phone: '', relationship: '' },
    safePlaces: ['', '', ''],
    essentialItems: {
      id: false,
      money: false,
      phone: false,
      medications: false,
      keys: false,
      clothes: false,
      hygiene: false,
      numbers: false
    },
    safetyStrategies: {
      phoneCharged: false,
      safeRoutes: false,
      codeWord: false,
      documents: false,
      shelters: false,
      transportation: false
    },
    technologySafety: {
      passwords: false,
      browserHistory: false,
      locationSharing: false,
      secureMessaging: false,
      spywareCheck: false
    },
    legalResources: {
      police: '',
      legalAid: '',
      advocate: ''
    },
    notes: ''
  });

  const handleInputChange = (section: keyof FormData, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: typeof prev[section] === 'object' && prev[section] !== null
        ? { ...prev[section] as any, [field]: value }
        : value
    }));
  };

  const handleArrayChange = (section: keyof FormData, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: (prev[section] as string[]).map((item, i) => 
        i === index ? value : item
      )
    }));
  };

  const handleCheckboxChange = (section: keyof FormData, field: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section] as any,
        [field]: !(prev[section] as any)[field]
      }
    }));
  };

  const handleSelectAll = (section: keyof FormData, selectAll: boolean) => {
    setFormData(prev => {
      const sectionData = prev[section] as any;
      const updatedSection: any = {};
      Object.keys(sectionData).forEach(key => {
        updatedSection[key] = selectAll;
      });
      return {
        ...prev,
        [section]: updatedSection
      };
    });
  };

  const isAllSelected = (section: keyof FormData) => {
    const sectionData = formData[section] as any;
    return Object.values(sectionData).every(value => value === true);
  };

  const downloadAsPDF = () => {
    const content = generatePDFContent();
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow popups to download the PDF');
      return;
    }
    
    // Write the content to the new window
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Safety Plan - ${formData.name || 'Template'}</title>
          <style>
            @media print {
              body { margin: 0; }
              .no-print { display: none; }
            }
            @media screen {
              body { margin: 20px; }
            }
          </style>
        </head>
        <body>
          ${content}
          <div class="no-print" style="text-align: center; margin-top: 20px;">
            <button onclick="window.print()" style="padding: 10px 20px; background: #8f81d6; color: white; border: none; border-radius: 5px; cursor: pointer;">
              Print/Save as PDF
            </button>
          </div>
        </body>
      </html>
    `);
    
    printWindow.document.close();
  };

  const generatePDFContent = () => {
    return `
      <div style="font-family: Arial, sans-serif; width: 100%; margin: 0; padding: 10px; background: white;">
        <div style="text-align: center; margin-bottom: 30px; padding: 20px; background: #8f81d6; color: white; border-radius: 10px;">
          <h1 style="font-size: 2em; margin: 0 0 10px 0;">Safety Plan</h1>
          <p style="font-size: 1.1em; margin: 0;">Personal Safety Planning Template</p>
        </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Personal Information</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px;">
              <div><strong>Name:</strong> ${formData.name || 'Not specified'}</div>
              <div><strong>Date:</strong> ${formData.date}</div>
              <div><strong>Plan Type:</strong> Personal Safety Plan</div>
            </div>
          </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Emergency Contacts</h2>
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px;">
              <div style="background: white; padding: 15px; border-radius: 6px;">
                <h3 style="color: #6f61c0; margin: 0 0 10px 0;">Trusted Person 1</h3>
                <div><strong>Name:</strong> ${formData.trustedPerson1.name || 'Not specified'}</div>
                <div><strong>Phone:</strong> ${formData.trustedPerson1.phone || 'Not specified'}</div>
                <div><strong>Relationship:</strong> ${formData.trustedPerson1.relationship || 'Not specified'}</div>
              </div>
              <div style="background: white; padding: 15px; border-radius: 6px;">
                <h3 style="color: #6f61c0; margin: 0 0 10px 0;">Trusted Person 2</h3>
                <div><strong>Name:</strong> ${formData.trustedPerson2.name || 'Not specified'}</div>
                <div><strong>Phone:</strong> ${formData.trustedPerson2.phone || 'Not specified'}</div>
                <div><strong>Relationship:</strong> ${formData.trustedPerson2.relationship || 'Not specified'}</div>
              </div>
              <div style="background: white; padding: 15px; border-radius: 6px;">
                <h3 style="color: #6f61c0; margin: 0 0 10px 0;">Emergency Services</h3>
                <div><strong>Police:</strong> 911</div>
                <div><strong>Sexual Assault:</strong> 1-800-656-4673</div>
                <div><strong>Domestic Violence:</strong> 1-800-799-7233</div>
              </div>
            </div>
        </div>

        

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Safe Places to Go</h2>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
              <div style="background: white; padding: 15px; border-radius: 6px; text-align: center;">${formData.safePlaces[0] || 'Not specified'}</div>
              <div style="background: white; padding: 15px; border-radius: 6px; text-align: center;">${formData.safePlaces[1] || 'Not specified'}</div>
              <div style="background: white; padding: 15px; border-radius: 6px; text-align: center;">${formData.safePlaces[2] || 'Not specified'}</div>
              <div style="background: white; padding: 15px; border-radius: 6px; text-align: center;">Backup Location</div>
            </div>
          </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Essential Items Checklist</h2>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
            ${Object.entries(formData.essentialItems).map(([key, checked]) => `
              <div style="display: flex; align-items: center; padding: 8px; background: white; border-radius: 4px;">
                <span style="margin-right: 10px; font-weight: bold; color: #8f81d6;">${checked ? '✓' : '□'}</span>
                <span>${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</span>
              </div>
            `).join('')}
          </div>
        </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Safety Strategies</h2>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
            ${Object.entries(formData.safetyStrategies).map(([key, checked]) => `
              <div style="display: flex; align-items: center; padding: 8px; background: white; border-radius: 4px;">
                <span style="margin-right: 10px; font-weight: bold; color: #8f81d6;">${checked ? '✓' : '□'}</span>
                <span>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
              </div>
            `).join('')}
          </div>
        </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Technology Safety</h2>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
            ${Object.entries(formData.technologySafety).map(([key, checked]) => `
              <div style="display: flex; align-items: center; padding: 8px; background: white; border-radius: 4px;">
                <span style="margin-right: 10px; font-weight: bold; color: #8f81d6;">${checked ? '✓' : '□'}</span>
                <span>${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
              </div>
            `).join('')}
          </div>
        </div>

                  <div style="background: #f8f9ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #8f81d6;">
            <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Legal Resources</h2>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
            <div style="background: white; padding: 15px; border-radius: 6px;">
              <strong>Local Police Department:</strong><br>
              ${formData.legalResources.police || 'Not specified'}
            </div>
            <div style="background: white; padding: 15px; border-radius: 6px;">
              <strong>Legal Aid Organization:</strong><br>
              ${formData.legalResources.legalAid || 'Not specified'}
            </div>
            <div style="background: white; padding: 15px; border-radius: 6px;">
              <strong>Victim Advocate:</strong><br>
              ${formData.legalResources.advocate || 'Not specified'}
            </div>
          </div>
        </div>

        ${formData.notes ? `
        <div style="background: #fff8f0; margin: 20px 0; padding: 20px; border-radius: 8px; border: 2px solid #ffd700;">
          <h2 style="color: #8f81d6; margin: 0 0 15px 0; font-size: 1.3em;">Additional Notes</h2>
          <div>${formData.notes.replace(/\n/g, '<br>')}</div>
        </div>
        ` : ''}

        <div style="background: #f0f8ff; margin: 20px 0; padding: 20px; border-radius: 8px; border-left: 4px solid #4a90e2;">
          <h2 style="color: #4a90e2; margin: 0 0 15px 0; font-size: 1.3em;">Important Reminders</h2>
          <ul style="margin: 0; padding-left: 20px;">
            <li>Keep this plan in a safe, accessible location</li>
            <li>Share only with trusted individuals</li>
            <li>Update regularly as circumstances change</li>
            <li>Practice your safety strategies when possible</li>
            <li>Emergency: Call 911 for immediate danger</li>
          </ul>
        </div>
      </div>
    `;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 font-serif flex flex-col">
      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-white/90 shadow-sm">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-6">
          <div className="flex items-center space-x-8">
            {[
              { label: 'Home', route: '/' },
              { label: 'Safety Planning', route: '/safety-planning' },
              { label: 'Resources', route: '/resources' },
              { label: 'Contact', route: '/contact' },
            ].map(({ label, route }) => (
              <button
                key={label}
                onClick={() => router.push(route)}
                className="transition duration-300 font-semibold hover:underline px-4 py-2 text-gray-700"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <UserProfileHeader />
            <button
              onClick={() => router.push('/provider-login')}
              className="bg-[#b7a4f9] text-white hover:bg-[#f0ebff] px-6 py-3 rounded-md shadow-md font-semibold transition"
            >
              Aid Provider Login
            </button>
          </div>
        </nav>
      </div>

      <main className="max-w-6xl mx-auto px-8 py-12 flex-1">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-[#8f81d6] mb-4">
            Safety Plan Template
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Create your personalized safety plan. Fill out the sections below and download your completed plan.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 flex-1">
                      <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', '', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-black text-black"
                style={{ color: 'black' }}
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-lg font-semibold text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', '', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-black text-black"
                style={{ color: 'black' }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Emergency Contacts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2].map((num) => (
                <div key={num} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-4">Trusted Person {num}</h3>
                  <div className="space-y-4">
                                         <input
                       type="text"
                       value={num === 1 ? formData.trustedPerson1.name : formData.trustedPerson2.name}
                       onChange={(e) => handleInputChange(num === 1 ? 'trustedPerson1' : 'trustedPerson2', 'name', e.target.value)}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                       style={{ color: 'black' }}
                       placeholder="Name"
                     />
                     <input
                       type="tel"
                       value={num === 1 ? formData.trustedPerson1.phone : formData.trustedPerson2.phone}
                       onChange={(e) => handleInputChange(num === 1 ? 'trustedPerson1' : 'trustedPerson2', 'phone', e.target.value)}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                       style={{ color: 'black' }}
                       placeholder="Phone number"
                     />
                     <input
                       type="text"
                       value={num === 1 ? formData.trustedPerson1.relationship : formData.trustedPerson2.relationship}
                       onChange={(e) => handleInputChange(num === 1 ? 'trustedPerson1' : 'trustedPerson2', 'relationship', e.target.value)}
                       className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                       style={{ color: 'black' }}
                       placeholder="Relationship"
                     />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Safe Places to Go</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {formData.safePlaces.map((place, index) => (
                <input
                  key={index}
                  type="text"
                  value={place}
                  onChange={(e) => handleArrayChange('safePlaces', index, e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                  style={{ color: 'black' }}
                  placeholder={`Safe place ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Essential Items Checklist</h2>
            <div className="mb-4">
              <label className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 cursor-pointer border-2 border-purple-200">
                <input
                  type="checkbox"
                  checked={isAllSelected('essentialItems')}
                  onChange={(e) => handleSelectAll('essentialItems', e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="text-purple-800 font-semibold">Select All Essential Items</span>
              </label>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(formData.essentialItems).map(([key, checked]) => (
                <label key={key} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCheckboxChange('essentialItems', key)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Safety Strategies</h2>
            <div className="mb-4">
              <label className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 cursor-pointer border-2 border-purple-200">
                <input
                  type="checkbox"
                  checked={isAllSelected('safetyStrategies')}
                  onChange={(e) => handleSelectAll('safetyStrategies', e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="text-purple-800 font-semibold">Select All Safety Strategies</span>
              </label>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(formData.safetyStrategies).map(([key, checked]) => (
                <label key={key} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCheckboxChange('safetyStrategies', key)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-700">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Technology Safety</h2>
            <div className="mb-4">
              <label className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 cursor-pointer border-2 border-purple-200">
                <input
                  type="checkbox"
                  checked={isAllSelected('technologySafety')}
                  onChange={(e) => handleSelectAll('technologySafety', e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="text-purple-800 font-semibold">Select All Technology Safety</span>
              </label>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(formData.technologySafety).map(([key, checked]) => (
                <label key={key} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCheckboxChange('technologySafety', key)}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                  />
                  <span className="text-gray-700">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Legal Resources</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                value={formData.legalResources.police}
                onChange={(e) => handleInputChange('legalResources', 'police', e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                style={{ color: 'black' }}
                placeholder="Local police department"
              />
              <input
                type="text"
                value={formData.legalResources.legalAid}
                onChange={(e) => handleInputChange('legalResources', 'legalAid', e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                style={{ color: 'black' }}
                placeholder="Legal aid organization"
              />
              <input
                type="text"
                value={formData.legalResources.advocate}
                onChange={(e) => handleInputChange('legalResources', 'advocate', e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 placeholder-black text-black"
                style={{ color: 'black' }}
                placeholder="Victim advocate"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#8f81d6] mb-6">Additional Notes</h2>
            <textarea
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', '', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 h-32 resize-none placeholder-black text-black"
              style={{ color: 'black' }}
              placeholder="Add any additional notes, reminders, or personal information..."
            />
          </div>

          <div className="text-center">
            <button
              onClick={downloadAsPDF}
              className="bg-[#8f81d6] hover:bg-[#6f61c0] text-white font-bold rounded-lg px-8 py-4 shadow-md text-xl transition transform hover:scale-105"
            >
              Download Safety Plan as PDF
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Important Reminders</h3>
          <ul className="text-blue-700 space-y-1">
            <li>• Keep this plan in a safe, accessible location</li>
            <li>• Share only with trusted individuals</li>
            <li>• Update regularly as circumstances change</li>
            <li>• Practice your safety strategies when possible</li>
            <li>• Emergency: Call 911 for immediate danger</li>
          </ul>
        </div>
      </main>
    </div>
  );
} 