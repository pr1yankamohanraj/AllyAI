'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import UserProfileHeader from '../components/UserProfileHeader';

export default function FindSupportServicesPage() {
  const router = useRouter();
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [userAddress, setUserAddress] = useState<string>('');
  const [locationError, setLocationError] = useState<string>('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const getCurrentLocation = () => {
    setIsLoadingLocation(true);
    setLocationError('');
    setUserAddress('');
    
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setIsLoadingLocation(false);
      return;
    }

    console.log('Starting geolocation request...');

    // Add timeout for geolocation
    const geolocationTimeout = setTimeout(() => {
      console.log('Geolocation timeout reached');
      setLocationError('Location request timed out. Please use the manual input above instead.');
      setIsLoadingLocation(false);
    }, 5000); // 5 second timeout

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        clearTimeout(geolocationTimeout);
        console.log('Geolocation successful:', position.coords);
        
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(location);
        setIsLoadingLocation(false);
        setIsLoadingAddress(true);
        
        // Get address from coordinates with timeout
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 second timeout
          
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}&zoom=18&addressdetails=1&extratags=1`,
            { signal: controller.signal }
          );
          clearTimeout(timeoutId);
          
          const data = await response.json();
          console.log('Address API response:', data);
          
          if (data.address) {
            // Build a more detailed address
            const address = data.address;
            console.log('Address components:', address);
            let formattedAddress = '';
            
            // Try to get house number from different possible fields
            const houseNumber = address.house_number || address.housenumber || address.number;
            if (houseNumber) {
              formattedAddress += houseNumber + ' ';
            }
            
            // Try to get street name from different possible fields
            const streetName = address.road || address.street || address.street_name;
            if (streetName) {
              formattedAddress += streetName;
            }
            
            // Add city/town/village
            const city = address.city || address.town || address.village || address.suburb;
            if (city) {
              formattedAddress += ', ' + city;
            }
            
            // Add state
            if (address.state) {
              formattedAddress += ', ' + address.state;
            }
            
            // Add postcode
            if (address.postcode) {
              formattedAddress += ' ' + address.postcode;
            }
            
            // If we have a good formatted address, use it
            if (formattedAddress.trim()) {
              console.log('Formatted address:', formattedAddress.trim());
              setUserAddress(formattedAddress.trim());
            } else if (data.display_name) {
              // Fallback to display_name if our formatting is empty
              console.log('Using display_name:', data.display_name);
              setUserAddress(data.display_name);
            } else {
              setUserAddress('Address not available');
            }
          } else if (data.display_name) {
            console.log('Using display_name (no address object):', data.display_name);
            setUserAddress(data.display_name);
          } else {
            setUserAddress('Address not available');
          }
        } catch (error) {
          console.log('Address lookup error:', error);
          setUserAddress('Address not available');
        }
        
        setIsLoadingAddress(false);
      },
      (error) => {
        clearTimeout(geolocationTimeout);
        console.log('Geolocation error:', error);
        
        let errorMessage = 'Unable to get your location. Please check your browser permissions.';
        
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please allow location access in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable. Please try again.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timed out. Please try again.';
            break;
        }
        
        setLocationError(errorMessage);
        setIsLoadingLocation(false);
      },
      {
        enableHighAccuracy: false, // Faster, less accurate
        timeout: 4000, // 4 second timeout
        maximumAge: 300000 // Use cached location if available (5 minutes)
      }
    );
  };

  const services = [
    {
      title: 'Emotional and Mental Health Support',
      overview:
        'Access counseling, therapy, crisis hotlines, and peer support to navigate emotional challenges and trauma.',
      details: [
        '24/7 crisis hotlines for immediate help.',
        'Individual, group, and family therapy with licensed professionals.',
        'Psychiatric evaluations and medication management.',
        'Peer support groups for shared understanding and healing.',
        'Telehealth counseling and mental health apps for accessibility.',
      ],
      link: 'https://mhanational.org/resources/sexual-assault-and-mental-health/',
      buttonLabel: 'Find Mental Health Support',
    },
    {
      title: 'Medical and Health Services',
      overview:
        'Comprehensive care from emergency treatment to routine checkups, ensuring your physical health and wellness.',
      details: [
        'Emergency Medical Services (EMS) for urgent situations.',
        'Primary care providers for ongoing medical needs.',
        'Specialists offering targeted expertise and treatments.',
        'Mobile clinics and telemedicine for remote or underserved areas.',
        'Pharmacies providing medications, vaccines, and advice.',
      ],
      link: 'https://www.uclahealth.org/medical-services/rtc',
      buttonLabel: 'Explore Medical Services',
    },
    {
      title: 'Financial and Legal Assistance',
      overview:
        'Guidance and support to address financial hardships, legal challenges, and insurance issues during or after crises.',
      details: [
        'Emergency grants and loans to meet essential expenses.',
        'Legal aid covering housing, employment, immigration, and family law.',
        'Help with navigating insurance claims and disputes.',
        'Assistance accessing government benefits like SNAP or unemployment.',
        'Debt management resources and financial counseling.',
      ],
      link: 'https://nnedv.org/content/economic-justice/',
      buttonLabel: 'Get Financial & Legal Help',
    },
    {
      title: 'Housing and Shelter Services',
      overview:
        'Safe, stable shelter options and housing support for individuals and families affected by emergencies or instability.',
      details: [
        'Emergency shelters providing immediate refuge and safety.',
        'Transitional housing programs to bridge the gap to permanent homes.',
        'Rental assistance programs to help prevent homelessness.',
        'Supportive housing combining accommodation with social services.',
        'Permanent affordable housing resources and referrals.',
      ],
      link: 'https://www.womenslaw.org/laws/federal/vawa-housing-protections',
      buttonLabel: 'Find Housing Resources',
    },
    {
      title: 'Educational and Community Resources',
      overview:
        'Programs to build skills, knowledge, and community connections, empowering individuals for long-term recovery and growth.',
      details: [
        'Workshops on disaster preparedness, mental health first aid, and financial literacy.',
        'Resource navigation assistance for applying to services and benefits.',
        'Peer support groups to foster resilience and reduce isolation.',
        'Community centers and libraries offering internet access, classes, and events.',
        'Opportunities for volunteering and community engagement.',
      ],
      link: 'https://rainn.org/consulting-services/education-and-training',
      buttonLabel: 'Explore Community Resources',
    },
  ];

  return (
    <div
      className="min-h-screen relative font-serif overflow-y-auto"
      style={{ backgroundColor: headerBgColor }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background: `radial-gradient(circle at top left, ${bgColor} 15%, transparent 40%), radial-gradient(circle at bottom right, ${pastelPurpleLight} 15%, transparent 40%)`,
          mixBlendMode: 'soft-light',
          opacity: 0.35,
        }}
      />

      <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-[#ffffff]/90 shadow-sm">
        <nav className="w-full max-w-[1600px] mx-auto flex items-center justify-between px-24 py-6">
          <div className="flex items-center space-x-8">
            {[
              { label: 'Home', route: '/' },
              { label: 'Knowledge Hub', route: '/knowledge-hub' },
              { label: 'Support Hub', route: '/support-hub' },
              { label: 'Contact', route: '/contact' },
            ].map(({ label, route }) => (
              <button
                key={label}
                onClick={() => router.push(route)}
                className="transition duration-300 font-semibold hover:underline px-4 py-2"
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

      <main className="flex flex-col items-center justify-center px-12 py-28 max-w-[1600px] mx-auto text-center space-y-7">
        <h1
          className="text-7xl font-bold leading-tight max-w-5xl"
          style={{ color: '#8f81d6' }}
        >
          Find Support Services
        </h1>

        <p className="text-3xl text-gray-700 max-w-4xl leading-relaxed">
          Explore essential services designed to support you in times of need. Learn what each service offers and how it can help you or your loved ones.
        </p>

        {/* Map Locator Section */}
        <section className="w-full max-w-[1400px] bg-white rounded-xl shadow-lg p-12 text-left space-y-6">
          <h2 className="text-5xl font-bold" style={{ color: '#7a6edc' }}>
            Find Services Near You
          </h2>
          <p className="text-2xl text-gray-700">
            Use your location to find nearby support services, crisis centers, and healthcare providers.
          </p>
          
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-gray-600 mb-4 text-lg">Enter your location to find nearby services:</p>
              <div className="flex gap-3 justify-center items-center max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="e.g., Los Angeles, CA or 90210"
                  className="flex-1 px-6 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8f81d6] text-xl"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      const input = e.target as HTMLInputElement;
                      if (input.value.trim()) {
                        setUserAddress(input.value.trim());
                        setUserLocation({ lat: 0, lng: 0 }); // Placeholder coordinates
                        setLocationError('');
                      }
                    }
                  }}
                />
                <button
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    if (input && input.value.trim()) {
                      setUserAddress(input.value.trim());
                      setUserLocation({ lat: 0, lng: 0 }); // Placeholder coordinates
                      setLocationError('');
                    }
                  }}
                  className="bg-[#8f81d6] text-white hover:bg-[#6f61c0] transition px-8 py-4 rounded-xl text-xl font-bold shadow-md"
                >
                  Find Services
                </button>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-gray-500 mb-2">Or use your current location:</p>
              <button
                onClick={getCurrentLocation}
                disabled={isLoadingLocation}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:bg-gray-100 transition px-6 py-3 rounded-lg text-lg flex items-center justify-center gap-2 mx-auto"
              >
                {isLoadingLocation ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Getting Location...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Use My Location
                  </>
                )}
              </button>
            </div>
            
            {locationError && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {locationError}
              </div>
            )}
            
            {userLocation && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                <p className="font-semibold">Location Found!</p>
                <p className="text-lg">
                  {isLoadingAddress ? (
                    'Getting address...'
                  ) : (
                    userAddress || `Latitude: ${userLocation.lat.toFixed(6)}, Longitude: ${userLocation.lng.toFixed(6)}`
                  )}
                </p>
                {userAddress && !isLoadingAddress && (
                  <div className="mt-3">
                    <p className="text-sm text-gray-600 mb-2">Address not quite right? You can edit it:</p>
                    <input
                      type="text"
                      value={userAddress}
                      onChange={(e) => setUserAddress(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded text-black"
                    />
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-4">
                  <a
                    href={`https://www.google.com/maps/search/crisis+center+sexual+assault+support/@${userLocation.lat},${userLocation.lng},10z`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8f81d6] text-white hover:bg-[#6f61c0] transition px-8 py-4 rounded-lg text-lg font-semibold shadow-md flex items-center gap-3 min-w-[280px] justify-center"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search Crisis Centers
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/mental+health+counseling+therapy/@${userLocation.lat},${userLocation.lng},10z`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8f81d6] text-white hover:bg-[#6f61c0] transition px-8 py-4 rounded-lg text-lg font-semibold shadow-md flex items-center gap-3 min-w-[280px] justify-center"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Find Mental Health Services
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/legal+aid+lawyer/@${userLocation.lat},${userLocation.lng},10z`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#8f81d6] text-white hover:bg-[#6f61c0] transition px-8 py-4 rounded-lg text-lg font-semibold shadow-md flex items-center gap-3 min-w-[280px] justify-center"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                    </svg>
                    Find Legal Services
                  </a>
                </div>
              </div>
            )}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How to Use:
            </h3>
            <ul className="text-blue-700 space-y-1">
              <li>• Click "Find Services Near Me" to use your current location</li>
              <li>• Allow location access when prompted by your browser</li>
              <li>• Click any of the search buttons to find specific services</li>
              <li>• Results will open in Google Maps with nearby options</li>
            </ul>
          </div>
        </section>

        <div className="w-full max-w-[1400px] flex flex-col gap-14">
          {services.map(({ title, overview, details, link, buttonLabel }, i) => (
            <section
              key={i}
              className="bg-white rounded-xl shadow-lg p-12 text-left space-y-6"
              style={{ color: '#3a3a3a' }}
            >
              <h2
                className="text-5xl font-bold"
                style={{ color: '#7a6edc' }}
              >
                {title}
              </h2>
              <p className="text-2xl text-gray-700">{overview}</p>
              <ul className="list-disc list-inside text-xl text-gray-700 space-y-3">
                {details.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
              <div className="pt-4">
              <button
                  onClick={() => link.startsWith('http') ? window.open(link, '_blank') : router.push(link)}
                  className="bg-[#8f81d6] text-white hover:bg-[#6f61c0] transition px-8 py-4 rounded-xl text-2xl font-bold shadow-md"
                >
                  {buttonLabel}
                </button>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
