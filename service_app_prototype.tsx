import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Star, User, Settings, CreditCard, Bell, Search, Filter, Zap, MessageCircle, Phone, Shield, Check, ChevronRight, Calendar, Camera, Upload, Award, TrendingUp, AlertTriangle, CheckCircle, XCircle, Euro, Navigation, Home, BarChart3, MessageSquare, UserCheck, Wallet, Gift } from 'lucide-react';

const ServiceConnect = () => {
  const [userType, setUserType] = useState('client');
  const [currentView, setCurrentView] = useState('home');
  const [selectedService, setSelectedService] = useState(null);
  const [isUrgentMode, setIsUrgentMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showKYC, setShowKYC] = useState(false);
  const [kycStep, setKycStep] = useState(1);
  const [providerOnline, setProviderOnline] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const services = [
    {
      id: 1,
      name: 'Menage complet',
      category: 'cleaning',
      provider: 'Marie L.',
      avatar: 'ML',
      rating: 4.8,
      reviews: 127,
      price: 25,
      distance: '0.5 km',
      urgent: true,
      verified: true,
      cesu: true,
      premium: true,
      responseTime: '< 5 min',
      availability: 'Disponible maintenant',
      completedJobs: 340
    },
    {
      id: 2,
      name: 'Reparation plomberie',
      category: 'repair',
      provider: 'Pierre M.',
      avatar: 'PM',
      rating: 4.9,
      reviews: 89,
      price: 45,
      distance: '1.2 km',
      urgent: false,
      verified: true,
      cesu: false,
      premium: false,
      responseTime: '< 15 min',
      availability: 'Disponible demain',
      completedJobs: 156
    },
    {
      id: 3,
      name: 'Coiffure a domicile',
      category: 'beauty',
      provider: 'Sarah K.',
      avatar: 'SK',
      rating: 4.7,
      reviews: 203,
      price: 35,
      distance: '0.8 km',
      urgent: true,
      verified: true,
      cesu: true,
      premium: true,
      responseTime: '< 10 min',
      availability: 'Disponible maintenant',
      completedJobs: 421
    }
  ];

  const categories = [
    { id: 'all', name: 'Tous', icon: '🏠' },
    { id: 'cleaning', name: 'Menage', icon: '🧹' },
    { id: 'repair', name: 'Bricolage', icon: '🔧' },
    { id: 'beauty', name: 'Beaute', icon: '💇' },
    { id: 'garden', name: 'Jardinage', icon: '🌱' }
  ];

  const pendingRequests = [
    { id: 1, service: 'Menage complet', client: 'Anna M.', urgent: true, price: 50, duration: '2h', distance: '0.5 km', time: '2 min', status: 'pending' },
    { id: 2, service: 'Coiffure', client: 'Julie R.', urgent: false, price: 45, duration: '1h30', distance: '1.2 km', time: '15 min', status: 'pending' }
  ];

  const chatMessages = [
    { id: 1, from: 'client', message: 'Bonjour, etes-vous disponible pour un menage urgent ?', time: '14:32' },
    { id: 2, from: 'provider', message: 'Bonjour ! Oui, je peux etre chez vous dans 30 minutes.', time: '14:33' },
    { id: 3, from: 'client', message: 'Appartement 3 pieces, surtout cuisine et salle de bain', time: '14:34' }
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (userType === 'provider' && providerOnline) {
        setNotifications(prev => [...prev, {
          id: Date.now(),
          type: 'urgent',
          message: 'Nouvelle demande urgente a 0.5km',
          time: new Date().toLocaleTimeString()
        }]);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [userType, providerOnline]);

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         service.provider.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUrgent = !isUrgentMode || service.urgent;
    return matchesCategory && matchesSearch && matchesUrgent;
  });

  const KYCModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-semibold mb-4">Verification d'identite - Etape {kycStep}/3</h2>
        
        {kycStep === 1 && (
          <div>
            <p className="text-gray-600 mb-4">Pour votre securite, nous devons verifier votre identite.</p>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Camera className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Photo de votre piece d'identite</p>
              </div>
              <button
                onClick={() => setKycStep(2)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium"
              >
                Photo prise
              </button>
            </div>
          </div>
        )}

        {kycStep === 2 && (
          <div>
            <p className="text-gray-600 mb-4">Prenez un selfie avec votre piece d'identite.</p>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <User className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Selfie avec piece d'identite</p>
              </div>
              <button
                onClick={() => setKycStep(3)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium"
              >
                Selfie pris
              </button>
            </div>
          </div>
        )}

        {kycStep === 3 && (
          <div>
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Verification reussie !</h3>
              <p className="text-gray-600 mb-6">Votre profil est maintenant verifie.</p>
              <button
                onClick={() => setShowKYC(false)}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-medium"
              >
                Commencer a travailler
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const ChatView = () => (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white shadow-sm px-4 py-3 flex items-center space-x-3">
        <button onClick={() => setActiveChat(null)} className="text-blue-600">←</button>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">ML</span>
          </div>
          <div>
            <div className="font-medium">Marie L.</div>
            <div className="text-sm text-gray-500">En ligne</div>
          </div>
        </div>
      </div>
      
      <div className="flex-1 p-4 space-y-4">
        {chatMessages.map(msg => (
          <div key={msg.id} className={`flex ${msg.from === 'client' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs px-4 py-2 rounded-lg ${
              msg.from === 'client' ? 'bg-blue-600 text-white' : 'bg-white text-gray-800'
            }`}>
              <p className="text-sm">{msg.message}</p>
              <p className={`text-xs mt-1 ${msg.from === 'client' ? 'text-blue-100' : 'text-gray-500'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-white border-t p-4">
        <div className="flex space-x-2">
          <input 
            type="text" 
            placeholder="Tapez votre message..."
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2"
          />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">Envoyer</button>
        </div>
      </div>
    </div>
  );

  const PaymentView = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm px-4 py-3 flex items-center space-x-3">
        <button onClick={() => setShowPayment(false)} className="text-blue-600">←</button>
        <span className="font-semibold">Paiement securise</span>
      </div>
      
      <div className="p-4">
        <div className="bg-white rounded-lg p-6 mb-4">
          <h3 className="font-semibold mb-4">Recapitulatif</h3>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span>Menage complet (2h)</span>
              <span>50€</span>
            </div>
            <div className="flex justify-between">
              <span>Frais urgence</span>
              <span>5€</span>
            </div>
            <div className="flex justify-between">
              <span>Frais service</span>
              <span>3€</span>
            </div>
            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>58€</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Numero de carte</label>
              <input type="text" placeholder="1234 5678 9012 3456" className="w-full border border-gray-200 rounded-lg px-4 py-3" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiration</label>
                <input type="text" placeholder="MM/AA" className="w-full border border-gray-200 rounded-lg px-4 py-3" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input type="text" placeholder="123" className="w-full border border-gray-200 rounded-lg px-4 py-3" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm text-green-700 font-medium">Paiement 100% securise</span>
          </div>
          <p className="text-xs text-green-600 mt-1">Fonds bloques jusqu'a la fin de la prestation</p>
        </div>
        
        <button 
          onClick={() => {setShowPayment(false); setBookingConfirmed(true);}}
          className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold"
        >
          Payer 58€
        </button>
      </div>
    </div>
  );

  const ClientView = () => {
    if (activeChat) return <ChatView />;
    if (showPayment) return <PaymentView />;
    
    if (bookingConfirmed) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-8 text-center max-w-sm">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Reservation confirmee !</h2>
            <p className="text-gray-600 mb-6">Marie sera chez vous dans 25 minutes.</p>
            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium">
                Suivre en temps reel
              </button>
              <button 
                onClick={() => setActiveChat(true)}
                className="w-full border border-gray-200 py-3 rounded-lg font-medium"
              >
                Contacter Marie
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-white shadow-sm px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">SC</span>
              </div>
              <span className="font-semibold text-gray-800">ServiceConnect</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Bell className="w-5 h-5 text-gray-600" />
                {notifications.length > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                )}
              </div>
              <button 
                onClick={() => setUserType('provider')}
                className="text-sm text-blue-600 font-medium"
              >
                Mode Prestataire
              </button>
            </div>
          </div>
        </div>

        {currentView === 'home' && (
          <>
            <div className="px-4 py-4 bg-white">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-gray-600">Paris 11eme</span>
                </div>
                <button
                  onClick={() => setIsUrgentMode(!isUrgentMode)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium ${
                    isUrgentMode 
                      ? 'bg-red-100 text-red-700 border-2 border-red-200' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>Urgent</span>
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="px-4 py-2 bg-white border-b">
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
                      selectedCategory === category.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="px-4 py-4 space-y-4">
              {filteredServices.map(service => (
                <div key={service.id} className="bg-white rounded-lg shadow-sm border p-4">
                  {service.premium && (
                    <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-bl-lg text-xs font-bold">
                      PREMIUM
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-800">{service.name}</h3>
                        {service.urgent && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                            URGENT
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">{service.avatar}</span>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-800">{service.provider}</span>
                            {service.verified && <Shield className="w-4 h-4 text-green-500" />}
                          </div>
                          <div className="flex items-center space-x-3 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500" />
                              <span>{service.rating} ({service.reviews})</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{service.distance}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{service.responseTime}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="text-right ml-4">
                      <div className="font-bold text-xl text-gray-800">{service.price}€/h</div>
                      {service.cesu && <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">CESU</span>}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => {setSelectedService(service); setCurrentView('booking');}}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium"
                    >
                      Reserver
                    </button>
                    <button 
                      onClick={() => setActiveChat(true)}
                      className="p-2 border border-gray-200 rounded-lg"
                    >
                      <MessageCircle className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {currentView === 'booking' && selectedService && (
          <div className="px-4 py-6 pb-20">
            <div className="mb-4">
              <button 
                onClick={() => setCurrentView('home')}
                className="text-blue-600 text-sm font-medium"
              >
                ← Retour
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4">Reservation - {selectedService.name}</h2>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{selectedService.avatar}</span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">{selectedService.provider}</span>
                      {selectedService.verified && <Shield className="w-4 h-4 text-green-500" />}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{selectedService.rating} • {selectedService.reviews} avis</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium mb-3">Quand ?</h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button className="border-2 border-blue-500 bg-blue-50 text-blue-700 py-3 px-4 rounded-lg font-medium">
                    Maintenant
                  </button>
                  <button className="border border-gray-200 py-3 px-4 rounded-lg">
                    Planifier
                  </button>
                </div>
              </div>

              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total</span>
                  <span>{selectedService.price * 2}€</span>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => setShowPayment(true)}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg"
                >
                  Confirmer et payer
                </button>
                <button 
                  onClick={() => setActiveChat(true)}
                  className="w-full border-2 border-gray-200 py-3 rounded-lg font-medium"
                >
                  Contacter avant de reserver
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t max-w-md mx-auto">
          <div className="flex">
            <button className="flex-1 py-3 flex flex-col items-center space-y-1 text-blue-600">
              <Home className="w-5 h-5" />
              <span className="text-xs">Accueil</span>
            </button>
            <button className="flex-1 py-3 flex flex-col items-center space-y-1 text-gray-400">
              <Search className="w-5 h-5" />
              <span className="text-xs">Recherche</span>
            </button>
            <button className="flex-1 py-3 flex flex-col items-center space-y-1 text-gray-400">
              <Calendar className="w-5 h-5" />
              <span className="text-xs">Planning</span>
            </button>
            <button className="flex-1 py-3 flex flex-col items-center space-y-1 text-gray-400">
              <MessageSquare className="w-5 h-5" />
              <span className="text-xs">Messages</span>
            </button>
            <button className="flex-1 py-3 flex flex-col items-center space-y-1 text-gray-400">
              <User className="w-5 h-5" />
              <span className="text-xs">Profil</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ProviderView = () => {
    if (showKYC) return <KYCModal />;
    if (activeChat) return <ChatView />;
    
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="bg-white shadow-sm px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">SC</span>
              </div>
              <span className="font-semibold text-gray-800">Mode Prestataire</span>
            </div>
            <button 
              onClick={() => setUserType('client')}
              className="text-sm text-blue-600 font-medium"
            >
              Mode Client
            </button>
          </div>
        </div>

        <div className="bg-white px-4 py-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-800">Disponibilite</h2>
              <p className="text-sm text-gray-600">Activez pour recevoir des demandes</p>
            </div>
            <button
              onClick={() => setProviderOnline(!providerOnline)}
              className={`w-14 h-7 rounded-full p-1 ${providerOnline ? 'bg-green-500' : 'bg-gray-300'}`}
            >
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${providerOnline ? 'translate-x-7' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white mb-6">
            <h3 className="font-medium mb-4">Vos gains</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold">847€</div>
                <div className="text-sm text-blue-100">Ce mois</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">156€</div>
                <div className="text-sm text-blue-100">Cette semaine</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">23€</div>
                <div className="text-sm text-blue-100">Aujourd'hui</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-800">4.8</div>
              <div className="text-sm text-gray-600">Note moyenne</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-gray-800">98%</div>
              <div className="text-sm text-gray-600">Taux acceptation</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-6">
            <h