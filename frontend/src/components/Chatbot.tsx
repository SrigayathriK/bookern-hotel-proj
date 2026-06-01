import { useState, useRef, useEffect } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaRobot, FaUser } from "react-icons/fa";

type Message = { role: "user" | "assistant"; content: string };

// Smart rule-based chatbot - works without any API key
const getBotResponse = (input: string): string => {
  const msg = input.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|good morning|good evening|good afternoon|howdy|hola|namaste)/.test(msg)) {
    return "👋 Hello! Welcome to Bookern. I'm here to help you find the perfect hotel, answer booking questions, or guide you through our features. What can I help you with today?";
  }

  // How are you
  if (/how are you|how r u|how do you do/.test(msg)) {
    return "I'm doing great, thank you for asking! 😊 I'm ready to help you find your perfect stay. Are you looking to book a hotel somewhere?";
  }

  // Booking process
  if (/how.*book|how.*reserve|booking process|make.*reservation|book.*hotel/.test(msg)) {
    return "📋 Booking is simple!\n\n1. Search for your destination using the search bar\n2. Browse hotels and click 'View Details'\n3. Choose your check-in & check-out dates\n4. Click 'Book Now'\n5. Fill in your guest details\n6. Confirm — you'll get an email confirmation!\n\nNo payment needed upfront — you pay at the hotel. 😊";
  }

  // Cancel booking
  if (/cancel|cancellation|refund|cancel.*booking/.test(msg)) {
    return "❌ To cancel a booking:\n\n1. Go to 'My Bookings' in the menu\n2. Find the booking you want to cancel\n3. Click the 'Cancel' button\n\nNote: You can only cancel bookings whose check-in date hasn't started yet. Cancellation is free — no charges apply.";
  }

  // Search / find hotels
  if (/search|find.*hotel|look.*hotel|available|where.*stay/.test(msg)) {
    return "🔍 To search for hotels:\n\n1. Use the search bar at the top\n2. Enter your destination (city or country)\n3. Set your check-in and check-out dates\n4. Add number of guests\n5. Click Search!\n\nYou can also filter results by star rating, hotel type, facilities, and price.";
  }

  // Price / cost / cheap
  if (/price|cost|cheap|affordable|expensive|budget|how much/.test(msg)) {
    return "💰 We have hotels for every budget!\n\n• Budget hotels from $45/night\n• Mid-range from $100–$300/night\n• Luxury hotels from $400+/night\n\nUse the 'Max Price' filter on the search page to find hotels within your budget. The total cost is shown before you confirm your booking.";
  }

  // Best hotels / recommendations
  if (/best|recommend|top|popular|suggest|which hotel/.test(msg)) {
    return "⭐ Our most popular hotels include:\n\n🏖️ Bali Beach Resort — tropical paradise\n🗼 Grand Palace Hotel, Paris — romantic luxury\n🌊 Maldives Water Bungalows — overwater villas\n🏙️ Singapore Marina View — iconic skyline\n🗻 Alps Ski Chalet, Zermatt — winter escape\n\nBrowse all hotels at the Search page and filter by star rating to find your perfect match!";
  }

  // Family / kids
  if (/family|kids|children|child|baby|babies/.test(msg)) {
    return "👨‍👩‍👧‍👦 Great family options on Bookern:\n\n• Filter by 'Family' hotel type in search\n• Look for hotels with 'Family Rooms' facility\n• Orlando Family Fun Resort is perfect for kids!\n• Most hotels list max adult and child capacity\n\nWhen booking, you can specify the exact number of adults and children.";
  }

  // Romantic / couples / honeymoon
  if (/romantic|couple|honeymoon|anniversary|valentine/.test(msg)) {
    return "💑 Perfect romantic getaways on Bookern:\n\n🌅 Santorini Cliffside Villas — breathtaking sunsets\n🌴 Maldives Water Bungalows — overwater romance\n🗼 Grand Palace Hotel, Paris — city of love\n🌊 Bali Beach Resort — tropical paradise\n\nFilter by 'Romantic' hotel type to see all options!";
  }

  // Business travel
  if (/business|work|conference|meeting|corporate/.test(msg)) {
    return "💼 For business travellers, we recommend:\n\n• Filter by 'Business' hotel type\n• Look for 'Business Center' and 'Free WiFi' facilities\n• Manhattan Sky Suites, New York\n• Chennai Business Park Hotel\n\nAll business hotels offer high-speed internet and work-friendly amenities.";
  }

  // Register / sign up / account
  if (/register|sign up|create account|new account|join/.test(msg)) {
    return "📝 Creating an account is free and easy!\n\n1. Click 'Register' in the top menu\n2. Enter your name, email, password, city & country\n3. Click 'Create Account'\n\nOnce registered, you can book hotels, manage reservations, write reviews, and even list your own hotel!";
  }

  // Login / sign in
  if (/login|sign in|log in|forgot password/.test(msg)) {
    return "🔐 To sign in:\n\n1. Click 'Sign In' in the top menu\n2. Enter your email and password\n3. Click 'Sign In'\n\nIf you don't have an account yet, click 'Register' to create one for free.";
  }

  // Reviews / ratings
  if (/review|rating|rate|feedback|comment/.test(msg)) {
    return "⭐ To write a review:\n\n1. Go to the hotel's detail page\n2. Scroll down to 'Guest Reviews'\n3. Click '+ Write Review'\n4. Give a star rating (1–5) and write your comment\n5. Click 'Submit Review'\n\nNote: You need to be signed in to write a review. Each user can review each hotel once.";
  }

  // Add hotel / list hotel / hotel owner
  if (/add hotel|list hotel|my hotel|own hotel|host|property/.test(msg)) {
    return "🏨 Want to list your hotel on Bookern?\n\n1. Sign in or create an account\n2. Click your name in the header → 'Add Hotel'\n3. Fill in hotel details: name, location, type, price, facilities\n4. Add photos (upload or URL)\n5. Click 'Add Hotel'\n\nYour hotel will be visible to all customers immediately!";
  }

  // My bookings
  if (/my booking|booking history|past booking|upcoming|reservation/.test(msg)) {
    return "📅 To view your bookings:\n\n1. Sign in to your account\n2. Click your name in the header\n3. Select 'My Bookings'\n\nYou'll see all past and upcoming bookings with hotel details, dates, and status. You can also cancel upcoming bookings from this page.";
  }

  // Payment
  if (/pay|payment|credit card|cash|online payment|secure/.test(msg)) {
    return "💳 Payment Information:\n\nBookern uses a **pay at hotel** model — no online payment required!\n\n✅ Book online for free\n✅ No credit card needed to reserve\n✅ Pay directly at the hotel on check-in\n✅ Free cancellation before check-in date\n\nThis makes booking completely risk-free!";
  }

  // Facilities / amenities
  if (/facility|facilities|amenity|amenities|pool|wifi|spa|gym|parking|restaurant/.test(msg)) {
    return "🏊 Hotel Facilities you can filter by:\n\n• Free WiFi • Pool • Spa\n• Restaurant • Bar • Parking\n• Fitness Center • Room Service\n• Airport Shuttle • Beach Access\n• Business Center • Family Rooms\n• Pet Friendly • Laundry\n\nUse the Facilities filter on the search page to find exactly what you need!";
  }

  // Countries / destinations
  if (/destination|country|city|where|location|place|travel/.test(msg)) {
    return "🌍 Popular destinations on Bookern:\n\n🇫🇷 Paris, France\n🇯🇵 Tokyo & Kyoto, Japan\n🇺🇸 New York & Orlando, USA\n🇮🇩 Bali, Indonesia\n🇦🇪 Dubai, UAE\n🇬🇧 London, UK\n🇬🇷 Santorini, Greece\n🇸🇬 Singapore\n🇲🇻 Maldives\n🇦🇺 Sydney, Australia\n🇮🇳 Mumbai & Chennai, India\n\nSearch any destination in the search bar!";
  }

  // Check in / check out times
  if (/check.?in time|check.?out time|arrival|departure/.test(msg)) {
    return "🕐 Check-in & Check-out:\n\nStandard times vary by hotel, but typically:\n• Check-in: 2:00 PM – 3:00 PM\n• Check-out: 11:00 AM – 12:00 PM\n\nFor exact times, please contact the hotel directly after booking. Some hotels offer early check-in or late check-out on request.";
  }

  // Thank you
  if (/thank|thanks|thank you|great|awesome|helpful|perfect/.test(msg)) {
    return "You're welcome! 😊 I'm glad I could help. Feel free to ask me anything else about hotels, bookings, or the Bookern platform. Happy travels! ✈️🏨";
  }

  // Bye / goodbye
  if (/bye|goodbye|see you|later|take care/.test(msg)) {
    return "Goodbye! 👋 Have a wonderful trip! Remember, Bookern is always here when you need to find your perfect hotel. Safe travels! ✈️";
  }

  // Contact / support
  if (/contact|support|help|problem|issue|complaint/.test(msg)) {
    return "📞 Need more help?\n\n• Email: support@bookern.com\n• Phone: +1 (555) 123-4567\n\nOr browse the website:\n• Use the search bar to find hotels\n• Check 'My Bookings' for reservation issues\n• Visit hotel detail pages for property info\n\nI'm also here to help anytime — just ask!";
  }

  // What is Bookern
  if (/what is bookern|about bookern|what.*this|who are you|what can you do/.test(msg)) {
    return "🏨 About Bookern:\n\nBookern is an online hotel booking platform where you can:\n\n✅ Browse thousands of hotels worldwide\n✅ Filter by price, stars, type & facilities\n✅ Book instantly with free cancellation\n✅ Read & write hotel reviews\n✅ Manage all your reservations\n✅ List your own hotel to earn\n\nI'm Bookern's AI assistant, here to help you 24/7!";
  }

  // Default fallback
  return "I'm here to help with hotel bookings! 😊 You can ask me about:\n\n• 🔍 How to search & find hotels\n• 📋 How to make a booking\n• ❌ How to cancel a reservation\n• ⭐ Writing reviews\n• 🏨 Adding your hotel\n• 💰 Pricing & payment\n• 🌍 Popular destinations\n\nWhat would you like to know?";
};

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "👋 Hi! I'm Bookern's AI assistant. I can help you find hotels, answer booking questions, or give travel tips!\n\nWhat can I help you with today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // Simulate typing delay for natural feel
    await new Promise((res) => setTimeout(res, 600 + Math.random() * 400));

    const reply = getBotResponse(text);
    setMessages([...newMessages, { role: "assistant", content: reply }]);
    setLoading(false);
  };

  const quickQuestions = [
    "How do I book a hotel?",
    "Can I cancel my booking?",
    "Best romantic hotels?",
    "What payment methods?",
  ];

  const formatMessage = (text: string) => {
    return text.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    ));
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        title="Chat with AI Assistant"
      >
        {open ? (
          <FaTimes className="text-xl" />
        ) : (
          <>
            <FaComments className="text-xl" />
            <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-pulse">
              AI
            </span>
          </>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          style={{ height: "500px", animation: "slideUp 0.3s ease-out" }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3 flex items-center gap-3 flex-shrink-0">
            <div className="bg-blue-500 p-2 rounded-full">
              <FaRobot className="text-white text-sm" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Bookern Assistant</p>
              <p className="text-blue-200 text-xs">Smart hotel booking helper</p>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-200 text-xs">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs ${
                    msg.role === "user" ? "bg-blue-600" : "bg-white border border-gray-200 shadow-sm"
                  }`}
                >
                  {msg.role === "user" ? (
                    <FaUser className="text-white text-xs" />
                  ) : (
                    <FaRobot className="text-blue-600 text-xs" />
                  )}
                </div>
                <div
                  className={`max-w-[78%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white rounded-tr-sm"
                      : "bg-white text-gray-800 rounded-tl-sm shadow-sm border border-gray-100"
                  }`}
                >
                  {formatMessage(msg.content)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 items-center">
                <div className="w-7 h-7 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center">
                  <FaRobot className="text-blue-600 text-xs" />
                </div>
                <div className="bg-white px-4 py-2.5 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100">
                  <div className="flex gap-1 items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Questions — only on first message */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex-shrink-0">
              <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => setInput(q)}
                    className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full hover:bg-blue-100 transition-colors border border-blue-100 font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-200 p-3 flex gap-2 bg-white flex-shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask me anything..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors flex-shrink-0 shadow-md"
            >
              <FaPaperPlane className="text-xs" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
