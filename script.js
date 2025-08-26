const { useState, useEffect } = React;

// Custom Modal Component for confirmations and alerts
function CustomModal({ message, onConfirm, onCancel, show }) {
    if (!show) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4 text-center">
                <p className="text-lg font-semibold mb-4 text-gray-800">{message}</p>
                <div className="flex justify-center space-x-4">
                    {onCancel && (
                        <button
                            onClick={onCancel}
                            className="bg-gray-300 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-400 transition duration-300"
                        >
                            Cancel
                        </button>
                    )}
                    <button
                        onClick={onConfirm}
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        OK
                    </button>
                </div>
            </div>
        </div>
    );
}

// ReservationsPage Component
function ReservationsPage({ onGoHome }) {
    const [reservations, setReservations] = useState([
        { id: 1, car: 'SUV', pickup: 'Indira Gandhi International Airport (Delhi)', return: 'Chhatrapati Shivaji Maharaj International Airport (Mumbai)', date: '2025-09-01' },
        { id: 2, car: 'Economy', pickup: 'Kempegowda International Airport (Bengaluru)', return: 'Kempegowda International Airport (Bengaluru)', date: '2025-09-10' }
    ]);
    const [showModal, setShowModal] = useState(false);
    const [reservationToCancel, setReservationToCancel] = useState(null);

    const handleCancelReservation = (id) => {
        setReservationToCancel(id);
        setShowModal(true);
    };

    const confirmCancellation = () => {
        setReservations(reservations.filter(res => res.id !== reservationToCancel));
        setShowModal(false);
        setReservationToCancel(null);
    };

    const cancelCancellation = () => {
        setShowModal(false);
        setReservationToCancel(null);
    };

    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Your Reservations</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                
                {reservations.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {reservations.map(res => (
                            <div key={res.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
                                <h3 className="text-xl font-semibold mb-2">{res.car} Reservation</h3>
                                <p className="text-gray-600 flex items-center mb-1">
                                    <i className="fas fa-map-marker-alt text-blue-500 mr-2"></i>
                                    <span className="font-bold">Pick-up:</span> {res.pickup}
                                </p>
                                <p className="text-gray-600 flex items-center mb-1">
                                    <i className="fas fa-undo-alt text-blue-500 mr-2"></i>
                                    <span className="font-bold">Return:</span> {res.return}
                                </p>
                                <p className="text-gray-600 flex items-center mb-4">
                                    <i className="fas fa-calendar-alt text-blue-500 mr-2"></i>
                                    <span className="font-bold">Date:</span> {res.date}
                                </p>
                                <button 
                                    onClick={() => handleCancelReservation(res.id)}
                                    className="w-full text-red-600 border border-red-600 px-4 py-2 rounded hover:bg-red-50 transition duration-300"
                                >
                                    Cancel Reservation
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-500 py-12">
                        <i className="fas fa-car-side text-6xl mb-4"></i>
                        <p className="text-lg">You don't have any upcoming reservations.</p>
                    </div>
                )}
            </div>
            <CustomModal
                show={showModal}
                message="Are you sure you want to cancel this reservation?"
                onConfirm={confirmCancellation}
                onCancel={cancelCancellation}
            />
        </div>
    );
}

// LocationsPage Component
function LocationsPage({ onGoHome }) {
    const locations = [
        { id: 1, name: 'Indira Gandhi International Airport (Delhi)', description: 'The main international aviation hub of the Indian capital, serving domestic and international flights.', imageUrl: 'https://images.unsplash.com/photo-1622320146440-424a52c3886b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTB8fERlbGhpJTIwQWlycG9ydHxlbnwwfHx8fDE3MjQ2NjE4OTJ8Mg&ixlib=rb-4.0.3&q=80&w=1080' },
        { id: 2, name: 'Chhatrapati Shivaji Maharaj International Airport (Mumbai)', description: 'Serving Mumbai and the Mumbai Metropolitan Region, it is India\'s second busiest airport.', imageUrl: 'https://images.unsplash.com/photo-1632551405523-380d322b7a8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTF8fE11bWJhaSUyMEFpcnBvcnR8ZW58MHx8fHwxNzI0NjYxOTgyfDA&ixlib=rb-4.0.3&q=80&w=1080' },
        { id: 3, name: 'Kempegowda International Airport (Bengaluru)', description: 'An international airport serving Bengaluru, the capital of Karnataka.', imageUrl: 'https://images.unsplash.com/photo-1596792686629-9e8020a1ce21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8Mnx8QmVud2FsZ3VydSUyMEFpcnBvcnR8ZW58MHx8fHwxNzI0NjYxOTkxfDI&ixlib=rb-4.0.3&q=80&w=1080' },
        { id: 4, name: 'Netaji Subhas Chandra Bose International Airport (Kolkata)', description: 'The airport serving the Kolkata metropolitan area and the state of West Bengal.', imageUrl: 'https://images.unsplash.com/photo-1625892543265-d01d120a1d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MTR8fEtvbGthdGElMjBBaXJwb3J0fGVufDB8fHx8MTcyNDY2MjAyNnwy&ixlib=rb-4.0.3&q=80&w=1080' },
        { id: 5, name: 'Chennai International Airport', description: 'One of the busiest airports in India, located in Chennai, Tamil Nadu.', imageUrl: 'https://images.unsplash.com/photo-1595168051662-3532f831f24d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MXxzZWFyY2h8MjB8fENoZW5uYWklMjBBaXJwb3J0fGVufDB8fHx8MTcyNDY2MjAzNHwy&ixlib=rb-4.0.3&q=80&w=1080' }
    ];

    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Locations</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {locations.map(location => (
                        <div key={location.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <img src={location.imageUrl} alt={location.name} className="w-full h-48 object-cover" />
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800">{location.name}</h3>
                                <p className="text-gray-600 mb-4">{location.description}</p>
                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300">
                                    View Cars at this Location
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// OffersPage Component
function OffersPage({ onGoHome, offers, onApplyOffer }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Special Offers</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                
                {offers.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {offers.map(offer => (
                            <div key={offer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                <div className="bg-blue-600 text-white p-4">
                                    <h3 className="text-xl font-bold">{offer.title}</h3>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-700 mb-4">{offer.description}</p>
                                    <div className="bg-gray-100 p-3 rounded">
                                        <p className="text-sm text-gray-500 mb-1">Promo Code</p>
                                        <p className="font-bold">{offer.code}</p>
                                    </div>
                                    <button
                                        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300"
                                        onClick={() => onApplyOffer(offer)}
                                    >
                                        Apply Offer
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-500 py-12">
                        <i className="fas fa-tags text-6xl mb-4"></i>
                        <p className="text-lg">No special offers are available at this time. Check back soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// BusinessPage Component
function BusinessPage({ onGoHome }) {
    const businessBenefits = [
        {
            id: 1,
            title: 'Dedicated Account Manager',
            description: 'A single point of contact to handle all your corporate travel needs and streamline bookings.',
            icon: 'fas fa-user-tie'
        },
        {
            id: 2,
            title: 'Customized Fleet Solutions',
            description: 'Access to a diverse fleet, from executive sedans to vans, to meet your specific business requirements.',
            icon: 'fas fa-car'
        },
        {
            id: 3,
            title: 'Competitive Corporate Rates',
            description: 'Exclusive, pre-negotiated rates for your company to ensure cost-effective business travel.',
            icon: 'fas fa-dollar-sign'
        },
        {
            id: 4,
            title: 'Simplified Billing & Reporting',
            description: 'Consolidated monthly invoicing and detailed reporting to help you track and manage expenses easily.',
            icon: 'fas fa-file-invoice-dollar'
        },
        {
            id: 5,
            title: '24/7 Roadside Assistance',
            description: 'Ensure your employees are always safe and supported with our round-the-clock emergency service.',
            icon: 'fas fa-headset'
        },
        {
            id: 6,
            title: 'Flexibility & Convenience',
            description: 'Flexible rental terms and a wide network of locations for seamless pickups and returns.',
            icon: 'fas fa-map-marker-alt'
        }
    ];

    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">Rentify Wheels for Business</h2>
                <p className="text-lg text-center text-gray-600 mb-8">Streamline your corporate travel with our tailored solutions.</p>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {businessBenefits.map(benefit => (
                        <div key={benefit.id} className="bg-white rounded-lg shadow-md p-6 text-center">
                            <div className="text-blue-600 text-5xl mb-4">
                                <i className={benefit.icon}></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                            <p className="text-gray-600">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-blue-600 text-white p-8 rounded-lg text-center shadow-lg">
                    <h3 className="text-2xl font-bold mb-4">Join Our Corporate Program Today</h3>
                    <p className="text-lg mb-6">Unlock exclusive benefits for your company. Contact us to get started.</p>
                    <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition duration-300">
                        Contact Sales Team
                    </button>
                </div>
            </div>
        </div>
    );
}

// HelpPage Component
function HelpPage({ onGoHome, onGoToFaq }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Help & Support</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 mb-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">Frequently Asked Questions</h3>
                    <p className="text-gray-700 mb-4">Find answers to common questions about your rental.</p>
                    <button
                        onClick={onGoToFaq}
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        View All FAQs
                    </button>
                </div>

                <div className="bg-white rounded-lg shadow-md p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">Need More Help?</h3>
                    <p className="text-lg text-gray-600 mb-4">Our customer support team is available 24/7 to assist you.</p>
                    <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4">
                        <a href="tel:+18001234567" className="bg-blue-600 text-white font-medium px-6 py-3 rounded-full hover:bg-blue-700 transition duration-300">
                            <i className="fas fa-phone mr-2"></i> Call Us
                        </a>
                        <a href="mailto:support@rentifywheels.com" className="bg-gray-200 text-gray-800 font-medium px-6 py-3 rounded-full hover:bg-gray-300 transition duration-300">
                            <i className="fas fa-envelope mr-2"></i> Email Support
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

// AuthPage Component for Login and Signup
function AuthPage({ onGoHome, onSignIn, onShowModal }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            onSignIn(); // Simulate successful login
            onShowModal("Logged in successfully!");
        } else {
            onSignIn(); // Simulate successful signup
            onShowModal("Account created successfully!");
        }
    };

    return (
        <div className="py-16 bg-gray-100 min-h-screen flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-xl p-8 max-w-lg w-full mx-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    {isLogin ? 'Sign In' : 'Create an Account'}
                </h2>
                
                <form onSubmit={handleFormSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-medium mb-1" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-medium mb-1" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded transition duration-300 hover:bg-blue-700"
                    >
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-center mt-6 text-gray-600">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-blue-600 font-semibold ml-1 hover:underline"
                    >
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </p>
                <div className="text-center mt-4">
                    <button 
                        onClick={onGoHome} 
                        className="text-gray-600 hover:text-gray-800 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
}

// BookingPage Component - New
function BookingPage({ onGoHome, selectedCar, specialOffers, onBookingComplete, appliedOffer }) {
    const [step, setStep] = useState('details'); // 'details' or 'payment'
    const [bookingDetails, setBookingDetails] = useState({
        car: selectedCar,
        pickupLocation: '',
        pickupDate: '',
        pickupTime: '10:00',
        returnDate: '',
        returnTime: '10:00',
        promoCode: appliedOffer ? appliedOffer.code : '',
        discount: 0,
        totalPrice: parseFloat(selectedCar.price.replace('$/day', ''))
    });
    const [promoMessage, setPromoMessage] = useState('');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    useEffect(() => {
        // Automatically apply the offer if it was passed from the previous page
        if (appliedOffer) {
            handleApplyOffer(appliedOffer.code);
        }
    }, [appliedOffer, selectedCar]);

    const handleDetailsChange = (e) => {
        const { name, value } = e.target;
        setBookingDetails({ ...bookingDetails, [name]: value });
    };

    const handleCardChange = (e) => {
        const { name, value } = e.target;
        setCardDetails({ ...cardDetails, [name]: value });
    };

    const handleApplyOffer = (code) => {
        const promoCode = code || bookingDetails.promoCode;
        const offer = specialOffers.find(o => o.code === promoCode);
        const originalPrice = parseFloat(selectedCar.price.replace('$/day', ''));

        if (offer) {
            let discountAmount = 0;
            if (offer.code === 'WEEKEND20') {
                discountAmount = originalPrice * 0.20;
            } else if (offer.code === 'LONGTERM15') {
                discountAmount = originalPrice * 0.15;
            } else if (offer.code === 'BUSINESS10') {
                discountAmount = originalPrice * 0.10;
            }

            setBookingDetails(prev => ({
                ...prev,
                promoCode: promoCode,
                discount: discountAmount,
                totalPrice: originalPrice - discountAmount
            }));
            setPromoMessage(`Offer "${promoCode}" applied successfully!`);
        } else {
            setBookingDetails(prev => ({ ...prev, promoCode: '', discount: 0, totalPrice: originalPrice }));
            setPromoMessage(code ? 'Invalid promo code.' : '');
        }
    };

    const handleCompleteBooking = (e) => {
        e.preventDefault();
        onBookingComplete(`Your booking for a ${selectedCar.type} has been confirmed! Total: $${bookingDetails.totalPrice.toFixed(2)}.`);
    };

    const renderDetailsForm = () => (
        <form onSubmit={(e) => { e.preventDefault(); setStep('payment'); }}>
            <h3 className="text-2xl font-bold mb-4">Rental Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">Pick-Up Location</label>
                    <input
                        type="text"
                        name="pickupLocation"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={bookingDetails.pickupLocation}
                        onChange={handleDetailsChange}
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">Return Location</label>
                    <input
                        type="text"
                        name="returnLocation"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={bookingDetails.returnLocation}
                        onChange={handleDetailsChange}
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">Pick-Up Date & Time</label>
                    <div className="flex">
                        <input
                            type="date"
                            name="pickupDate"
                            className="w-full p-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            value={bookingDetails.pickupDate}
                            onChange={handleDetailsChange}
                            required
                        />
                        <select
                            name="pickupTime"
                            className="border border-gray-300 border-l-0 rounded-r p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            value={bookingDetails.pickupTime}
                            onChange={handleDetailsChange}
                        >
                            {Array.from({length: 24}, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(time => (
                                <option key={time} value={time}>{time}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">Return Date & Time</label>
                    <div className="flex">
                        <input
                            type="date"
                            name="returnDate"
                            className="w-full p-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            value={bookingDetails.returnDate}
                            onChange={handleDetailsChange}
                            required
                        />
                        <select
                            name="returnTime"
                            className="border border-gray-300 border-l-0 rounded-r p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                            value={bookingDetails.returnTime}
                            onChange={handleDetailsChange}
                        >
                            {Array.from({length: 24}, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(time => (
                                <option key={time} value={time}>{time}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>
            <div className="mt-8 flex justify-between">
                <button 
                    onClick={onGoHome}
                    type="button" 
                    className="bg-gray-300 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-400 transition duration-300"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                >
                    Continue to Payment
                </button>
            </div>
        </form>
    );

    const renderPaymentForm = () => (
        <form onSubmit={handleCompleteBooking}>
            <h3 className="text-2xl font-bold mb-4">Payment Information</h3>
            <div className="bg-gray-100 p-6 rounded-lg mb-6">
                <p className="text-lg font-semibold">Booking Summary</p>
                <p>Car: <span className="font-medium">{bookingDetails.car.type}</span></p>
                <p>Pick-up: <span className="font-medium">{bookingDetails.pickupLocation}</span></p>
                <p>Return: <span className="font-medium">{bookingDetails.returnLocation}</span></p>
                <p>Dates: <span className="font-medium">{bookingDetails.pickupDate} to {bookingDetails.returnDate}</span></p>
            </div>
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">Promo Code</label>
                <div className="flex">
                    <input
                        type="text"
                        name="promoCode"
                        className="w-full p-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                        value={bookingDetails.promoCode}
                        onChange={handleDetailsChange}
                        placeholder="Enter code"
                    />
                    <button
                        type="button"
                        onClick={() => handleApplyOffer()}
                        className="bg-gray-600 text-white px-4 py-2 rounded-r hover:bg-gray-700 transition duration-300"
                    >
                        Apply
                    </button>
                </div>
                {promoMessage && <p className="text-sm mt-2">{promoMessage}</p>}
            </div>
            
            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">Card Number</label>
                <input
                    type="text"
                    name="cardNumber"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="xxxx xxxx xxxx xxxx"
                    value={cardDetails.cardNumber}
                    onChange={handleCardChange}
                    required
                />
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">Expiry Date</label>
                    <input
                        type="text"
                        name="expiry"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="MM/YY"
                        value={cardDetails.expiry}
                        onChange={handleCardChange}
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 text-sm font-medium mb-1">CVV</label>
                    <input
                        type="text"
                        name="cvv"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="123"
                        value={cardDetails.cvv}
                        onChange={handleCardChange}
                        required
                    />
                </div>
            </div>

            <div className="text-xl font-bold text-right mb-6">
                Total: ${bookingDetails.totalPrice.toFixed(2)}
            </div>

            <div className="mt-8 flex justify-between">
                <button 
                    onClick={() => setStep('details')}
                    type="button" 
                    className="bg-gray-300 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-400 transition duration-300"
                >
                    Back
                </button>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                >
                    Complete Booking
                </button>
            </div>
        </form>
    );

    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Book a <span className="text-blue-600">{selectedCar.type}</span>
                </h2>
                <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto">
                    {step === 'details' ? renderDetailsForm() : renderPaymentForm()}
                </div>
            </div>
        </div>
    );
}

// New AboutUsPage Component
function AboutUsPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">About Rentify Wheels</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Founded in 1950, Rentify Wheels has been a trusted leader in car rentals for over 75 years. We pride ourselves on offering a diverse fleet of high-quality vehicles, exceptional customer service, and competitive pricing. Our mission is to make car rental simple, transparent, and enjoyable for every customer, whether they're traveling for business or pleasure.
                    </p>
                    <p>
                        With thousands of locations worldwide, we are committed to providing the best rental experience possible. From our seamless online booking system to our friendly on-site staff, we are here to get you on the road quickly and safely.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New CareersPage Component
function CareersPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Careers at Rentify Wheels</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Join the Rentify Wheels family! We are always looking for passionate and driven individuals to join our team. We offer a dynamic work environment, opportunities for professional growth, and a commitment to employee development.
                    </p>
                    <p className="mb-4">
                        We have positions available across various departments, including customer service, fleet management, marketing, and technology. If you are ready to drive your career forward, explore our current openings.
                    </p>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300">
                        View Open Positions
                    </button>
                </div>
            </div>
        </div>
    );
}

// New InvestorRelationsPage Component
function InvestorRelationsPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Investor Relations</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Welcome to the Rentify Wheels Investor Relations portal. Here you can find our latest financial reports, SEC filings, and corporate governance information. We are dedicated to providing our investors with transparent and timely information.
                    </p>
                    <p>
                        For more information, please refer to our quarterly reports or contact our investor relations team directly.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New NewsroomPage Component
function NewsroomPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Newsroom</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Stay up-to-date with the latest news and announcements from Rentify Wheels. Our newsroom features press releases, media kits, and company updates.
                    </p>
                    <div className="mt-6">
                        <h4 className="font-semibold text-lg mb-2">Recent Press Release</h4>
                        <div className="p-4 bg-gray-100 rounded-lg">
                            <p className="text-sm text-gray-500">August 26, 2025</p>
                            <p className="font-medium text-gray-800">Rentify Wheels Expands Fleet with New Electric Vehicles</p>
                            <a href="#" className="text-blue-600 hover:underline text-sm">Read more</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// New ContactUsPage Component
function ContactUsPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Contact Us</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        For general inquiries, please fill out the form below or contact us directly. We are here to help you with your car rental needs.
                    </p>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium">Name</label>
                            <input type="text" className="w-full p-2 border border-gray-300 rounded text-gray-900" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Email</label>
                            <input type="email" className="w-full p-2 border border-gray-300 rounded text-gray-900" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">Message</label>
                            <textarea className="w-full p-2 border border-gray-300 rounded text-gray-900" rows="4"></textarea>
                        </div>
                        <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300">
                            Send Message
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// New FaqPage Component (extracted from HelpPage)
function FaqPage({ onGoHome }) {
    const faqs = [
        {
            id: 1,
            question: 'How do I cancel a reservation?',
            answer: 'You can cancel a reservation by visiting the Reservations page and clicking the "Cancel Reservation" button next to your booking. Please note that cancellation policies may apply depending on the timing of your cancellation.'
        },
        {
            id: 2,
            question: 'What documents do I need to rent a car?',
            answer: 'You will need a valid driver\'s license, a major credit card in your name, and a government-issued ID. For international rentals, an International Driving Permit may also be required.'
        },
        {
            id: 3,
            question: 'Can I add an additional driver?',
            answer: 'Yes, an additional driver can be added at the time of reservation or at the rental counter. The additional driver must meet all renter requirements and present a valid driver\'s license.'
        },
        {
            id: 4,
            question: 'What is your fuel policy?',
            answer: 'Our standard policy is "full-to-full." You will pick up the car with a full tank and are required to return it with a full tank to avoid a refueling charge.'
        },
    ];
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Frequently Asked Questions</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700 space-y-6">
                    {faqs.map(faq => (
                        <div key={faq.id}>
                            <h4 className="text-lg font-semibold text-gray-800 mb-1">{faq.question}</h4>
                            <p className="text-gray-600">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// New RentalPoliciesPage Component
function RentalPoliciesPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Rental Policies</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Please review our comprehensive rental policies before making a reservation. This includes information on age requirements, driver's license specifications, payment methods, fuel policy, and more.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Age requirements: Drivers must be at least 21 years old. A surcharge may apply for drivers under 25.</li>
                        <li>Payment: A major credit card is required for deposit and payment.</li>
                        <li>Cancellation: Cancellations made within 24 hours of pickup may incur a fee.</li>
                        <li>Vehicle usage: Vehicles are for personal use only and may not be used for commercial purposes without prior approval.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

// New RoadsideAssistancePage Component
function RoadsideAssistancePage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Roadside Assistance</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700 text-center">
                    <p className="mb-4">
                        Our roadside assistance team is available 24/7 to help you in case of a breakdown, flat tire, or other emergencies.
                    </p>
                    <div className="text-2xl font-bold mb-4">
                        Emergency Hotline: <a href="tel:+18005550199" className="text-blue-600 hover:underline">1-800-555-0199</a>
                    </div>
                    <p>
                        Please provide your reservation number and current location to our representative for quick assistance.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New BusinessAccountsPage Component
function BusinessAccountsPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Business Accounts</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Our business accounts offer special perks for corporate clients. Enjoy simplified billing, dedicated support, and discounted rates on our entire fleet.
                    </p>
                    <p>
                        To learn more or to set up an account, please contact our business solutions team.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New CorporateTravelPage Component
function CorporateTravelPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Corporate Travel</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Manage all your company's travel needs with ease. Our corporate travel services provide a seamless booking experience and detailed expense reports.
                    </p>
                    <p>
                        We offer a variety of services to ensure your business trips are smooth and efficient.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New MeetingsEventsPage Component
function MeetingsEventsPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Meetings & Events</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Planning a corporate meeting or event? Rentify Wheels can provide a wide range of vehicles to meet your group's transportation needs.
                    </p>
                    <p>
                        Contact our events team to learn more about our group rates and custom solutions.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New GovernmentTravelPage Component
function GovernmentTravelPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Government Travel</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        We offer special rates and tailored services for government employees and contractors. Our dedicated team can assist with all your official travel requirements.
                    </p>
                    <p>
                        Please provide your government ID or travel card at the time of rental to receive eligible rates.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New PrivacyPolicyPage Component
function PrivacyPolicyPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Privacy Policy</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        This Privacy Policy describes how Rentify Wheels collects, uses, and shares your personal information when you visit or make a purchase from our website.
                    </p>
                    <p className="mb-4">
                        **Information We Collect:** We collect various types of information, including personal information you provide when making a reservation, such as your name, contact details, and payment information.
                    </p>
                    <p className="mb-4">
                        **How We Use Your Information:** We use the information we collect to provide and maintain our services, process your reservations, communicate with you, and improve our website.
                    </p>
                    <p>
                        For more details, please review our full policy document.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New TermsOfUsePage Component
function TermsOfUsePage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Terms of Use</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        Welcome to Rentify Wheels. By accessing or using our services, you agree to be bound by these Terms of Use.
                    </p>
                    <p className="mb-4">
                        **Eligibility:** You must be at least 21 years of age to rent a vehicle from Rentify Wheels. You must possess a valid driver's license and a major credit card.
                    </p>
                    <p className="mb-4">
                        **Prohibited Uses:** You agree not to use our services for any unlawful purposes or in any way that could harm the integrity of our company or our vehicles.
                    </p>
                    <p>
                        These terms constitute a legally binding agreement. Please read them carefully.
                    </p>
                </div>
            </div>
        </div>
    );
}

// New CookiePolicyPage Component
function CookiePolicyPage({ onGoHome }) {
    return (
        <div className="py-16 bg-gray-100 min-h-screen">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Cookie Policy</h2>
                <div className="text-center mb-8">
                    <button 
                        onClick={onGoHome} 
                        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition duration-300"
                    >
                        Go Back to Home
                    </button>
                </div>
                <div className="bg-white rounded-lg shadow-md p-8 max-w-3xl mx-auto text-gray-700">
                    <p className="mb-4">
                        This website uses cookies to improve your experience. By using our website, you consent to the use of cookies in accordance with this policy.
                    </p>
                    <p className="mb-4">
                        **What are cookies?** Cookies are small text files stored on your device that help us remember your preferences, enhance site performance, and provide personalized content.
                    </p>
                    <p>
                        You have the option to manage your cookie preferences through your browser settings.
                    </p>
                </div>
            </div>
        </div>
    );
}


// Main App Component
function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [pickupLocation, setPickupLocation] = useState('');
    const [pickupDate, setPickupDate] = useState('');
    const [returnDate, setReturnDate] = useState('');
    const [pickupTime, setPickupTime] = useState('10:00');
    const [returnTime, setReturnTime] = useState('10:00');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [activeTab, setActiveTab] = useState('cars');
    const [modalMessage, setModalMessage] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedCar, setSelectedCar] = useState(null);
    const [appliedOffer, setAppliedOffer] = useState(null);

    const popularLocations = [
        'Indira Gandhi International Airport (Delhi)',
        'Chhatrapati Shivaji Maharaj International Airport (Mumbai)',
        'Kempegowda International Airport (Bengaluru)',
        'Netaji Subhas Chandra Bose International Airport (Kolkata)',
        'Chennai International Airport'
    ];
    
    const vehicleTypes = [
        {
            id: 1,
            type: 'Economy',
            image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            price: '$35/day',
            features: ['5 seats', '30+ MPG', 'Compact size']
        },
        {
            id: 2,
            type: 'Standard',
            image: 'https://images.unsplash.com/photo-1549317661-bd32f8d0f1a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            price: '$55/day',
            features: ['5 seats', 'Mid-size', 'Comfortable']
        },
        {
            id: 3,
            type: 'Premium',
            image: 'https://images.unsplash.com/photo-1494972308805-46370bec70c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1173&q=80',
            price: '$85/day',
            features: ['5 seats', 'Luxury', 'Power features']
        },
        {
            id: 4,
            type: 'SUV',
            image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
            price: '$75/day',
            features: ['7 seats', 'Spacious', 'All-wheel drive']
        }
    ];
    
    const specialOffers = [
        {
            id: 1,
            title: 'Weekend Special',
            description: 'Get 20% off on weekend rentals',
            code: 'WEEKEND20'
        },
        {
            id: 2,
            title: 'Long Term Rental',
            description: '15% discount for rentals over 7 days',
            code: 'LONGTERM15'
        },
        {
            id: 3,
            title: 'Business Traveler',
            description: 'Exclusive rates for business customers',
            code: 'BUSINESS10'
        }
    ];
    
    const handleSearch = (e) => {
        e.preventDefault();
        handleShowModal(`Searching for cars at ${pickupLocation} from ${pickupDate} to ${returnDate}`);
    };
    
    const toggleLogin = () => {
        setIsLoggedIn(!isLoggedIn);
    };
    
    const toggleMobileMenu = () => {
        setShowMobileMenu(!showMobileMenu);
    };

    const handleSignIn = () => {
        setIsLoggedIn(true);
        setCurrentPage('home');
    };

    const handleShowModal = (message) => {
        setModalMessage(message);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setModalMessage('');
    };

    const handleBookNow = (car) => {
        setSelectedCar(car);
        setAppliedOffer(null);
        setCurrentPage('booking');
    };

    const handleApplyOfferAndBook = (offer) => {
        setSelectedCar(vehicleTypes[0]); // Pick a default car to book with the offer
        setAppliedOffer(offer);
        setCurrentPage('booking');
    };

    const handleBookingComplete = (message) => {
        handleShowModal(message);
        setCurrentPage('home');
        setSelectedCar(null);
        setAppliedOffer(null);
    };

    const renderContent = () => {
        if (currentPage === 'reservations') {
            return <ReservationsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'locations') {
            return <LocationsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'offers') {
            return <OffersPage onGoHome={() => setCurrentPage('home')} offers={specialOffers} onApplyOffer={handleApplyOfferAndBook} />;
        }
        if (currentPage === 'business') {
            return <BusinessPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'help') {
            return <HelpPage onGoHome={() => setCurrentPage('home')} onGoToFaq={() => setCurrentPage('faq')} />;
        }
        if (currentPage === 'auth') {
            return <AuthPage onGoHome={() => setCurrentPage('home')} onSignIn={handleSignIn} onShowModal={handleShowModal} />;
        }
        if (currentPage === 'booking' && selectedCar) {
            return <BookingPage onGoHome={() => setCurrentPage('home')} selectedCar={selectedCar} specialOffers={specialOffers} onBookingComplete={handleBookingComplete} appliedOffer={appliedOffer} />;
        }
        if (currentPage === 'about-us') {
            return <AboutUsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'careers') {
            return <CareersPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'investor-relations') {
            return <InvestorRelationsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'newsroom') {
            return <NewsroomPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'contact-us') {
            return <ContactUsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'faq') {
            return <FaqPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'rental-policies') {
            return <RentalPoliciesPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'roadside-assistance') {
            return <RoadsideAssistancePage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'business-accounts') {
            return <BusinessAccountsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'corporate-travel') {
            return <CorporateTravelPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'meetings-events') {
            return <MeetingsEventsPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'government-travel') {
            return <GovernmentTravelPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'privacy-policy') {
            return <PrivacyPolicyPage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'terms-of-use') {
            return <TermsOfUsePage onGoHome={() => setCurrentPage('home')} />;
        }
        if (currentPage === 'cookie-policy') {
            return <CookiePolicyPage onGoHome={() => setCurrentPage('home')} />;
        }
        
        return (
            <>
                {/* Hero Section with Search Form */}
                <section className="hero-image text-white py-16">
                    <div className="container mx-auto px-4">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Rent a car with Rentify Wheels</h1>
                        <p className="text-xl mb-8">Find the perfect vehicle for your next trip</p>
                        
                        <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl">
                            <div className="flex border-b mb-6">
                                <button 
                                    className={`px-4 py-2 font-medium ${activeTab === 'cars' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                                    onClick={() => setActiveTab('cars')}
                                >
                                    <i className="fas fa-car mr-2"></i> Cars
                                </button>
                                <button 
                                    className={`px-4 py-2 font-medium ${activeTab === 'trucks' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                                    onClick={() => setActiveTab('trucks')}
                                >
                                    <i className="fas fa-truck mr-2"></i> Trucks
                                </button>
                                <button 
                                    className={`px-4 py-2 font-medium ${activeTab === 'vans' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
                                    onClick={() => setActiveTab('vans')}
                                >
                                    <i className="fas fa-shuttle-van mr-2"></i> Vans
                                </button>
                            </div>
                            
                            <form onSubmit={handleSearch}>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-1">Pick-Up Location</label>
                                        <input
                                            type="text"
                                            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                            placeholder="Airport or City"
                                            value={pickupLocation}
                                            onChange={(e) => setPickupLocation(e.target.value)}
                                            required
                                        />
                                        <div className="mt-1 text-xs text-gray-500">
                                            Popular: {popularLocations.join(', ')}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-1">Pick-Up Date</label>
                                        <div className="flex">
                                            <input
                                                type="date"
                                                className="w-full p-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                                value={pickupDate}
                                                onChange={(e) => setPickupDate(e.target.value)}
                                                required
                                            />
                                            <select
                                                className="border border-gray-300 border-l-0 rounded-r p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                                value={pickupTime}
                                                onChange={(e) => setPickupTime(e.target.value)}
                                            >
                                                {Array.from({length: 24}, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(time => (
                                                    <option key={time} value={time}>{time}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-gray-700 text-sm font-medium mb-1">Return Date</label>
                                        <div className="flex">
                                            <input
                                                type="date"
                                                className="w-full p-3 border border-gray-300 rounded-l focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                                value={returnDate}
                                                onChange={(e) => setReturnDate(e.target.value)}
                                                required
                                            />
                                            <select
                                                className="border border-gray-300 border-l-0 rounded-r p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                                value={returnTime}
                                                onChange={(e) => setReturnTime(e.target.value)}
                                            >
                                                {Array.from({length: 24}, (_, i) => `${i.toString().padStart(2, '0')}:00`).map(time => (
                                                    <option key={time} value={time}>{time}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex items-end">
                                        <button
                                            type="submit"
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition duration-300"
                                        >
                                            Find a Car
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>
                
                {/* Vehicle Types Section */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Our Vehicle Selection</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {vehicleTypes.map(vehicle => (
                                <div key={vehicle.id} className="vehicle-card bg-white rounded-lg shadow-md overflow-hidden">
                                    <img src={vehicle.image} alt={vehicle.type} className="w-full h-48 object-cover" />
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-2">{vehicle.type}</h3>
                                        <p className="text-blue-600 font-bold text-lg mb-4">{vehicle.price}</p>
                                        <ul className="space-y-2 mb-6">
                                            {vehicle.features.map((feature, index) => (
                                                <li key={index} className="flex items-center">
                                                    <i className="fas fa-check text-green-500 mr-2"></i>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <button 
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300"
                                            onClick={() => handleBookNow(vehicle)}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* Special Offers Section */}
                <section className="py-16 bg-gray-100">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Special Offers</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {specialOffers.map(offer => (
                                <div key={offer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                    <div className="bg-blue-600 text-white p-4">
                                        <h3 className="text-xl font-bold">{offer.title}</h3>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-gray-700 mb-4">{offer.description}</p>
                                        <div className="bg-gray-100 p-3 rounded">
                                            <p className="text-sm text-gray-500 mb-1">Promo Code</p>
                                            <p className="font-bold">{offer.code}</p>
                                        </div>
                                        <button
                                            className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300"
                                            onClick={() => handleApplyOfferAndBook(offer)}
                                        >
                                            Apply Offer
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* Why Choose Rentify Wheels Section */}
                <section className="py-16 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Rentify Wheels</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-award text-blue-600 text-2xl"></i>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Trusted Brand</h3>
                                <p className="text-gray-600">Over 75 years of experience in car rental services worldwide.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-map-marker-alt text-blue-600 text-2xl"></i>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Wide Network</h3>
                                <p className="text-gray-600">Thousands of locations across the globe for your convenience.</p>
                            </div>
                            <div className="text-center">
                                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className="fas fa-star text-blue-600 text-2xl"></i>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Rentify Wheels Preferred</h3>
                                <p className="text-gray-600">Skip the counter and go straight to your car with our loyalty program.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <div className="text-2xl font-bold text-blue-600 mr-10">
                                <button onClick={() => setCurrentPage('home')}>Rentify Wheels</button>
                            </div>
                            <nav className="hidden md:flex space-x-6">
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'reservations' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('reservations')}
                                >
                                    Reservations
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'locations' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('locations')}
                                >
                                    Locations
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'offers' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('offers')}
                                >
                                    Offers
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'business' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('business')}
                                >
                                    Business
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'help' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('help')}
                                >
                                    Help
                                </button>
                            </nav>
                        </div>
                        <div className="hidden md:flex items-center space-x-4">
                            {isLoggedIn ? (
                                <>
                                    <span className="text-gray-700">Welcome, User</span>
                                    <button 
                                        onClick={toggleLogin}
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button 
                                        onClick={() => setCurrentPage('auth')}
                                        className="text-blue-600 hover:text-blue-800"
                                    >
                                        Sign In
                                    </button>
                                    <button 
                                        onClick={() => setCurrentPage('auth')}
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                    >
                                        Join Rentify Wheels Preferred
                                    </button>
                                </>
                            )}
                        </div>
                        <button 
                            className="md:hidden text-gray-700"
                            onClick={toggleMobileMenu}
                        >
                            <i className="fas fa-bars text-2xl"></i>
                        </button>
                    </div>
                    
                    {/* Mobile Menu */}
                    {showMobileMenu && (
                        <div className="md:hidden mt-4 pb-4">
                            <nav className="flex flex-col space-y-3">
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'reservations' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('reservations')}
                                >
                                    Reservations
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'locations' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('locations')}
                                >
                                    Locations
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'offers' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('offers')}
                                >
                                    Offers
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'business' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('business')}
                                >
                                    Business
                                </button>
                                <button 
                                    className={`font-medium text-gray-700 hover:text-blue-600 ${currentPage === 'help' ? 'text-blue-600' : ''}`}
                                    onClick={() => setCurrentPage('help')}
                                >
                                    Help
                                </button>
                            </nav>
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                {isLoggedIn ? (
                                    <>
                                        <p className="text-gray-700 mb-3">Welcome, User</p>
                                        <button 
                                            onClick={toggleLogin}
                                            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button 
                                            onClick={() => setCurrentPage('auth')}
                                            className="w-full text-blue-600 border border-blue-600 px-4 py-2 rounded hover:bg-blue-50 mb-2"
                                        >
                                            Sign In
                                        </button>
                                        <button 
                                            onClick={() => setCurrentPage('auth')}
                                            className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                        >
                                            Join Rentify Wheels Preferred
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </header>
            
            {renderContent()}

            {/* Footer */}
            <footer className="bg-gray-800 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-4">About Rentify Wheels</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button onClick={() => setCurrentPage('about-us')} className="hover:text-blue-400">About Us</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('careers')} className="hover:text-blue-400">Careers</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('investor-relations')} className="hover:text-blue-400">Investor Relations</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('newsroom')} className="hover:text-blue-400">Newsroom</button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Customer Service</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button onClick={() => setCurrentPage('contact-us')} className="hover:text-blue-400">Contact Us</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('faq')} className="hover:text-blue-400">FAQs</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('rental-policies')} className="hover:text-blue-400">Rental Policies</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('roadside-assistance')} className="hover:text-blue-400">Roadside Assistance</button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Business Services</h3>
                            <ul className="space-y-2">
                                <li>
                                    <button onClick={() => setCurrentPage('business-accounts')} className="hover:text-blue-400">Business Accounts</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('corporate-travel')} className="hover:text-blue-400">Corporate Travel</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('meetings-events')} className="hover:text-blue-400">Meetings & Events</button>
                                </li>
                                <li>
                                    <button onClick={() => setCurrentPage('government-travel')} className="hover:text-blue-400">Government Travel</button>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
                            <div className="flex space-x-4 mb-4">
                                <a href="#" className="hover:text-blue-400"><i className="fab fa-facebook-f text-xl"></i></a>
                                <a href="#" className="hover:text-blue-400"><i className="fab fa-twitter text-xl"></i></a>
                                <a href="#" className="hover:text-blue-400"><i className="fab fa-instagram text-xl"></i></a>
                                <a href="#" className="hover:text-blue-400"><i className="fab fa-linkedin-in text-xl"></i></a>
                            </div>
                            <div>
                                <h4 className="font-medium mb-2">Download Our App</h4>
                                <div className="flex space-x-2">
                                    <a href="#" className="bg-black text-white px-3 py-2 rounded flex items-center">
                                        <i className="fab fa-apple mr-2"></i> App Store
                                    </a>
                                    <a href="#" className="bg-black text-white px-3 py-2 rounded flex items-center">
                                        <i className="fab fa-google-play mr-2"></i> Google Play
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 mt-8 pt-8 text-sm text-gray-400">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="mb-4 md:mb-0">
                                © 2025 Rentify Wheels Rent a Car System, LLC. All rights reserved.
                            </div>
                            <div className="flex space-x-4">
                                <button onClick={() => setCurrentPage('privacy-policy')} className="hover:text-blue-400">Privacy Policy</button>
                                <button onClick={() => setCurrentPage('terms-of-use')} className="hover:text-blue-400">Terms of Use</button>
                                <button onClick={() => setCurrentPage('cookie-policy')} className="hover:text-blue-400">Cookie Policy</button>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <CustomModal
                show={showModal}
                message={modalMessage}
                onConfirm={handleCloseModal}
            />
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById('root'));