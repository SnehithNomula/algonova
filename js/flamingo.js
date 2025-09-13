// Flamingo AI Assistant
class FlamingoAssistant {
    constructor() {
        this.isListening = false;
        this.recognition = null;
        this.conversationHistory = [];
        this.knowledgeBase = this.initializeKnowledgeBase();
        
        this.init();
    }

    init() {
        this.setupVoiceRecognition();
        this.setupEventListeners();
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.handleVoiceInput(transcript);
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.showNotification('Voice recognition error. Please try again.', 'error');
            };
        }
    }

    setupEventListeners() {
        // Voice input button
        const voiceBtn = document.getElementById('voice-input-btn');
        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => {
                this.toggleVoiceInput();
            });
        }

        // Text input
        const textInput = document.getElementById('flamingo-input');
        if (textInput) {
            textInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleTextInput(textInput.value);
                    textInput.value = '';
                }
            });
        }

        // Send button
        const sendBtn = document.getElementById('send-message');
        if (sendBtn) {
            sendBtn.addEventListener('click', () => {
                const input = document.getElementById('flamingo-input');
                this.handleTextInput(input.value);
                input.value = '';
            });
        }
    }

    toggleVoiceInput() {
        if (!this.recognition) {
            this.showNotification('Voice recognition not supported in this browser.', 'error');
            return;
        }

        if (this.isListening) {
            this.recognition.stop();
            this.isListening = false;
            this.updateVoiceButton(false);
        } else {
            this.recognition.start();
            this.isListening = true;
            this.updateVoiceButton(true);
        }
    }

    updateVoiceButton(isListening) {
        const voiceBtn = document.getElementById('voice-input-btn');
        if (voiceBtn) {
            const icon = voiceBtn.querySelector('i');
            if (isListening) {
                icon.className = 'fas fa-stop-circle';
                voiceBtn.style.background = 'var(--accent-red)';
            } else {
                icon.className = 'fas fa-microphone';
                voiceBtn.style.background = 'var(--primary-green)';
            }
        }
    }

    handleVoiceInput(transcript) {
        this.isListening = false;
        this.updateVoiceButton(false);
        
        // Add user message
        this.addMessage(transcript, 'user');
        
        // Process the input
        this.processInput(transcript);
    }

    handleTextInput(text) {
        if (!text.trim()) return;
        
        // Add user message
        this.addMessage(text, 'user');
        
        // Process the input
        this.processInput(text);
    }

    processInput(input) {
        const response = this.generateResponse(input);
        
        // Simulate typing delay
        setTimeout(() => {
            this.addMessage(response, 'flamingo');
        }, 1000);
    }

    generateResponse(input) {
        const lowerInput = input.toLowerCase();
        
        // Check for specific keywords and provide contextual responses
        if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
            return this.getGreeting();
        }
        
        if (lowerInput.includes('help')) {
            return this.getHelpMessage();
        }
        
        if (lowerInput.includes('algae') && lowerInput.includes('grow')) {
            return this.getGrowingTips();
        }
        
        if (lowerInput.includes('harvest')) {
            return this.getHarvestingAdvice();
        }
        
        if (lowerInput.includes('problem') || lowerInput.includes('issue')) {
            return this.getTroubleshootingHelp();
        }
        
        if (lowerInput.includes('price') || lowerInput.includes('cost')) {
            return this.getPricingInfo();
        }
        
        if (lowerInput.includes('weather')) {
            return this.getWeatherAdvice();
        }
        
        if (lowerInput.includes('nutrients') || lowerInput.includes('feeding')) {
            return this.getNutrientAdvice();
        }
        
        if (lowerInput.includes('contamination')) {
            return this.getContaminationHelp();
        }
        
        if (lowerInput.includes('equipment') || lowerInput.includes('kit')) {
            return this.getEquipmentAdvice();
        }
        
        if (lowerInput.includes('co2') || lowerInput.includes('carbon')) {
            return this.getEnvironmentalImpact();
        }
        
        if (lowerInput.includes('market') || lowerInput.includes('sell')) {
            return this.getMarketInfo();
        }
        
        // Default response
        return this.getDefaultResponse();
    }

    getGreeting() {
        const greetings = [
            "Hello! I'm Flamingo, your AI assistant for algae farming. How can I help you today?",
            "Hi there! I'm here to help you with all your algae farming questions. What would you like to know?",
            "Welcome! I'm Flamingo, your personal algae farming guide. What can I assist you with?"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    getHelpMessage() {
        return `I can help you with:
        
🌱 **Growing Tips**: Best practices for algae cultivation
🌾 **Harvesting**: When and how to harvest your algae
🔧 **Troubleshooting**: Solving common problems
💰 **Pricing**: Market rates and selling advice
🌤️ **Weather**: How weather affects your algae
🧪 **Nutrients**: Feeding and nutrition guidance
🛠️ **Equipment**: Kit recommendations and maintenance
🌍 **Environmental Impact**: CO₂ capture and sustainability
📈 **Market Info**: Selling and trading opportunities

Just ask me anything about algae farming!`;
    }

    getGrowingTips() {
        return `Here are some essential algae growing tips:

**🌡️ Temperature Control**
- Maintain 20-30°C for optimal growth
- Use heaters in cold weather
- Provide shade during hot summers

**💡 Light Requirements**
- 12-16 hours of light daily
- Avoid direct sunlight (use diffused light)
- LED grow lights work great

**💧 Water Quality**
- pH between 7.0-8.5
- Clean, filtered water
- Regular water changes

**🌿 Nutrients**
- Add liquid nutrients weekly
- Monitor nitrogen and phosphorus levels
- Avoid overfeeding

**🔄 Circulation**
- Gentle water movement
- Prevents stagnation
- Promotes even growth

Would you like more specific advice on any of these topics?`;
    }

    getHarvestingAdvice() {
        return `**Harvesting Your Algae - Step by Step:**

**⏰ Timing**
- Harvest when algae reaches 70-80% density
- Best time: Early morning or late evening
- Avoid harvesting during peak growth hours

**🔧 Method**
1. Turn off circulation system
2. Let algae settle for 30 minutes
3. Use fine mesh net to collect
4. Rinse with clean water
5. Store in cool, dry place

**📊 Yield Optimization**
- Regular harvesting promotes new growth
- Don't wait too long between harvests
- Keep detailed records of yields

**💾 Storage**
- Refrigerate fresh algae (2-3 days)
- Dry for longer storage
- Freeze for extended preservation

Need help with any specific harvesting technique?`;
    }

    getTroubleshootingHelp() {
        return `**Common Algae Farming Problems & Solutions:**

**🌊 Cloudy Water**
- Check water quality
- Reduce feeding
- Increase water changes

**🟡 Yellow/Brown Algae**
- Too much light exposure
- Nutrient imbalance
- Check pH levels

**🐌 Slow Growth**
- Insufficient nutrients
- Poor water circulation
- Temperature too low

**🦠 Contamination**
- Sterilize equipment
- Use clean water source
- Isolate affected tanks

**💀 Algae Death**
- Check water parameters
- Review feeding schedule
- Ensure proper lighting

**🔧 Quick Fixes**
- Test water quality daily
- Maintain consistent conditions
- Keep detailed logs

What specific problem are you experiencing?`;
    }

    getPricingInfo() {
        return `**Current Algae Market Prices (per kg):**

**💰 Fresh Algae**
- Basic quality: ₹50-80/kg
- Premium quality: ₹80-120/kg
- Organic certified: ₹120-150/kg

**📈 Factors Affecting Price**
- Quality and purity
- Market demand
- Seasonal variations
- Buyer location

**💡 Maximizing Value**
- Maintain high quality
- Build buyer relationships
- Consider value-added products
- Track market trends

**🏪 Selling Options**
- Direct to buyers
- Collection hubs
- Online platforms
- Local markets

**📊 Market Trends**
- Growing demand for sustainable products
- Increasing CO₂ credit value
- Premium for organic certification

Want to know about specific buyers in your area?`;
    }

    getWeatherAdvice() {
        return `**Weather Impact on Algae Farming:**

**☀️ Hot Weather (30°C+)**
- Increase shading
- More frequent water changes
- Monitor for overheating
- Consider cooling systems

**❄️ Cold Weather (Below 20°C)**
- Use heaters or warm water
- Reduce feeding frequency
- Protect from frost
- Consider indoor growing

**🌧️ Rainy Season**
- Cover outdoor tanks
- Monitor water quality
- Prevent contamination
- Adjust feeding schedule

**🌪️ Storms**
- Secure equipment
- Protect from debris
- Have backup power
- Emergency harvesting

**📱 Weather Monitoring**
- Use weather apps
- Set up alerts
- Plan ahead
- Keep emergency supplies

**🛡️ Protection Tips**
- Build weather-resistant setup
- Have backup plans
- Monitor forecasts daily
- Join farmer networks

Need specific advice for your local weather conditions?`;
    }

    getNutrientAdvice() {
        return `**Algae Nutrition Guide:**

**🧪 Essential Nutrients**
- **Nitrogen (N)**: Primary growth nutrient
- **Phosphorus (P)**: Energy metabolism
- **Potassium (K)**: Water regulation
- **Trace elements**: Iron, zinc, manganese

**📊 Feeding Schedule**
- **Week 1-2**: Light feeding (50% strength)
- **Week 3-4**: Full strength
- **Harvest week**: Reduce feeding
- **Recovery**: Resume light feeding

**💧 Nutrient Solutions**
- Use commercial algae nutrients
- Follow manufacturer instructions
- Test water before adding
- Mix thoroughly

**⚠️ Common Mistakes**
- Overfeeding (causes contamination)
- Underfeeding (stunts growth)
- Wrong nutrient ratios
- Poor mixing

**🔬 Monitoring**
- Test water weekly
- Watch for color changes
- Monitor growth rate
- Adjust as needed

**📈 Signs of Good Nutrition**
- Healthy green color
- Steady growth rate
- No contamination
- Good harvest yields

What specific nutrient issues are you facing?`;
    }

    getContaminationHelp() {
        return `**Preventing & Treating Contamination:**

**🦠 Common Contaminants**
- Bacteria and viruses
- Other algae species
- Protozoa and fungi
- Chemical pollutants

**🛡️ Prevention**
- Use clean water sources
- Sterilize all equipment
- Maintain proper pH
- Avoid overfeeding

**🔍 Early Detection**
- Cloudy water appearance
- Unusual colors or smells
- Slow growth rates
- Algae clumping

**⚡ Quick Response**
1. Isolate affected tanks
2. Stop feeding immediately
3. Increase water changes
4. Test water parameters

**🧼 Cleaning Protocol**
- Empty and scrub tanks
- Use bleach solution (1:10 ratio)
- Rinse thoroughly
- Restart with clean water

**💊 Treatment Options**
- UV sterilization
- Chemical treatments
- Biological controls
- Complete restart

**📋 Prevention Checklist**
- ✅ Clean water source
- ✅ Sterilized equipment
- ✅ Proper pH levels
- ✅ Controlled feeding
- ✅ Regular monitoring

Need help with a specific contamination issue?`;
    }

    getEquipmentAdvice() {
        return `**Essential Algae Farming Equipment:**

**🏠 Starter Kit (₹4,500)**
- Basic photobioreactor
- Air pump and diffuser
- Water testing kit
- Starter algae culture
- Nutrient solution

**🔬 Advanced Kit (₹12,000)**
- Larger bioreactor
- Automated sensors
- Smart controller
- pH and temperature monitoring
- Advanced filtration

**⚙️ Commercial System (₹50,000)**
- Multiple bioreactors
- Automated harvester
- AI management dashboard
- Industrial filtration
- Climate control

**🛠️ Additional Equipment**
- Water quality testers
- Harvesting nets
- Storage containers
- Backup power supply
- Weather protection

**💡 Choosing the Right Kit**
- Consider your space
- Budget constraints
- Experience level
- Production goals

**🔧 Maintenance Tips**
- Clean regularly
- Check connections
- Replace filters
- Monitor performance
- Keep spare parts

**📞 Support**
- 24/7 technical support
- Online tutorials
- Community forums
- Expert consultations

Which equipment are you considering?`;
    }

    getEnvironmentalImpact() {
        return `**Environmental Impact of Algae Farming:**

**🌍 CO₂ Capture**
- Algae absorb CO₂ during photosynthesis
- 1 kg algae = ~1.8 kg CO₂ captured
- Significant carbon sequestration potential
- Contributes to climate goals

**🌱 Air Quality**
- Produces oxygen during growth
- Filters air pollutants
- Reduces greenhouse gases
- Improves local air quality

**💧 Water Benefits**
- Uses less water than traditional crops
- Can clean contaminated water
- Recycles nutrients
- Sustainable water use

**🔄 Circular Economy**
- Waste becomes nutrients
- Closed-loop systems
- Minimal environmental footprint
- Sustainable production

**📊 Your Impact**
- Track your CO₂ savings
- Earn environmental credits
- Contribute to sustainability
- Join green initiatives

**🏆 Recognition**
- Environmental certificates
- Carbon credit trading
- Green business status
- Community recognition

**📈 Future Benefits**
- Growing carbon markets
- Government incentives
- Corporate partnerships
- Sustainable development

Want to calculate your environmental impact?`;
    }

    getMarketInfo() {
        return `**Algae Market Opportunities:**

**🏪 Local Markets**
- Direct sales to restaurants
- Health food stores
- Farmers markets
- Community partnerships

**🏭 Industrial Buyers**
- Pharmaceutical companies
- Food manufacturers
- Biofuel producers
- Cosmetic companies

**🌐 Online Platforms**
- E-commerce websites
- B2B marketplaces
- Social media selling
- Mobile apps

**💰 Pricing Strategies**
- Quality-based pricing
- Volume discounts
- Seasonal adjustments
- Premium positioning

**📈 Market Trends**
- Growing health awareness
- Sustainable product demand
- Plant-based alternatives
- Functional foods

**🤝 Building Relationships**
- Regular communication
- Quality consistency
- Reliable delivery
- Customer feedback

**📊 Market Research**
- Study local demand
- Analyze competitors
- Track price trends
- Identify opportunities

**🎯 Target Customers**
- Health-conscious consumers
- Eco-friendly businesses
- Research institutions
- Food manufacturers

Need help finding buyers in your area?`;
    }

    getDefaultResponse() {
        const responses = [
            "That's an interesting question! Let me help you find the best answer for your algae farming needs.",
            "I'm here to help you succeed in algae farming. Could you be more specific about what you'd like to know?",
            "Great question! Based on your farming profile, I can provide personalized advice. What specific aspect interests you?",
            "I'd love to help you with that! Algae farming has many facets - growing, harvesting, selling, or troubleshooting?",
            "That's a common concern among algae farmers. Let me share some insights that might help you.",
            "I understand your question. Let me provide some guidance based on best practices in algae farming."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    addMessage(message, sender) {
        const messagesContainer = document.getElementById('flamingo-messages');
        if (!messagesContainer) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = sender === 'user' ? 'fas fa-user' : 'fas fa-robot';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="${avatar}"></i>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Store in conversation history
        this.conversationHistory.push({
            sender,
            message,
            timestamp: new Date().toISOString()
        });
    }

    initializeKnowledgeBase() {
        return {
            greetings: [
                "Hello! I'm Flamingo, your AI assistant for algae farming.",
                "Hi there! I'm here to help you with all your algae farming questions.",
                "Welcome! I'm Flamingo, your personal algae farming guide."
            ],
            topics: {
                growing: "I can help you with growing tips, optimal conditions, and best practices.",
                harvesting: "I can guide you through harvesting techniques and timing.",
                troubleshooting: "I can help diagnose and solve common algae farming problems.",
                equipment: "I can recommend equipment and kits based on your needs.",
                market: "I can provide market information and selling advice."
            }
        };
    }

    showNotification(message, type) {
        if (window.app && window.app.showNotification) {
            window.app.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }
}

// Initialize Flamingo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.flamingo = new FlamingoAssistant();
});


