import React, { useState } from 'react';
import { Search, MapPin, Star, Calendar, Navigation, Loader2, User, Info, CheckCircle2, Clock } from 'lucide-react';

const doctors = [
  // Hyderabad - KPHB
  {
    id: 1,
    name: "Dr. Ananya Sharma",
    specialty: "Dermatologist",
    rating: 4.9,
    reviews: 245,
    location: "KPHB Phase 3, Hyderabad",
    experience: "12+ Years",
    education: "MD - Dermatology, MBBS",
    image: "https://picsum.photos/seed/doc1/200/200"
  },
  // Hyderabad - Kukatpally
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    specialty: "Cosmetic Dermatologist",
    rating: 4.8,
    reviews: 189,
    location: "Kukatpally Housing Board, Hyderabad",
    experience: "15+ Years",
    education: "Diploma in Medical Cosmetology, MBBS",
    image: "https://picsum.photos/seed/doc2/200/200"
  },
  // Hyderabad - Miyapur
  {
    id: 3,
    name: "Dr. Priya Lakshmi",
    specialty: "Pediatric Dermatologist",
    rating: 5.0,
    reviews: 312,
    location: "Miyapur Main Road, Hyderabad",
    experience: "8+ Years",
    education: "MD - Pediatrics, Fellowship in Pediatric Dermatology",
    image: "https://picsum.photos/seed/doc3/200/200"
  },
  // Hyderabad - Nizampet
  {
    id: 4,
    name: "Dr. Vikram Singh",
    specialty: "Skin Cancer Specialist",
    rating: 4.7,
    reviews: 156,
    location: "Nizampet Village, Hyderabad",
    experience: "20+ Years",
    education: "MCh - Surgical Oncology, MD",
    image: "https://picsum.photos/seed/doc4/200/200"
  },
  // Mumbai
  {
    id: 5,
    name: "Dr. Kavita Reddy",
    specialty: "Dermatologist",
    rating: 4.9,
    reviews: 203,
    location: "Andheri West, Mumbai",
    experience: "10+ Years",
    education: "MD - Dermatology",
    image: "https://picsum.photos/seed/doc5/200/200"
  },
  // Delhi
  {
    id: 6,
    name: "Dr. Amit Verma",
    specialty: "Dermatologist",
    rating: 4.8,
    reviews: 142,
    location: "Saket, New Delhi",
    experience: "14+ Years",
    education: "MD - Skin & VD",
    image: "https://picsum.photos/seed/doc6/200/200"
  }
];

export default function FindDoctor() {
  const [searchTerm, setSearchTerm] = useState('');
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [bookingId, setBookingId] = useState<number | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<Record<number, { date: string; time: string }>>({});

  const detectLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            
            const neighborhood = data.address.suburb || data.address.neighbourhood || data.address.residential;
            const city = data.address.city || data.address.town || data.address.village || data.address.state;
            
            const locationString = neighborhood ? `${neighborhood}, ${city}` : city;
            setUserLocation(locationString);
            setSearchTerm(neighborhood || city); 
          } catch (error) {
            console.error("Error fetching location details:", error);
            setUserLocation("Location detected");
          } finally {
            setIsLocating(false);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setIsLocating(false);
          alert("Unable to retrieve your location. Please check your browser permissions.");
        }
      );
    } else {
      setIsLocating(false);
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleSlotChange = (id: number, field: 'date' | 'time', value: string) => {
    setSelectedSlots(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const handleBook = (id: number) => {
    const slot = selectedSlots[id];
    if (!slot?.date || !slot?.time) {
      alert("Please select both date and time for your appointment.");
      return;
    }
    setBookingId(id);
    setTimeout(() => setBookingId(null), 5000);
  };

  const filteredDoctors = doctors.filter(doc => 
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="find-doctor" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Find a Specialist in India</h2>
          <p className="mt-4 text-lg text-slate-600">Connect with certified dermatologists across India for professional consultation</p>
          
          <div className="mt-8 mx-auto max-w-2xl">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Search by city (e.g. Mumbai, Delhi)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 outline-none transition-all focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
                />
              </div>
              <button
                onClick={detectLocation}
                disabled={isLocating}
                className="flex items-center justify-center gap-2 rounded-2xl bg-teal-50 px-6 py-4 font-bold text-teal-700 transition-all hover:bg-teal-100 active:scale-95 disabled:opacity-70"
              >
                {isLocating ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  <Navigation size={20} />
                )}
                {userLocation ? "Location Updated" : "Detect My Location"}
              </button>
            </div>
            {userLocation && (
              <p className="mt-3 text-sm font-medium text-teal-600 flex items-center justify-center gap-1">
                <MapPin size={14} />
                Current Location: {userLocation}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="group relative overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-2xl hover:-translate-y-2">
                <div className="flex items-center gap-5 mb-8">
                  <div className="relative">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      referrerPolicy="no-referrer"
                      className="h-20 w-20 rounded-2xl object-cover ring-4 ring-teal-50"
                    />
                    <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-white shadow-lg">
                      <Star size={14} className="fill-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{doctor.name}</h3>
                    <p className="text-sm text-teal-600 font-bold uppercase tracking-wider">{doctor.specialty}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <MapPin size={18} className="text-teal-500 shrink-0 mt-0.5" />
                    <span className="font-medium">{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <User size={18} className="text-teal-500 shrink-0" />
                    <span className="font-medium">{doctor.experience} Experience</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <Info size={18} className="text-teal-500 shrink-0 mt-0.5" />
                    <span className="font-medium">{doctor.education}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Star size={18} className="text-amber-400 fill-amber-400 shrink-0" />
                    <span className="font-bold text-slate-800">{doctor.rating}</span>
                    <span className="text-slate-400">({doctor.reviews} reviews)</span>
                  </div>
                </div>

                {/* Date & Time Selection */}
                <div className="mb-8 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Select Appointment Slot</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" size={16} />
                      <input 
                        type="date" 
                        min={new Date().toISOString().split('T')[0]}
                        value={selectedSlots[doctor.id]?.date || ''}
                        onChange={(e) => handleSlotChange(doctor.id, 'date', e.target.value)}
                        className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-bold text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                      />
                    </div>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-500" size={16} />
                      <input 
                        type="time" 
                        value={selectedSlots[doctor.id]?.time || ''}
                        onChange={(e) => handleSlotChange(doctor.id, 'time', e.target.value)}
                        className="w-full rounded-xl border border-slate-100 bg-slate-50 py-2.5 pl-10 pr-3 text-xs font-bold text-slate-700 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/10"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleBook(doctor.id)}
                  disabled={bookingId === doctor.id}
                  className={`flex w-full items-center justify-center gap-3 rounded-2xl py-4 text-lg font-bold transition-all active:scale-95 ${
                    bookingId === doctor.id 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-slate-900 text-white hover:bg-teal-600 shadow-xl shadow-slate-900/10 hover:shadow-teal-500/20'
                  }`}
                >
                  {bookingId === doctor.id ? (
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2">
                        <CheckCircle2 size={22} />
                        <span>Booked!</span>
                      </div>
                      <p className="text-[10px] font-medium opacity-90 mt-1">
                        {selectedSlots[doctor.id]?.date} at {selectedSlots[doctor.id]?.time}
                      </p>
                    </div>
                  ) : (
                    <>
                      <Calendar size={22} />
                      Book Appointment
                    </>
                  )}
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-slate-500">No doctors found matching your search or location.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-4 text-teal-600 font-bold hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
