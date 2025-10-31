'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FiMapPin, FiSearch, FiHeart, FiShield, FiUsers, FiEdit3, FiCheck, FiX, FiAlertTriangle, FiInfo } from 'react-icons/fi';
import UserProfileHeader from '../components/UserProfileHeader';




export default function ResourceMapPage() {
  const router = useRouter();
  const [userAddress, setUserAddress] = useState<string>('');
  const [isEditingAddress, setIsEditingAddress] = useState<boolean>(false);
  const [addressError, setAddressError] = useState<string>('');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [showLocationPermission, setShowLocationPermission] = useState<boolean>(false);

  const bgColor = '#ffffff';
  const pastelPurpleLight = '#c6b8ff';
  const headerBgColor = '#f9f7ff';

  const getCurrentLocation = () => {
    // Show permission dialog first
    setShowLocationPermission(true);
  };

  const confirmLocationPermission = () => {
    setShowLocationPermission(false);
    setIsLoadingLocation(true);
    setAddressError('');
    
    if (!navigator.geolocation) {
      // Fallback to IP-based geolocation
      getLocationByIP();
      return;
    }

    // Set a shorter timeout for location detection
    const timeoutId = setTimeout(() => {
      setIsLoadingLocation(false);
      // If GPS fails, try IP-based location
      getLocationByIP();
    }, 6000); // 6 second timeout

    // Try with high accuracy first, then fallback to low accuracy
    const tryGetLocation = (highAccuracy = false) => {
      const options = {
        enableHighAccuracy: highAccuracy,
        timeout: highAccuracy ? 2000 : 4000, // Even shorter timeouts
        maximumAge: 300000 // Use cached location if available (up to 5 minutes old)
      };

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          clearTimeout(timeoutId);
          
          try {
            // Use free reverse geocoding service
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${position.coords.latitude}&lon=${position.coords.longitude}&zoom=18&addressdetails=1`
            );
            
            if (!response.ok) {
              throw new Error('Failed to get address');
            }
            
            const data = await response.json();
            
            // Debug: log the data we're getting
            console.log('OpenStreetMap data:', data);
            
            if (data.display_name) {
              // Improved address parsing for better accuracy
              let formattedAddress = '';
              
              // Use structured address data for more precise results
              if (data.address) {
                const parts = [];
                
                // Add house number and road (most specific location)
                if (data.address.house_number && data.address.road) {
                  parts.push(`${data.address.house_number} ${data.address.road}`);
                } else if (data.address.road) {
                  parts.push(data.address.road);
                } else if (data.address.house_number) {
                  parts.push(data.address.house_number);
                } else if (data.address.street) {
                  parts.push(data.address.street);
                } else if (data.address.highway) {
                  parts.push(data.address.highway);
                }
                
                // Add city/town/village/suburb (local area)
                if (data.address.city) {
                  parts.push(data.address.city);
                } else if (data.address.town) {
                  parts.push(data.address.town);
                } else if (data.address.village) {
                  parts.push(data.address.village);
                } else if (data.address.suburb) {
                  parts.push(data.address.suburb);
                }
                
                // Add state/province (regional area)
                if (data.address.state) {
                  parts.push(data.address.state);
                }
                
                // Add country (national level)
                if (data.address.country) {
                  parts.push(data.address.country);
                }
                
                formattedAddress = parts.join(', ');
              }
              
              // If structured data didn't work well, try smart parsing of display_name
              if (!formattedAddress || formattedAddress.length < 10) {
                const addressParts = data.display_name.split(', ');
                
                // Filter out administrative areas and keep meaningful parts
                const meaningfulParts = [];
                let foundStreet = false;
                
                for (let i = 0; i < Math.min(5, addressParts.length); i++) {
                  const part = addressParts[i].trim();
                  
                  // Skip administrative areas, postcodes, and very short parts
                  if (part.length > 2 && 
                      !/^\d+$/.test(part) && 
                      !part.includes('County') && 
                      !part.includes('State') && 
                      !part.includes('Country') &&
                      !part.includes('Postcode') &&
                      !part.includes('Administrative') &&
                      !part.includes('District')) {
                    
                    // Prioritize street-like parts (contains numbers or street words)
                    if (!foundStreet && (/\d/.test(part) || 
                        part.includes('Street') || part.includes('Avenue') || 
                        part.includes('Road') || part.includes('Drive') || 
                        part.includes('Lane') || part.includes('Boulevard') || 
                        part.includes('Way') || part.includes('Court'))) {
                      meaningfulParts.unshift(part); // Put street first
                      foundStreet = true;
                    } else {
                      meaningfulParts.push(part);
                    }
                  }
                }
                
                // Take the most relevant parts (street + city + state)
                const relevantParts = meaningfulParts.slice(0, 3);
                formattedAddress = relevantParts.join(', ');
              }
              
              // Final fallback: use first two meaningful parts
              if (!formattedAddress || formattedAddress.length < 5) {
                const addressParts = data.display_name.split(', ');
                                 const cleanParts = addressParts.filter((part: string) => 
                   part.length > 2 && !/^\d+$/.test(part) && 
                   !part.includes('County') && !part.includes('State')
                 );
                formattedAddress = cleanParts.slice(0, 2).join(', ');
              }
              
              setUserAddress(formattedAddress);
            } else {
              // Fallback to coordinates if no address found
              const lat = position.coords.latitude.toFixed(6);
              const lng = position.coords.longitude.toFixed(6);
              setUserAddress(`${lat}, ${lng}`);
            }
          } catch (error) {
            // Fallback to coordinates if geocoding fails
            const lat = position.coords.latitude.toFixed(6);
            const lng = position.coords.longitude.toFixed(6);
            setUserAddress(`${lat}, ${lng}`);
          }
          
          setIsLoadingLocation(false);
        },
        (error) => {
          // If high accuracy failed, try low accuracy
          if (highAccuracy) {
            tryGetLocation(false);
            return;
          }
          
          clearTimeout(timeoutId);
          // If GPS completely fails, try IP-based location
          getLocationByIP();
        },
        options
      );
    };

    // Start with high accuracy, will fallback to low accuracy if needed
    tryGetLocation(true);
  };

  const getLocationByIP = async () => {
    try {
      // Use IP-based geolocation as fallback
      const response = await fetch('https://ipapi.co/json/');
      
      if (!response.ok) {
        throw new Error('IP geolocation failed');
      }
      
      const data = await response.json();
      
      if (data.city && data.region && data.country_name) {
        const address = `${data.city}, ${data.region}, ${data.country_name}`;
        setUserAddress(address);
      } else {
        throw new Error('Invalid location data');
      }
    } catch (error) {
      setAddressError('Unable to detect your location. Please enter your address manually.');
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleAddressSubmit = () => {
    if (!userAddress.trim()) {
      setAddressError('Please enter a valid address');
      return;
    }
    setIsEditingAddress(false);
    setAddressError('');
  };

  const searchNearbyServices = async (serviceType: string) => {
    console.log('Search clicked for service type:', serviceType);
    console.log('Current user address:', userAddress);
    
    if (!userAddress.trim()) {
      setAddressError('Please enter an address first');
      return;
    }
    
    const service = serviceTypes.find(s => s.id === serviceType);
    console.log('Found service:', service);
    if (!service) return;

    try {
      // Check if the address is coordinates (contains comma and numbers)
      const isCoordinates = /^-?\d+\.\d+,\s*-?\d+\.\d+$/.test(userAddress.trim());
      
      let searchLat, searchLng;
      
      if (isCoordinates) {
        // If it's coordinates, parse them
        const [lat, lng] = userAddress.split(',').map(coord => coord.trim());
        searchLat = parseFloat(lat);
        searchLng = parseFloat(lng);
      } else {
        // If it's an address, geocode it first
        const geocodeResponse = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(userAddress)}&limit=1`
        );
        
        if (!geocodeResponse.ok) {
          throw new Error('Failed to geocode address');
        }
        
        const geocodeData = await geocodeResponse.json();
        
        if (geocodeData.length === 0) {
          throw new Error('Address not found');
        }
        
        searchLat = parseFloat(geocodeData[0].lat);
        searchLng = parseFloat(geocodeData[0].lon);
      }

      // Open Google Maps with real search for actual services
      const googleMapsUrl = `https://www.google.com/maps/search/${service.searchTerm}/@${searchLat},${searchLng},10z`;
      window.location.href = googleMapsUrl;
      
    } catch (error) {
      console.error('Search error:', error);
      setAddressError('Failed to search for services. Please try again.');
    }
  };



  const serviceTypes = [
    {
      id: 'crisis-centers',
      name: 'Crisis Centers & Shelters',
      description: '24/7 emergency support, domestic violence shelters, and crisis intervention',
      icon: FiHeart,
      searchTerm: 'domestic+violence+shelter+crisis+center+sexual+assault+support',
      color: 'bg-red-500'
    },
    {
      id: 'mental-health',
      name: 'Mental Health Services',
      description: 'Counseling, therapy, and mental health support',
      icon: FiUsers,
      searchTerm: 'mental+health+counseling+therapy+psychologist+psychiatrist',
      color: 'bg-blue-500'
    },
    {
      id: 'legal-services',
      name: 'Legal Services',
      description: 'Legal aid, lawyers, and legal advocacy',
      icon: FiShield,
      searchTerm: 'legal+aid+lawyer+attorney+legal+services+pro+bono',
      color: 'bg-green-500'
    },
    {
      id: 'medical-services',
      name: 'Medical Services',
      description: 'Healthcare providers and medical care',
      icon: FiSearch,
      searchTerm: 'medical+clinic+healthcare+provider+doctor+urgent+care',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div
      className="min-h-screen relative font-serif text-[#3a3a3a] overflow-y-auto"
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
      <main className="px-6 py-20 max-w-[1600px] mx-auto space-y-16">
        <section className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#8f81d6] mb-6">
            Resource Map
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Find nearby support services, crisis centers, and healthcare providers in your area. 
            Get help when you need it most.
          </p>
        </section>

        {/* Address Section */}
        <section className="bg-white rounded-lg shadow-lg p-12">
          <div className="text-center mb-8">
            <FiMapPin className="w-16 h-16 text-[#8f81d6] mx-auto mb-4" />
            <h2 className="text-4xl font-bold text-[#3a3a3a] mb-4">
              Find Services Near You
            </h2>
            <p className="text-xl text-gray-700">
              Enter your address or use your current location to discover nearby support services
            </p>
          </div>

          {/* Address Input */}
          <div className="max-w-3xl mx-auto mb-8">
            {!isEditingAddress && userAddress ? (
              <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiMapPin className="w-5 h-5" />
                  <span className="font-semibold">{userAddress}</span>
                </div>
                <button
                  onClick={() => setIsEditingAddress(true)}
                  className="text-green-600 hover:text-green-800 transition"
                >
                  <FiEdit3 className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={userAddress}
                    onChange={(e) => setUserAddress(e.target.value)}
                    placeholder="Enter your address (e.g., 123 Main St, City, State)"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent placeholder-gray-600 placeholder-opacity-100 text-gray-900"
                    style={{ 
                      '--tw-placeholder-opacity': '1'
                    } as React.CSSProperties}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddressSubmit()}
                  />
                  <button
                    onClick={handleAddressSubmit}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2"
                  >
                    <FiCheck className="w-5 h-5" />
                    Set
                  </button>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={getCurrentLocation}
                    disabled={isLoadingLocation}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2"
                  >
                    {isLoadingLocation ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Detecting Location...</span>
                      </>
                    ) : (
                      <>
                        <FiMapPin className="w-5 h-5" />
                        Use My Location
                      </>
                    )}
                  </button>
                  {isEditingAddress && (
                    <button
                      onClick={() => {
                        setIsEditingAddress(false);
                        setUserAddress('');
                      }}
                      className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2"
                    >
                      <FiX className="w-5 h-5" />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {addressError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-xl text-center max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <FiAlertTriangle className="w-5 h-5" />
                <p className="font-semibold">Address Error</p>
              </div>
              <p>{addressError}</p>
            </div>
          )}

          {userAddress && !isEditingAddress && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-xl text-center max-w-2xl mx-auto">
              <div className="flex items-center justify-center gap-2 mb-2">
                <FiMapPin className="w-5 h-5" />
                <p className="font-semibold text-lg">Address Set!</p>
              </div>
              <p className="text-sm">Now you can search for nearby services below</p>
            </div>
          )}
        </section>

        {/* Service Types */}
        {userAddress && !isEditingAddress && (
          <section className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {serviceTypes.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition cursor-pointer border-2 border-transparent hover:border-[#8f81d6]"
                  onClick={() => searchNearbyServices(service.id)}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`${service.color} p-3 rounded-xl`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#3a3a3a]">
                      {service.name}
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-6 text-lg">
                    {service.description}
                  </p>
                  <button
                    className="w-full bg-[#8f81d6] hover:bg-[#7a6edc] text-white py-3 px-6 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    <FiSearch className="w-5 h-5" />
                    Search Nearby
                  </button>
                </div>
              );
            })}
          </section>
        )}



        {/* Instructions */}
        <div className="mt-16 bg-blue-50 rounded-2xl p-10">
          <h3 className="text-3xl font-bold text-blue-800 mb-8 text-center">
            How to Use the Resource Map
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-semibold text-blue-800 mb-2">Enter Your Address</h4>
              <p className="text-blue-700">
                Type in your address or click "Use My Location" to automatically detect your current location.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-semibold text-blue-800 mb-2">Choose a Service</h4>
              <p className="text-blue-700">
                Select the type of service you're looking for from the available options.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-semibold text-blue-800 mb-2">Find Resources</h4>
              <p className="text-blue-700">
                Google Maps will open showing nearby services with contact information and directions.
              </p>
            </div>
          </div>
        </div>

        {/* Safety Note */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-2xl p-8">
          <div className="flex items-start gap-3">
            <FiAlertTriangle className="w-6 h-6 text-yellow-800 mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-xl font-semibold text-yellow-800 mb-2">Important Safety Note</h4>
              <p className="text-yellow-700">
                If you are in immediate danger, please call emergency services (911) or a crisis hotline. 
                This resource map is designed to help you find ongoing support services, not for emergency situations.
              </p>
            </div>
          </div>
        </div>

        {/* Location Permission Dialog */}
        {showLocationPermission && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl">
              <div className="text-center">
                <FiMapPin className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Location Permission
                </h3>
                <p className="text-gray-600 mb-6">
                  We'd like to access your location to help you find nearby support services. 
                  This will help us show you the most relevant resources in your area.
                </p>
                <div className="space-y-3">
                  <button
                    onClick={confirmLocationPermission}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 px-6 rounded-xl font-semibold transition"
                  >
                    Allow Location Access
                  </button>
                  <button
                    onClick={() => setShowLocationPermission(false)}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-6 rounded-xl font-semibold transition"
                  >
                    Cancel
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  You can always enter your address manually instead.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Location Help */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-8">
          <div className="flex items-start gap-3">
            <FiInfo className="w-6 h-6 text-blue-800 mt-1 flex-shrink-0" />
            <div>
              <h4 className="text-xl font-semibold text-blue-800 mb-2">Location Access Help</h4>
              <div className="text-blue-700 space-y-2">
                <p><strong>If "Use My Location" isn't working:</strong></p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Check that your browser allows location access</li>
                  <li>Try refreshing the page and allowing location when prompted</li>
                  <li>Make sure you're not in a private/incognito browsing mode</li>
                  <li><strong>Enter your address manually - it works just as well!</strong></li>
                </ul>
                <p className="mt-3 text-sm">
                  <strong>Quick Tip:</strong> You can type your city and state (e.g., "New York, NY") or just your zip code for the same results!
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}