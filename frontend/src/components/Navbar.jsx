import "./Navbar.css";
import { useState, useEffect } from "react";
import {
  FaBars,
  FaSearch,
  FaMapMarkerAlt,
  FaUser,
  FaShoppingCart,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
const Navbar = () => {
  const [showTvCarousel, setShowTvCarousel] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAppliancesCarousel, setShowAppliancesCarousel] = useState(false);
  const [applianceSlide, setApplianceSlide] = useState(0);
  const [showMobilesCarousel, setShowMobilesCarousel] = useState(false);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [showKitchenCarousel, setShowKitchenCarousel] = useState(false);
  const [kitchenSlide, setKitchenSlide] = useState(0);
  const [showUtilityCarousel, setShowUtilityCarousel] = useState(false);
  const [utilitySlide, setUtilitySlide] = useState(0);
  const [showStoreLocator, setShowStoreLocator] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(0); // State for the OTP countdown timer
  const [showOtpField, setShowOtpField] = useState(false); // New state to control OTP input visibility
  const [loadingOtp, setLoadingOtp] = useState(false); // New state for loading indicator
  const [error, setError] = useState(""); // New state for error messages
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Mock Store Data
  const stores = [
    { id: 1, name: "Srivasudha Digitals - Hyderabad", city: "Hyderabad", address: "Hitech City, Metro Pillar A12, Hyderabad, Telangana", phone: "040-12345678" },
    { id: 2, name: "Srivasudha Digitals - Vijayawada", city: "Vijayawada", address: "MG Road, Benz Circle, Vijayawada, Andhra Pradesh", phone: "0866-2345678" },
    { id: 3, name: "Srivasudha Digitals - Vizag", city: "Vizag", address: "MVP Colony, Sector 1, Vizag, Andhra Pradesh", phone: "0891-3456789" },
    { id: 4, name: "Srivasudha Digitals - Guntur", city: "Guntur", address: "Arundelpet, Guntur, Andhra Pradesh", phone: "0863-4567890" },
  ];

  const tvImages = [
    "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558888401-3cc1de77652d?w=800&auto=format&fit=crop"
  ];

  const applianceImages = [
    "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=800&auto=format&fit=crop"
  ];

  const mobileImages = [
    { src: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&auto=format&fit=crop", label: "Latest iPhones" },
    { src: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop", label: "Android Smartphones" },
    { src: "https://images.unsplash.com/photo-1585399000684-d2f72660f092?w=800&auto=format&fit=crop", label: "Keypad Phones" },
    { src: "https://images.unsplash.com/photo-1544117518-2b44c8cc2185?w=800&auto=format&fit=crop", label: "Smartwatches & Wearables" },
    { src: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop", label: "Mobile Chargers" },
    { src: "https://images.unsplash.com/photo-1619134769734-014755eb3d3a?w=800&auto=format&fit=crop", label: "Powerbanks" },
    { src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&auto=format&fit=crop", label: "Back Cases" },
    { src: "https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?w=800&auto=format&fit=crop", label: "Screen Guards" }
  ];

  const kitchenImages = [
    "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=800&auto=format&fit=crop"
  ];

  const utilityImages = [
    "https://images.unsplash.com/photo-1619234139043-41a6b093081e?w=800&auto=format&fit=crop", // Fan
    "https://images.unsplash.com/photo-1594398044299-59da10d24495?w=800&auto=format&fit=crop", // Water Purifier
    "https://images.unsplash.com/photo-1620332372374-f108c53d2e03?w=800&auto=format&fit=crop"  // Water Heater
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % tvImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + tvImages.length) % tvImages.length);

  const nextApplianceSlide = () => setApplianceSlide((prev) => (prev + 1) % applianceImages.length);
  const prevApplianceSlide = () => setApplianceSlide((prev) => (prev - 1 + applianceImages.length) % applianceImages.length);

  const nextMobileSlide = () => setMobileSlide((prev) => (prev + 1) % mobileImages.length);
  const prevMobileSlide = () => setMobileSlide((prev) => (prev - 1 + mobileImages.length) % mobileImages.length);

  const nextKitchenSlide = () => setKitchenSlide((prev) => (prev + 1) % kitchenImages.length);
  const prevKitchenSlide = () => setKitchenSlide((prev) => (prev - 1 + kitchenImages.length) % kitchenImages.length);

  const nextUtilitySlide = () => setUtilitySlide((prev) => (prev + 1) % utilityImages.length);
  const prevUtilitySlide = () => setUtilitySlide((prev) => (prev - 1 + utilityImages.length) % utilityImages.length);

  useEffect(() => {
    let interval;
    if (showTvCarousel) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % tvImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [showTvCarousel, tvImages.length]);

  useEffect(() => {
    let interval;
    if (showAppliancesCarousel) {
      interval = setInterval(() => {
        setApplianceSlide((prev) => (prev + 1) % applianceImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [showAppliancesCarousel, applianceImages.length]);

  useEffect(() => {
    let interval;
    if (showMobilesCarousel) {
      interval = setInterval(() => {
        setMobileSlide((prev) => (prev + 1) % mobileImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [showMobilesCarousel, mobileImages.length]);

  useEffect(() => {
    let interval;
    if (showKitchenCarousel) {
      interval = setInterval(() => {
        setKitchenSlide((prev) => (prev + 1) % kitchenImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [showKitchenCarousel, kitchenImages.length]);

  useEffect(() => {
    let interval;
    if (showUtilityCarousel) {
      interval = setInterval(() => {
        setUtilitySlide((prev) => (prev + 1) % utilityImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [showUtilityCarousel, utilityImages.length]);

  // Effect for the OTP countdown timer
  useEffect(() => {
    let interval;
    if (showOtpField && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showOtpField, timer]);

  const closeLoginModal = () => {
    setShowLoginModal(false);
    setShowOtpField(false);
    setTimer(0);
    setError("");
    setOtp("");
    setPhoneNumber("");
    setAgreedToTerms(false); // Reset agreed to terms
  };

  const handleSendOtp = async () => {
    setError(""); // Clear previous errors
    setLoadingOtp(true);
    try {
      // Basic phone number validation
      // Basic phone number validation
      if (!phoneNumber || phoneNumber.length < 10) {
        setError("Please enter a valid 10-digit phone number.");
        setLoadingOtp(false);
        return;
      }
      const response = await fetch('http://localhost:5000/api/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber }),
      });

      const data = await response.json();

      if (response.ok) {
        setShowOtpField(true); // Show OTP input field
        setTimer(60); // Set countdown to 60 seconds
        alert(data.message + " (Check your backend console for OTP)"); // Inform user
      } else {
        setError(data.error || "Failed to send OTP.");
      }
    } catch (err) {
      setError("Network error or server is unreachable.");
      console.error("Error sending OTP:", err);
    } finally {
      setLoadingOtp(false);
    }
  };

  const handleVerifyOtp = () => {
    setError(""); // Clear previous errors
    if (otp.length !== 4) {
      setError("Please enter a 4-digit OTP.");
      return;
    }
    console.log(`Verifying phone number: ${phoneNumber} with OTP: ${otp}`);
    alert("OTP verification logic would go here. Check console for entered OTP.");
    // In a real application, you'd send the phone number and OTP to your backend for verification
    closeLoginModal();
  };

  const filteredStores = stores.filter(store => 
    store.city.toLowerCase().includes(locationSearch.toLowerCase()) || 
    store.name.toLowerCase().includes(locationSearch.toLowerCase())
  );

  return (
    <div>

      {/* TOP NAVBAR */}
      <div className="top-navbar">

        {/* LOGO */}
        <div className="logo">
          Srivasudha Digitals
        </div>

        {/* SEARCH */}
        <div className="search-box">

          <select>
            <option>All</option>
            <option>TV</option>
            <option>Appliances</option>
            <option>Mobile</option>
          </select>
          <input
            type="text"
            placeholder="Search Products"
          />

          <button>
            <FaSearch />
          </button>

        </div>

        {/* DEALS */}
        <div className="deals">
          Deals
        </div>

        {/* ICONS */}
        <div className="icons">

          <FaMapMarkerAlt onClick={() => setShowStoreLocator(true)} style={{ cursor: "pointer" }} />
          <FaUser onClick={() => setShowLoginModal(true)} style={{ cursor: "pointer" }} />
          <FaShoppingCart />

        </div>

        {/* LOGIN MODAL OVERLAY */}
        {showLoginModal && (
          <div className="login-modal-overlay" onClick={closeLoginModal}>
            <div className="login-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: showOtpField ? '450px' : '400px' }}>
              <button className="close-btn" onClick={closeLoginModal}><FaTimes /></button>
              <h2>Login / Sign Up</h2>
              <div className="login-form">
                {!showOtpField ? (
                  <>
                    <div className="input-group">
                      <label>Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="Enter Phone Number" 
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        disabled={loadingOtp}
                      />
                    </div>
                    <div className="terms-condition">
                      <input 
                        type="checkbox" 
                        id="terms" 
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        disabled={loadingOtp}
                      />
                      <label htmlFor="terms">I have read and agree to the Terms and Conditions.</label>
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <button className="continue-btn" onClick={handleSendOtp} disabled={!agreedToTerms || loadingOtp}>
                      {loadingOtp ? 'Sending OTP...' : 'Continue'}
                    </button>
                  </>
                ) : (
                  <>
                    <div className="input-group">
                      <label>Verification Code</label>
                      <input 
                        type="text" 
                        placeholder="4-digit OTP" 
                        maxLength="4"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                      />
                    </div>
                    <div className="otp-footer">
                      {timer > 0 ? (
                        <p className="timer-text">Resend OTP in <span>{timer}s</span></p>
                      ) : (
                        <span 
                          className={`resend-link ${loadingOtp ? 'disabled' : ''}`} 
                          onClick={!loadingOtp ? handleSendOtp : null}
                        >
                          {loadingOtp ? 'Resending...' : 'Resend OTP'}
                        </span>
                      )}
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <button className="continue-btn" onClick={handleVerifyOtp}>Verify OTP</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STORE LOCATOR OVERLAY */}
        {showStoreLocator && (
          <div className="store-locator-overlay" onClick={() => setShowStoreLocator(false)}>
            <div className="store-locator-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setShowStoreLocator(false)}><FaTimes /></button>
              <h2>Find the nearest store for you</h2>
              <div className="store-search">
                <input 
                  type="text" 
                  placeholder="Search City or Town" 
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                  autoFocus
                />
              </div>
              <h3>Our Stores</h3>
              <div className="stores-grid">
                {filteredStores.map(store => (
                  <div key={store.id} className="store-card">
                    <h4>{store.name}</h4>
                    <p>{store.address}</p>
                    <p><strong>Phone:</strong> {store.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MENU BAR */}
      <div className="menu-bar">

        <div className="menu-item">
          <FaBars />
          <span>Menu</span>
        </div>

        <div className="menu-item tv-audio-item" 
          onMouseEnter={() => setShowTvCarousel(true)}
          onMouseLeave={() => setShowTvCarousel(false)}
        >
          TV & Audio
          {showTvCarousel && (
            <div className="tv-carousel-dropdown" onClick={(e) => e.stopPropagation()}>
              <div className="carousel-wrapper">
                <img src={tvImages[currentSlide]} alt={`TV Slide ${currentSlide + 1}`} className="carousel-image" />
                <div className="carousel-actions">
                  <button className="carousel-btn" onClick={prevSlide}>
                    <FaChevronLeft /> Prev
                  </button>
                  <button className="carousel-btn" onClick={nextSlide}>
                    Next <FaChevronRight />
                  </button>
                  <button className="carousel-btn explore-btn">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="menu-item appliances-item" 
          onMouseEnter={() => setShowAppliancesCarousel(true)}
          onMouseLeave={() => setShowAppliancesCarousel(false)}
        >
          Appliances
          {showAppliancesCarousel && (
            <div className="appliances-carousel-dropdown" onClick={(e) => e.stopPropagation()}>
              <div className="carousel-wrapper">
                <img src={applianceImages[applianceSlide]} alt={`Appliance Slide ${applianceSlide + 1}`} className="carousel-image" />
                <div className="carousel-actions">
                  <button className="carousel-btn" onClick={prevApplianceSlide}>
                    <FaChevronLeft /> Prev
                  </button>
                  <button className="carousel-btn" onClick={nextApplianceSlide}>
                    Next <FaChevronRight />
                  </button>
                  <button className="carousel-btn explore-btn">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="menu-item mobiles-item" 
          onMouseEnter={() => setShowMobilesCarousel(true)}
          onMouseLeave={() => setShowMobilesCarousel(false)}
        >
          Mobiles & Wearables
          {showMobilesCarousel && (
            <div className="mobiles-carousel-dropdown" onClick={(e) => e.stopPropagation()}>
              <div className="carousel-wrapper">
                <div className="carousel-image-container">
                  <img src={mobileImages[mobileSlide].src} alt={mobileImages[mobileSlide].label} className="carousel-image" />
                  <div className="image-overlay">{mobileImages[mobileSlide].label}</div>
                </div>
                <div className="carousel-actions">
                  <button className="carousel-btn" onClick={prevMobileSlide}>
                    <FaChevronLeft /> Prev
                  </button>
                  <button className="carousel-btn" onClick={nextMobileSlide}>
                    Next <FaChevronRight />
                  </button>
                  <button className="carousel-btn explore-btn">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="menu-item kitchen-item" 
          onMouseEnter={() => setShowKitchenCarousel(true)}
          onMouseLeave={() => setShowKitchenCarousel(false)}
        >
          Kitchen Appliances
          {showKitchenCarousel && (
            <div className="kitchen-carousel-dropdown" onClick={(e) => e.stopPropagation()}>
              <div className="carousel-wrapper">
                <img src={kitchenImages[kitchenSlide]} alt={`Kitchen Slide ${kitchenSlide + 1}`} className="carousel-image" />
                <div className="carousel-actions">
                  <button className="carousel-btn" onClick={prevKitchenSlide}>
                    <FaChevronLeft /> Prev
                  </button>
                  <button className="carousel-btn" onClick={nextKitchenSlide}>
                    Next <FaChevronRight />
                  </button>
                  <button className="carousel-btn explore-btn">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="menu-item utility-item" 
          onMouseEnter={() => setShowUtilityCarousel(true)}
          onMouseLeave={() => setShowUtilityCarousel(false)}
        >
          Utility Appliances
          {showUtilityCarousel && (
            <div className="utility-carousel-dropdown" onClick={(e) => e.stopPropagation()}>
              <div className="carousel-wrapper">
                <img src={utilityImages[utilitySlide]} alt={`Utility Slide ${utilitySlide + 1}`} className="carousel-image" />
                <div className="carousel-actions">
                  <button className="carousel-btn" onClick={prevUtilitySlide}>
                    <FaChevronLeft /> Prev
                  </button>
                  <button className="carousel-btn" onClick={nextUtilitySlide}>
                    Next <FaChevronRight />
                  </button>
                  <button className="carousel-btn explore-btn">
                    Explore More
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="menu-item">
          Loyalty
        </div>

      </div>

    </div>
  );
};
export default Navbar;