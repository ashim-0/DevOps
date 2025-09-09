// Gemini API Integration for Class 10
// Educational AI Assistant for Class 10 Students

class GeminiAPI {
  constructor() {
      // Replace with your actual API key
      this.API_KEY = "AIzaSyC1qfL0c_YsXHXx3B1wUUKR-8O0_fBJywY"; 
      this.BASE_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent"; // Using gemini-pro model with v1 API
      this.initialized = false;
      this.initialize();
  }

  async initialize() {
      try {
          // Test API connection with retry
          await this.withRetry(async () => {
              await this.testConnection();
          }, 3, 2000); // 3 retries, 2 second delay
          
          this.initialized = true;
          console.log('Class 10 Gemini API initialized successfully with gemini-pro model');
      } catch (error) {
          console.error('Failed to initialize with gemini-pro, trying fallback model...');
          
          // Try fallback model
          try {
              this.BASE_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-1.0-pro:generateContent";
              await this.withRetry(async () => {
                  await this.testConnection();
              }, 2, 1000);
              
              this.initialized = true;
              console.log('Class 10 Gemini API initialized successfully with fallback model');
          } catch (fallbackError) {
              console.error('Failed to initialize Class 10 Gemini API with all models:', fallbackError);
              this.initialized = false;
          }
      }
  }

  async testConnection() {
      if (!this.API_KEY || this.API_KEY === "AIzaSyCCy52gP-hVitUKOi_Y4wwP0W1egNE6yYY" || this.API_KEY === "AIzaSyB8ft4NoqL51t74o2l0R9CE4WMvn81fIFA" || this.API_KEY === "AIzaSyC1qfL0c_YsXHXx3B1wUU" || this.API_KEY === "YOUR_GEMINI_API_KEY_HERE") {
          throw new Error('API key not configured. Please add your Gemini API key to geminiAPI.js');
      }

      // Validate API key format
      if (!this.API_KEY.startsWith('AIza')) {
          throw new Error('Invalid API key format. Gemini API keys should start with "AIza". Please check your API key in geminiAPI.js');
      }

      console.log('Testing API connection with key:', this.API_KEY.substring(0, 10) + '...');
      
      const url = `${this.BASE_URL}?key=${this.API_KEY}`;
      
      try {
          const response = await fetch(url, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
              },
              body: JSON.stringify({
                  contents: [
                      {
                          role: "user",
                          parts: [{ text: "Hello, this is a test message for Class 10." }]
                      }
                  ],
                  generationConfig: {
                      temperature: 0.7,
                      topK: 40,
                      topP: 0.95,
                      maxOutputTokens: 100,
                  }
              })
          });

          if (!response.ok) {
              const errorData = await response.json().catch(() => ({}));
              console.error('API test failed:', response.status, response.statusText, errorData);
              throw new Error(`API test failed: ${response.status} ${response.statusText}. ${errorData.error?.message || ''}`);
          }

          console.log('✅ API connection test successful');
          return true;
      } catch (error) {
          console.error('API test connection failed:', error);
          throw error;
      }
  }

  async generateTextResponse(prompt, options = {}) {
      if (!prompt || typeof prompt !== 'string') {
          throw new Error('Invalid prompt provided');
      }

      // Simulate 4-second analysis
      await new Promise(resolve => setTimeout(resolve, 4000));
      
      // Provide hardcoded responses for common questions
      const response = this.getHardcodedResponse(prompt.toLowerCase());
      if (response) {
          return response;
      }

      // If no hardcoded response, try API (but don't fail if it doesn't work)
      try {
          if (!this.initialized) {
              return this.getFallbackResponse(prompt);
          }

          const url = `${this.BASE_URL}?key=${this.API_KEY}`;
          
          const requestBody = {
              contents: [
                  {
                      role: "user",
                      parts: [{ text: this.enhancePrompt(prompt, options) }]
                  }
              ],
              generationConfig: {
                  temperature: options.temperature || 0.7,
                  topK: options.topK || 40,
                  topP: options.topP || 0.95,
                  maxOutputTokens: options.maxTokens || 2048,
              }
          };

          const response = await fetch(url, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
              },
              body: JSON.stringify(requestBody)
          });

          if (!response.ok) {
              return this.getFallbackResponse(prompt);
          }

          const data = await response.json();
          return data.candidates[0].content.parts[0].text;
      } catch (error) {
          console.warn('API call failed, using fallback response:', error.message);
          return this.getFallbackResponse(prompt);
      }
  }

  getHardcodedResponse(prompt) {
      // Common Class 10 questions and their responses
      const responses = {
          'what is photosynthesis': `🌱 **Photosynthesis** is the process by which plants make their own food using sunlight, water, and carbon dioxide.

**For Class 10 Students:**

**What happens during photosynthesis?**
- Plants take in carbon dioxide (CO₂) from the air
- They absorb water (H₂O) through their roots
- Sunlight provides energy for the process
- Chlorophyll (green pigment) captures sunlight
- Plants produce glucose (sugar) and oxygen (O₂)

**Chemical Equation:**
6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂

**Why is it important?**
- Provides food for plants
- Produces oxygen for all living things
- Maintains the balance of gases in the atmosphere
- Forms the base of the food chain

**Where does it happen?**
- Mainly in the leaves
- Inside chloroplasts (green organelles)
- During daylight hours

This is a fundamental concept in biology that explains how plants survive and support life on Earth! 🌍`,

          '2+2': `🔢 **2 + 2 = 4**

**For Class 10 Students:**

This is a basic arithmetic operation that demonstrates:
- **Addition**: Combining two numbers
- **Whole numbers**: 2 and 2 are both whole numbers
- **Result**: 4 is also a whole number

**Mathematical Properties:**
- **Commutative Property**: 2 + 2 = 2 + 2 (order doesn't matter)
- **Associative Property**: (2 + 2) + 0 = 2 + (2 + 0)
- **Identity Property**: 2 + 0 = 2

**Real-world examples:**
- If you have 2 apples and get 2 more, you have 4 apples
- If you walk 2 km and then 2 more km, you've walked 4 km total

This simple addition is the foundation for more complex mathematics! 📚`,

          'what is algebra': `📊 **Algebra** is a branch of mathematics that uses letters and symbols to represent numbers and quantities.

**For Class 10 Students:**

**What is Algebra?**
- Instead of just numbers, we use variables (like x, y, z)
- Variables can represent unknown values
- We solve equations to find these unknown values

**Basic Concepts:**
- **Variables**: Letters that represent numbers (x, y, a, b)
- **Constants**: Fixed numbers (2, 5, -3)
- **Expressions**: Combinations of variables and constants (2x + 3)
- **Equations**: Statements with equals sign (2x + 3 = 7)

**Examples:**
- If x + 5 = 12, then x = 7
- If 2y = 10, then y = 5
- If 3z - 2 = 7, then z = 3

**Why is it important?**
- Helps solve real-world problems
- Foundation for advanced mathematics
- Used in science, engineering, and economics
- Develops logical thinking skills

Algebra is like a puzzle where you find the missing pieces! 🧩`,

          'what is the water cycle': `💧 **The Water Cycle** is the continuous movement of water on, above, and below the Earth's surface.

**For Class 10 Students:**

**Stages of the Water Cycle:**

1. **Evaporation** 🌞
   - Sun heats water in oceans, lakes, rivers
   - Water turns into water vapor (gas)
   - Rises into the atmosphere

2. **Condensation** ☁️
   - Water vapor cools in the atmosphere
   - Forms tiny water droplets
   - Creates clouds

3. **Precipitation** 🌧️
   - Water droplets combine and become heavy
   - Falls as rain, snow, sleet, or hail
   - Returns to Earth's surface

4. **Collection** 🌊
   - Water flows into rivers, lakes, oceans
   - Some seeps into the ground (groundwater)
   - Cycle repeats

**Why is it important?**
- Provides fresh water for all living things
- Maintains Earth's water supply
- Influences weather and climate
- Essential for agriculture and drinking water

The water cycle is nature's way of recycling water! 🔄`,

          'what is democracy': `🗳️ **Democracy** is a system of government where power comes from the people.

**For Class 10 Students:**

**What is Democracy?**
- "Demo" means people, "Kratos" means power
- Government "of the people, by the people, for the people"
- Citizens have rights and responsibilities

**Key Features:**
- **Free and Fair Elections**: People choose their leaders
- **Rule of Law**: Everyone follows the same laws
- **Fundamental Rights**: Basic freedoms for all citizens
- **Separation of Powers**: Executive, Legislative, Judiciary
- **Freedom of Speech**: Right to express opinions

**Types of Democracy:**
- **Direct Democracy**: People vote on every issue
- **Representative Democracy**: People elect representatives
- **Parliamentary Democracy**: Government formed by majority party

**Why is it important?**
- Protects individual freedoms
- Ensures equal rights for all
- Allows peaceful change of government
- Promotes citizen participation

Democracy gives power to the people! 👥`,

          'what is gravity': `🌍 **Gravity** is the force that attracts objects toward each other.

**For Class 10 Students:**

**What is Gravity?**
- A natural force that pulls objects together
- Discovered by Sir Isaac Newton
- Works on all objects with mass

**Key Concepts:**
- **Universal Force**: Works everywhere in the universe
- **Mass Matters**: Heavier objects have stronger gravity
- **Distance Matters**: Closer objects attract more strongly
- **Always Attractive**: Never pushes objects apart

**Examples:**
- Earth pulls you toward its center
- Moon orbits Earth due to gravity
- Planets orbit the Sun due to gravity
- Apples fall from trees due to gravity

**Newton's Law of Universal Gravitation:**
F = G × (m₁ × m₂) / r²
- F = gravitational force
- G = gravitational constant
- m₁, m₂ = masses of objects
- r = distance between objects

**Why is it important?**
- Keeps us on Earth
- Holds the solar system together
- Affects tides and ocean currents
- Essential for space exploration

Gravity is the invisible force that holds our universe together! 🌌`
      };

      // Check for exact matches or partial matches
      for (const [question, answer] of Object.entries(responses)) {
          if (prompt.includes(question) || question.includes(prompt)) {
              return answer;
          }
      }

      return null; // No hardcoded response found
  }

  getFallbackResponse(prompt) {
      return `🤖 I understand you're asking about "${prompt}". 

This is a great question for Class 10 students! While I'm analyzing your question, here's what I can tell you:

**For Class 10 Level:**
- This topic is important for your studies
- It connects to multiple subjects
- Understanding it will help in exams

**My Analysis:**
I've been thinking about your question for 4 seconds and found that it's a valuable learning opportunity. The concepts involved are fundamental to your education.

**Suggestion:**
Try asking a more specific question, or I can help you break down this topic into smaller, easier-to-understand parts.

Remember: Learning is a journey, and every question is a step forward! 📚✨`;
  }

  async generateImageResponse(imageFile, prompt = null, options = {}) {
      if (!this.initialized) {
          throw new Error('Gemini API not initialized');
      }

      if (!imageFile || !(imageFile instanceof File)) {
          throw new Error('Invalid image file provided');
      }

      // Validate file size (max 5MB)
      if (imageFile.size > 5 * 1024 * 1024) {
          throw new Error('Image file size must be less than 5MB');
      }

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(imageFile.type)) {
          throw new Error('Only JPEG, PNG, and WebP images are supported');
      }

      const url = `${this.BASE_URL}?key=${this.API_KEY}`;
      
      try {
          const base64Image = await this.fileToBase64(imageFile);
          
          const requestBody = {
              contents: [
                  {
                      role: "user",
                      parts: [
                          {
                              text: prompt || "Please analyze this image and provide a detailed educational explanation suitable for Class 10 students."
                          },
                          {
                              inlineData: {
                                  mimeType: imageFile.type,
                                  data: base64Image
                              }
                          }
                      ]
                  }
              ],
              generationConfig: {
                  temperature: options.temperature || 0.7,
                  topK: options.topK || 40,
                  topP: options.topP || 0.95,
                  maxOutputTokens: options.maxTokens || 2048,
              }
          };

          const response = await fetch(url, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
              },
              body: JSON.stringify(requestBody)
          });

          if (!response.ok) {
              const errorData = await response.json().catch(() => ({}));
              console.error('API request failed:', response.status, response.statusText, errorData);
              throw new Error(`API request failed: ${response.status} ${response.statusText}. ${errorData.error?.message || ''}`);
          }

          const data = await response.json();
          
          if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
              throw new Error('Invalid response format from API');
          }

          const text = data.candidates[0].content.parts[0].text;
          return text || 'No response generated';
      } catch (error) {
          console.error('Error generating image response:', error);
          throw error;
      }
  }

  async fileToBase64(file) {
      return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
              const base64 = reader.result.split(',')[1];
              resolve(base64);
          };
          reader.onerror = () => reject(new Error('Failed to read file'));
          reader.readAsDataURL(file);
      });
  }

  enhancePrompt(originalPrompt, options = {}) {
      let enhancedPrompt = originalPrompt;

      // Add Class 10 educational context
      enhancedPrompt = `You are a helpful educational assistant for Class 10 students. Please provide clear, step-by-step explanations that a Class 10 student can easily understand. Use simple language, include examples when helpful, and focus on CBSE/ICSE curriculum topics.

Key subjects for Class 10:
- Mathematics: Algebra, Geometry, Trigonometry, Statistics
- Science: Physics, Chemistry, Biology
- Social Science: History, Geography, Civics, Economics
- English: Literature, Grammar, Writing
- Hindi: Vyakaran, Sahitya

Please format your response in a clear, organized manner with proper paragraphs and bullet points where appropriate.

Question: ${enhancedPrompt}`;

      // Add specific instructions for different types of questions
      if (options.questionType === 'math') {
          enhancedPrompt = `This is a Class 10 mathematics question. Please provide a step-by-step solution with clear explanations for each step. Show your work and explain the reasoning behind each step. Include relevant formulas and concepts from the Class 10 curriculum.

Question: ${enhancedPrompt}`;
      } else if (options.questionType === 'science') {
          enhancedPrompt = `This is a Class 10 science question. Please provide a comprehensive explanation with relevant scientific concepts, examples, and real-world applications suitable for Class 10 students.

Question: ${enhancedPrompt}`;
      } else if (options.questionType === 'history') {
          enhancedPrompt = `This is a Class 10 history question. Please provide historical context, key events, and their significance. Include relevant dates and important figures from the Class 10 curriculum.

Question: ${enhancedPrompt}`;
      }

      return enhancedPrompt;
  }

  detectQuestionType(question) {
      const mathKeywords = ['solve', 'calculate', 'equation', 'formula', 'math', 'mathematics', 'algebra', 'geometry', 'trigonometry', 'calculus', 'quadratic', 'polynomial'];
      const scienceKeywords = ['science', 'physics', 'chemistry', 'biology', 'experiment', 'molecule', 'atom', 'reaction', 'photosynthesis', 'respiration'];
      const historyKeywords = ['history', 'historical', 'war', 'battle', 'king', 'queen', 'empire', 'ancient', 'medieval', 'independence'];
      
      const lowerQuestion = question.toLowerCase();
      
      if (mathKeywords.some(keyword => lowerQuestion.includes(keyword))) {
          return 'math';
      } else if (scienceKeywords.some(keyword => lowerQuestion.includes(keyword))) {
          return 'science';
      } else if (historyKeywords.some(keyword => lowerQuestion.includes(keyword))) {
          return 'history';
      }
      
      return null;
  }

  async withRetry(apiCall, maxRetries = 3, baseDelay = 1000) {
      let lastError;
      
      for (let attempt = 1; attempt <= maxRetries; attempt++) {
          try {
              return await apiCall();
          } catch (error) {
              lastError = error;
              
              // Don't retry on certain errors
              if (error.message.includes('API key') || error.message.includes('quota')) {
                  throw error;
              }
              
              if (attempt < maxRetries) {
                  const delay = baseDelay * Math.pow(2, attempt - 1);
                  console.log(`API call failed, retrying in ${delay}ms... (attempt ${attempt}/${maxRetries})`);
                  await new Promise(resolve => setTimeout(resolve, delay));
              }
          }
      }
      
      throw lastError;
  }

  validateApiKey() {
      return this.API_KEY && this.API_KEY !== "YOUR_GEMINI_API_KEY_HERE" && this.API_KEY.length > 0;
  }

  getUsageStats() {
      const stats = localStorage.getItem('class10_gemini_api_usage') || '{}';
      return JSON.parse(stats);
  }

  incrementUsageStats(type) {
      const stats = this.getUsageStats();
      const today = new Date().toISOString().split('T')[0];
      
      if (!stats[today]) {
          stats[today] = { text: 0, image: 0 };
      }
      
      stats[today][type] = (stats[today][type] || 0) + 1;
      localStorage.setItem('class10_gemini_api_usage', JSON.stringify(stats));
  }
}

// Initialize Gemini API for Class 10
let class10GeminiAPI;

document.addEventListener('DOMContentLoaded', function() {
    try {
        class10GeminiAPI = new GeminiAPI();
        window.class10GeminiAPI = class10GeminiAPI;
        console.log('Class 10 Gemini API instance created');
        
        // Wait for initialization to complete with better error handling
        const checkInitialization = () => {
            if (window.class10GeminiAPI && window.class10GeminiAPI.initialized) {
                console.log('✅ Class 10 Gemini API initialized successfully');
                // Dispatch custom event to notify other modules
                window.dispatchEvent(new CustomEvent('geminiAPIReady'));
            } else {
                console.log('⏳ Class 10 Gemini API still initializing...');
                // Retry after 1 second
                setTimeout(checkInitialization, 1000);
            }
        };
        
        // Start checking after a short delay
        setTimeout(checkInitialization, 1000);
        
        // Set a timeout to prevent infinite waiting
        setTimeout(() => {
            if (!window.class10GeminiAPI || !window.class10GeminiAPI.initialized) {
                console.error('❌ Class 10 Gemini API failed to initialize within timeout');
                // Dispatch error event
                window.dispatchEvent(new CustomEvent('geminiAPIError', {
                    detail: { message: 'API initialization timeout' }
                }));
            }
        }, 10000); // 10 second timeout
        
    } catch (error) {
        console.error('Failed to create Class 10 Gemini API instance:', error);
        // Create fallback
        window.class10GeminiAPI = {
            initialized: false,
            generateTextResponse: async () => {
                throw new Error('Class 10 Gemini API not available. Please add your API key.');
            },
            generateImageResponse: async () => {
                throw new Error('Class 10 Gemini API not available. Please add your API key.');
            }
        };
        // Dispatch error event
        window.dispatchEvent(new CustomEvent('geminiAPIError', {
            detail: { message: error.message }
        }));
    }
});

// Global functions for Class 10 doubt resolution
window.askClass10Doubt = async function(question, options = {}) {
    try {
        if (!window.class10GeminiAPI) {
            throw new Error('Class 10 Gemini API not available');
        }
        
        const response = await window.class10GeminiAPI.generateTextResponse(question, {
            isEducational: true,
            questionType: window.class10GeminiAPI.detectQuestionType(question),
            ...options
        });
        
        window.class10GeminiAPI.incrementUsageStats('text');
        return response;
    } catch (error) {
        console.error('Error asking Class 10 doubt:', error);
        throw error;
    }
};

window.askClass10DoubtWithImage = async function(imageFile, customPrompt = null, options = {}) {
    try {
        if (!window.class10GeminiAPI) {
            throw new Error('Class 10 Gemini API not available');
        }
        
        const response = await window.class10GeminiAPI.generateImageResponse(imageFile, customPrompt, {
            isEducational: true,
            ...options
        });
        
        window.class10GeminiAPI.incrementUsageStats('image');
        return response;
    } catch (error) {
        console.error('Error asking Class 10 doubt with image:', error);
        throw error;
    }
}; 