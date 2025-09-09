// Sample Data - Replace with API calls in production
const APP_DATA = {
  sampleNotes: [
    {"id":1, "subject":"Maths", "name":"Quadratic Equations.pdf", "size":"1.2 MB", "date":"2025-07-15"},
    {"id":2, "subject":"Science", "name":"Periodic Table.docx", "size":"900 KB", "date":"2025-07-10"},
    {"id":3, "subject":"Social Science", "name":"World War II Notes.pdf", "size":"2.1 MB", "date":"2025-07-12"},
    {"id":4, "subject":"English", "name":"Shakespeare Analysis.pdf", "size":"1.5 MB", "date":"2025-07-08"},
    {"id":5, "subject":"Hindi", "name":"Kabir Ke Dohe.docx", "size":"800 KB", "date":"2025-07-05"},
    {"id":6, "subject":"Maths", "name":"Trigonometry Formulas.pdf", "size":"950 KB", "date":"2025-07-13"},
    {"id":7, "subject":"Science", "name":"Human Body Systems.pdf", "size":"2.3 MB", "date":"2025-07-11"}
  ],
  subjectsTopics: {
    "Maths":["Algebra","Geometry","Trigonometry","Statistics","Probability"],
    "Science":["Physics","Chemistry","Biology","Environmental Science"],
    "Social Science":["History","Geography","Civics","Economics"],
    "English":["Grammar","Literature","Writing Skills","Reading Comprehension"],
    "Hindi":["Vyakaran","Sahitya","Kavita","Gadya"]
  },
  quizBank: {
    "Maths": {
      "Algebra": [
        {"q":"Solve: 2x + 7 = 19","options":["x = 3","x = 6","x = 12","x = 19"],"ans":1},
        {"q":"Factorise: x² - 9","options":["(x-3)(x+3)","(x-9)(x+1)","(x-3)²","(x+3)²"],"ans":0},
        {"q":"If 3x - 5 = 16, find x","options":["x = 5","x = 7","x = 11","x = 21"],"ans":1},
        {"q":"Expand: (a + b)²","options":["a² + b²","a² + 2ab + b²","a² - 2ab + b²","2a² + 2b²"],"ans":1},
        {"q":"Solve: x/4 + x/6 = 5","options":["x = 10","x = 12","x = 15","x = 20"],"ans":1}
      ],
      "Geometry": [
        {"q":"Sum of angles in a triangle is","options":["90°","180°","270°","360°"],"ans":1},
        {"q":"Area of a circle with radius r is","options":["πr","2πr","πr²","2πr²"],"ans":2},
        {"q":"In a right triangle, the longest side is called","options":["Adjacent","Opposite","Hypotenuse","Base"],"ans":2}
      ],
      "Trigonometry": [
        {"q":"sin²θ + cos²θ = ?","options":["0","1","2","sin θ cos θ"],"ans":1},
        {"q":"Value of sin 30° is","options":["1/2","√3/2","1","0"],"ans":0},
        {"q":"Value of cos 60° is","options":["1/2","√3/2","1","0"],"ans":0}
      ]
    },
    "Science": {
      "Physics": [
        {"q":"Unit of electric current is","options":["Volt","Coulomb","Ampere","Ohm"],"ans":2},
        {"q":"Speed of light in vacuum is approximately","options":["3 × 10⁸ m/s","3 × 10⁶ m/s","3 × 10¹⁰ m/s","3 × 10⁴ m/s"],"ans":0},
        {"q":"Newton's first law is also known as","options":["Law of momentum","Law of inertia","Law of acceleration","Law of gravity"],"ans":1},
        {"q":"SI unit of force is","options":["Joule","Watt","Newton","Pascal"],"ans":2}
      ],
      "Chemistry": [
        {"q":"Chemical formula of water is","options":["H₂O","HO₂","H₂O₂","OH₂"],"ans":0},
        {"q":"Atomic number of carbon is","options":["4","6","8","12"],"ans":1},
        {"q":"Which gas is most abundant in Earth's atmosphere?","options":["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],"ans":2},
        {"q":"pH of pure water is","options":["6","7","8","9"],"ans":1}
      ],
      "Biology": [
        {"q":"Smallest unit of life is","options":["Tissue","Organ","Cell","Organism"],"ans":2},
        {"q":"Process by which plants make food is called","options":["Respiration","Photosynthesis","Digestion","Excretion"],"ans":1},
        {"q":"Human heart has how many chambers?","options":["2","3","4","5"],"ans":2},
        {"q":"Which blood group is universal donor?","options":["A","B","AB","O"],"ans":3}
      ]
    },
    "Social Science": {
      "History": [
        {"q":"Who was the first Prime Minister of India?","options":["Mahatma Gandhi","Jawaharlal Nehru","Sardar Patel","Dr. Rajendra Prasad"],"ans":1},
        {"q":"When did India gain independence?","options":["1945","1946","1947","1948"],"ans":2},
        {"q":"The Mughal Empire was founded by","options":["Akbar","Babur","Humayun","Shah Jahan"],"ans":1}
      ],
      "Geography": [
        {"q":"Which is the longest river in India?","options":["Yamuna","Brahmaputra","Ganga","Godavari"],"ans":2},
        {"q":"India lies in which hemisphere?","options":["Northern","Southern","Eastern","Western"],"ans":0},
        {"q":"Which state has the longest coastline in India?","options":["Tamil Nadu","Kerala","Gujarat","Maharashtra"],"ans":2}
      ],
      "Civics": [
        {"q":"How many fundamental rights are there in Indian Constitution?","options":["5","6","7","8"],"ans":1},
        {"q":"Who is the head of the state government?","options":["Chief Minister","Governor","President","Prime Minister"],"ans":1},
        {"q":"At what age can an Indian citizen vote?","options":["16","18","21","25"],"ans":1}
      ]
    },
    "English": {
      "Grammar": [
        {"q":"Which is a proper noun?","options":["city","Delhi","book","student"],"ans":1},
        {"q":"'The' is which type of article?","options":["Indefinite","Definite","Possessive","Demonstrative"],"ans":1},
        {"q":"Past tense of 'go' is","options":["goes","going","went","gone"],"ans":2},
        {"q":"A group of words with complete meaning is called","options":["Phrase","Clause","Sentence","Paragraph"],"ans":2}
      ],
      "Literature": [
        {"q":"Who wrote 'Romeo and Juliet'?","options":["Charles Dickens","William Shakespeare","Mark Twain","Jane Austen"],"ans":1},
        {"q":"'To be or not to be' is a famous quote from","options":["Macbeth","Hamlet","Othello","King Lear"],"ans":1}
      ]
    },
    "Hindi": {
      "Vyakaran": [
        {"q":"'लड़का' में कौन सा लिंग है?","options":["पुल्लिंग","स्त्रीलिंग","नपुंसकलिंग","इनमें से कोई नहीं"],"ans":0},
        {"q":"'खुशी' का विलोम शब्द है","options":["दुःख","गम","चिंता","परेशानी"],"ans":0},
        {"q":"'सूर्य' का पर्यायवाची है","options":["चाँद","तारा","रवि","पृथ्वी"],"ans":2}
      ],
      "Sahitya": [
        {"q":"'गोदान' के लेखक कौन हैं?","options":["प्रेमचंद","जयशंकर प्रसाद","सूर्यकांत त्रिपाठी निराला","महादेवी वर्मा"],"ans":0},
        {"q":"'रामायण' के रचयिता हैं","options":["व्यास","वाल्मीकि","कालिदास","तुलसीदास"],"ans":1}
      ]
    }
  },
  quotes:[
    "Success is the sum of small efforts repeated day in and day out.",
    "Believe you can and you're halfway there.",
    "The expert in anything was once a beginner.",
    "Education is the most powerful weapon you can use to change the world.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Don't watch the clock; do what it does. Keep going.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts."
  ],
  videos:[
    "https://www.youtube.com/embed/IdTMDpizis8?start=0&end=30&autoplay=0",
    "https://www.youtube.com/embed/ZXsQAXx_ao0?start=0&end=30&autoplay=0",
    "https://www.youtube.com/embed/ji5_MqicxSo?start=0&end=30&autoplay=0",
    "https://www.youtube.com/embed/cFoo6DEvGyw?start=0&end=30&autoplay=0"
  ]
};

// Main Application Module
const App = (() => {
  const init = () => {
    setupNavigation();
    setupMobileMenu();
    chatModule.init();
    notesModule.init();
    quizModule.init();
    motivationModule.init();
  };

  const setupNavigation = () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const panels = document.querySelectorAll('.panel');

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPanel = link.getAttribute('data-panel');
        
        // Update active nav link
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Switch panels
        panels.forEach(panel => {
          panel.classList.remove('active');
        });
        document.getElementById(targetPanel).classList.add('active');

        // Lazy load motivation video when panel is active
        if (targetPanel === 'motivation-panel') {
          motivationModule.loadVideo();
        }

        // Close mobile menu if open
        document.getElementById('nav-menu').classList.remove('active');
      });
    });
  };

  const setupMobileMenu = () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    mobileMenu.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  };

  return { init };
})();

// Chat Module for Ask a Doubt Panel
const chatModule = (() => {
  let uploadedFiles = [];
  let apiStatusHandled = false; // Flag to prevent duplicate messages
  
  const init = () => {
    setupChatForm();
    setupFileUploads();
    showWelcomeMessage();
    
    // Listen for API initialization events
    window.addEventListener('geminiAPIReady', () => {
      console.log('🎉 Gemini API is ready!');
      if (!apiStatusHandled) {
        apiStatusHandled = true;
        // Remove loading message and add ready message
        const chatWindow = document.getElementById('chatWindow');
        const loadingMessages = chatWindow.querySelectorAll('.bubble.bot.loading');
        loadingMessages.forEach(msg => msg.remove());
        addMessage("🤖 AI Assistant is ready to help with your Class 10 questions!", 'bot');
      }
    });
    
    window.addEventListener('geminiAPIError', (event) => {
      console.error('❌ Gemini API error:', event.detail.message);
      if (!apiStatusHandled) {
        apiStatusHandled = true;
        // Remove loading message and existing error messages
        const chatWindow = document.getElementById('chatWindow');
        const loadingMessages = chatWindow.querySelectorAll('.bubble.bot.loading');
        loadingMessages.forEach(msg => msg.remove());
        removeAllErrorMessages();
        addMessage("⚠️ AI Assistant is having trouble connecting. Please check your internet connection and refresh the page.", 'bot error');
        
        // Add additional debug info in console
        console.log('💡 Debug Info:');
        console.log('- Check if you have a valid Gemini API key in geminiAPI.js');
        console.log('- Run window.checkAPIKey() in console to validate API key');
        console.log('- Run window.debugClass10API() for detailed API status');
      }
    });
    
    // Test API connection after a delay as fallback
    setTimeout(() => {
      testAPIConnection();
    }, 3000);
  };

  const showWelcomeMessage = () => {
    const welcomeMsg = "Hi! I'm your study assistant. Ask me anything about your subjects, upload images of problems, or share your doubts. I'm here to help! 📚";
    addMessage(welcomeMsg, 'bot');
    
    // Add initializing message
    addMessage("⏳ Initializing AI Assistant...", 'bot loading');
  };

  const setupChatForm = () => {
    const form = document.getElementById('doubtForm');
    const input = document.getElementById('questionInput');
    
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const question = input.value.trim();
        
        if (question) {
          handleUserMessage(question);
          input.value = '';
          // Reset textarea height
          input.style.height = 'auto';
        }
      });
    }

    // Auto-resize textarea
    if (input) {
      input.addEventListener('input', (e) => {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
      });
      
      // Handle Enter key to send message
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          const question = input.value.trim();
          
          if (question) {
            handleUserMessage(question);
            input.value = '';
            // Reset textarea height
            input.style.height = 'auto';
          }
        }
      });
    }
  };

  const setupFileUploads = () => {
    ['imageUpload','audioUpload','fileUpload'].forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener('change', (e) => {
          const type = id.includes('image') ? 'image' : id.includes('audio') ? 'audio' : 'file';
          handleFileUpload(e, type);
        });
      } else {
        console.error(`File upload element with id '${id}' not found`);
      }
    });
  };

  const handleFileUpload = (event, type) => {
    const file = event.target.files[0];
    if (!file) {
      console.log('No file selected');
      return;
    }

    console.log('File uploaded:', file.name, 'Type:', file.type, 'Size:', file.size);

    // Validate file size (max 10MB for images, 50MB for others)
    const maxSize = type === 'image' ? 10 * 1024 * 1024 : 50 * 1024 * 1024;
    if (file.size > maxSize) {
      addMessage(`⚠️ File too large. Maximum size for ${type} files is ${maxSize / (1024 * 1024)}MB.`, 'bot error');
      return;
    }

    // Validate file type
    const allowedTypes = {
      image: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'],
      audio: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'],
      file: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
    };

    if (!allowedTypes[type].includes(file.type)) {
      addMessage(`⚠️ Invalid file type. Allowed types for ${type}: ${allowedTypes[type].join(', ')}`, 'bot error');
      return;
    }

    const fileData = {
      name: file.name,
      size: formatFileSize(file.size),
      type: type,
      file: file
    };

    uploadedFiles.push(fileData);
    displayFilePreview(fileData);
    
    // Show success message
    addMessage(`✅ File "${file.name}" uploaded successfully!`, 'bot');
  };

  const displayFilePreview = (fileData) => {
    const previewBox = document.getElementById('previewBox');
    previewBox.classList.remove('hidden');

    const previewItem = document.createElement('div');
    previewItem.className = 'preview-item';

    let thumbnailElem;
    if (fileData.type === 'image') {
      thumbnailElem = document.createElement('img');
      thumbnailElem.className = 'preview-thumbnail';
      const reader = new FileReader();
      reader.onload = (e) => {
        thumbnailElem.src = e.target.result;
      };
      reader.readAsDataURL(fileData.file);
    } else {
      thumbnailElem = document.createElement('div');
      thumbnailElem.className = 'preview-thumbnail';
      thumbnailElem.style.display = 'flex';
      thumbnailElem.style.alignItems = 'center';
      thumbnailElem.style.justifyContent = 'center';
      thumbnailElem.style.background = fileData.type === 'audio' ? 'var(--color-bg-2)' : 'var(--color-bg-4)';
      thumbnailElem.textContent = fileData.type === 'audio' ? '🎵' : '📄';
    }

    const infoDiv = document.createElement('div');
    infoDiv.className = 'preview-info';
    infoDiv.innerHTML = `<div class="preview-name">${fileData.name}</div><div class="preview-size">${fileData.size}</div>`;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-preview';
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => removeFile(fileData.name));

    previewItem.appendChild(thumbnailElem);
    previewItem.appendChild(infoDiv);
    previewItem.appendChild(removeBtn);

    previewBox.appendChild(previewItem);
  };

  const removeFile = (fileName) => {
    uploadedFiles = uploadedFiles.filter(f => f.name !== fileName);
    const previewItems = document.querySelectorAll('.preview-item');
    previewItems.forEach(item => {
      if (item.querySelector('.preview-name').textContent === fileName) {
        item.remove();
      }
    });
    if (uploadedFiles.length === 0) {
      const previewBox = document.getElementById('previewBox');
      previewBox.classList.add('hidden');
      previewBox.innerHTML = '';
    }
  };

  const checkAPIStatus = () => {
    if (!window.class10GeminiAPI) {
      console.warn('Class 10 Gemini API not loaded');
      return { status: false, reason: 'API not loaded' };
    }
    
    if (!window.class10GeminiAPI.initialized) {
      console.warn('Class 10 Gemini API not initialized yet');
      return { status: false, reason: 'API not initialized' };
    }
    
    return { status: true, reason: 'API ready' };
  };

  const handleUserMessage = (question) => {
    // Add user message
    let message = marked.parseInline ? marked.parseInline(question) : question;
    if (uploadedFiles.length > 0) {
      const attachments = uploadedFiles.map(f => f.name).join(', ');
      message += `\n\n📎 Attached ${uploadedFiles.length} file(s): ${attachments}`;
    }
    addMessage(message, 'user');

    // Check API status
    const apiStatus = checkAPIStatus();
    if (!apiStatus.status) {
      let errorMessage = "⚠️ AI Assistant is still initializing. Please wait a moment and try again.";
      
      if (apiStatus.reason === 'API not loaded') {
        errorMessage = "⚠️ AI Assistant is not available. Please refresh the page and try again.";
      } else if (apiStatus.reason === 'API not initialized') {
        // Check if it's an API key issue
        if (window.class10GeminiAPI && window.class10GeminiAPI.API_KEY) {
          const apiKey = window.class10GeminiAPI.API_KEY;
          if (apiKey === "YOUR_GEMINI_API_KEY_HERE" || 
              apiKey === "AIzaSyB8ft4NoqL51t74o2l0R9CE4WMvn81fIFA" ||
              apiKey === "AIzaSyCCy52gP-hVitUKOi_Y4wwP0W1egNE6yYY" ||
              apiKey === "AIzaSyC1qfL0c_YsXHXx3B1wUU" ||
              !apiKey.startsWith('AIza')) {
            errorMessage = "⚠️ API key not configured properly. Please check geminiAPI.js and add a valid Gemini API key.";
          } else {
            errorMessage = "⏳ AI Assistant is still initializing. Please wait a moment and try again.";
          }
        } else {
          errorMessage = "⏳ AI Assistant is still initializing. Please wait a moment and try again.";
        }
      }
      
      addMessage(errorMessage, 'bot error');
      return;
    }

    // Show thinking animation
    const thinkingId = addMessage('🤔 Thinking…', 'bot thinking');

    // Use Gemini API for response
    generateBotResponse(question, uploadedFiles, thinkingId);
  };

  const generateBotResponse = async (question, files, thinkingId) => {
    try {
      let response = '';

      if (files.length > 0) {
        // Handle image files with Gemini Vision API
        const imageFiles = files.filter(f => f.type === 'image');
        if (imageFiles.length > 0) {
          try {
            console.log('Processing image with Gemini Vision API...');
            const imageFile = imageFiles[0];
            
            // Create a custom prompt for image analysis
            const imagePrompt = question || "Please analyze this image and provide a detailed educational explanation suitable for Class 10 students. If this is a math problem, please solve it step by step. If it's a science diagram, explain the concepts shown.";
            
            response = await window.askClass10DoubtWithImage(imageFile.file, imagePrompt);
            console.log('Image processing successful');
          } catch (error) {
            console.error('Error processing image with Gemini:', error);
            response = "I'm having trouble analyzing the image. Please try again or ask your question in text format. Error: " + error.message;
          }
        } else {
          response += "I noticed you've attached some files. I'll factor those into my response.\n\n";
        }
      }

      // If no image or no response from image, use text API
      if (!response || response.includes("I'm having trouble analyzing the image")) {
        try {
          console.log('Processing text with Gemini API...');
          response = await window.askClass10Doubt(question);
          console.log('Text processing successful');
        } catch (error) {
          console.error('Error processing text with Gemini:', error);
          if (error.message.includes('API key')) {
            response = "⚠️ API key not configured. Please check the configuration.";
          } else if (error.message.includes('quota')) {
            response = "⚠️ API quota exceeded. Please try again later.";
          } else {
            response = "I'm sorry, I'm having trouble processing your question right now. Please try again in a moment. Error: " + error.message;
          }
        }
      }

      // Remove thinking message and add bot response
      removeMessage(thinkingId);
      addMessage(response, 'bot');
      clearUploads();
      
    } catch (error) {
      console.error('Error in generateBotResponse:', error);
      removeMessage(thinkingId);
      addMessage("I'm sorry, I encountered an error while processing your question. Please try again. Error: " + error.message, 'bot error');
      clearUploads();
    }
  };

  const addMessage = (message, type) => {
    const chatWindow = document.getElementById('chatWindow');
    const messageId = 'msg-' + Date.now() + Math.random().toString(36).substring(2);
    const div = document.createElement('div');
    div.className = `bubble ${type}`;
    div.id = messageId;
    div.innerHTML = marked.parse ? marked.parse(message) : message;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return messageId;
  };

  const removeMessage = (id) => {
    const el = document.getElementById(id);
    if (el) el.remove();
  };

  const removeAllErrorMessages = () => {
    const chatWindow = document.getElementById('chatWindow');
    const errorMessages = chatWindow.querySelectorAll('.bubble.bot.error');
    errorMessages.forEach(msg => msg.remove());
  };

  const clearUploads = () => {
    uploadedFiles = [];
    const previewBox = document.getElementById('previewBox');
    previewBox.classList.add('hidden');
    previewBox.innerHTML = '';
    ['imageUpload','audioUpload','fileUpload'].forEach(id => document.getElementById(id).value = '');
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes','KB','MB'];
    const i = Math.floor(Math.log(bytes)/Math.log(k));
    return parseFloat((bytes / Math.pow(k,i)).toFixed(2)) + ' ' + sizes[i];
  };

  const testAPIConnection = async () => {
    try {
      const apiStatus = checkAPIStatus();
      
      if (apiStatus.status) {
        console.log('✅ Class 10 Gemini API is ready!');
        if (!apiStatusHandled) {
          apiStatusHandled = true;
          // Remove loading message and add ready message
          const chatWindow = document.getElementById('chatWindow');
          const loadingMessages = chatWindow.querySelectorAll('.bubble.bot.loading');
          loadingMessages.forEach(msg => msg.remove());
          addMessage("🤖 AI Assistant is ready to help with your Class 10 questions!", 'bot');
        }
      } else {
        console.warn(`❌ Class 10 Gemini API not available: ${apiStatus.reason}`);
        // Retry after 2 more seconds
        setTimeout(() => {
          const retryStatus = checkAPIStatus();
          if (retryStatus.status) {
            console.log('✅ Class 10 Gemini API is now ready!');
            if (!apiStatusHandled) {
              apiStatusHandled = true;
              const chatWindow = document.getElementById('chatWindow');
              const loadingMessages = chatWindow.querySelectorAll('.bubble.bot.loading');
              loadingMessages.forEach(msg => msg.remove());
              addMessage("🤖 AI Assistant is ready to help with your Class 10 questions!", 'bot');
            }
          } else {
            console.error(`❌ Class 10 Gemini API still not available: ${retryStatus.reason}`);
            if (!apiStatusHandled) {
              apiStatusHandled = true;
              const chatWindow = document.getElementById('chatWindow');
              const loadingMessages = chatWindow.querySelectorAll('.bubble.bot.loading');
              loadingMessages.forEach(msg => msg.remove());
              removeAllErrorMessages();
              addMessage("⚠️ AI Assistant is having trouble connecting. Please refresh the page and try again.", 'bot error');
            }
          }
        }, 2000);
      }
    } catch (error) {
      console.error('Error testing API connection:', error);
    }
  };

  // Debug function - can be called from browser console
  window.debugClass10API = () => {
    console.log('=== Class 10 API Debug Info ===');
    console.log('window.class10GeminiAPI:', window.class10GeminiAPI);
    console.log('API initialized:', window.class10GeminiAPI?.initialized);
    console.log('API key length:', window.class10GeminiAPI?.API_KEY?.length);
    console.log('API key starts with:', window.class10GeminiAPI?.API_KEY?.substring(0, 10));
    console.log('API key valid format:', window.class10GeminiAPI?.API_KEY?.startsWith('AIza'));
    console.log('===============================');
  };

  // Function to check API key configuration
  window.checkAPIKey = () => {
    if (!window.class10GeminiAPI) {
      console.error('❌ Class 10 Gemini API not loaded');
      return false;
    }
    
    const apiKey = window.class10GeminiAPI.API_KEY;
    if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY_HERE") {
      console.error('❌ API key not configured. Please add your Gemini API key to geminiAPI.js');
      return false;
    }
    
    if (!apiKey.startsWith('AIza')) {
      console.error('❌ Invalid API key format. Gemini API keys should start with "AIza"');
      return false;
    }
    
    console.log('✅ API key appears to be properly configured');
    return true;
  };

  return { init };
})();

// Notes Module for Smart Notes Section
const notesModule = (() => {
  let notes = [...APP_DATA.sampleNotes];
  let currentSubject = 'Maths';

  const init = () => {
    setupSubjectTabs();
    setupNotesUpload();
    renderNotes();
  };

  const setupSubjectTabs = () => {
    const tabs = document.querySelectorAll('.subject-tab');
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const subject = tab.getAttribute('data-subject');
        
        // Update active tab
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        currentSubject = subject;
        renderNotes();
      });
    });
  };

  const setupNotesUpload = () => {
    const uploadArea = document.getElementById('uploadArea');
    const notesUpload = document.getElementById('notesUpload');

    // Click to upload
    uploadArea.addEventListener('click', () => {
      notesUpload.click();
    });

    // File selection
    notesUpload.addEventListener('change', handleFileUpload);

    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadArea.style.borderColor = 'var(--color-primary)';
      uploadArea.style.backgroundColor = 'var(--color-bg-1)';
    });

    uploadArea.addEventListener('dragleave', (e) => {
      e.preventDefault();
      uploadArea.style.borderColor = '';
      uploadArea.style.backgroundColor = '';
    });

    uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadArea.style.borderColor = '';
      uploadArea.style.backgroundColor = '';
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        handleFileDrop(files[0]);
      }
    });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      addNote(file);
    }
  };

  const handleFileDrop = (file) => {
    addNote(file);
  };

  const addNote = (file) => {
    if (!file) return;

    const newNote = {
      id: Date.now(),
      subject: currentSubject,
      name: file.name,
      size: formatFileSize(file.size),
      date: new Date().toISOString().split('T')[0]
    };

    notes.unshift(newNote);
    renderNotes();
    
    // Show success message
    showNotification(`✅ "${file.name}" uploaded successfully to ${currentSubject}!`);
    
    // Reset file input
    document.getElementById('notesUpload').value = '';

    // 🔗 Upload and fetch subject-wise notes from server
  };

  const renderNotes = () => {
    const notesGrid = document.getElementById('notesGrid');
    const filteredNotes = notes.filter(note => note.subject === currentSubject);
    
    // Clear existing notes (except upload card)
    const existingNotes = notesGrid.querySelectorAll('.note-card:not(.upload-card)');
    existingNotes.forEach(card => card.remove());

    // Add filtered notes
    filteredNotes.forEach(note => {
      const noteCard = createNoteCard(note);
      notesGrid.insertBefore(noteCard, notesGrid.lastElementChild);
    });

    // Show empty state if no notes
    if (filteredNotes.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'note-card empty-state';
      emptyState.innerHTML = `
        <div style="text-align: center; padding: var(--space-24);">
          <p style="font-size: 2rem; margin-bottom: var(--space-12);">📚</p>
          <p style="color: var(--color-text-secondary);">No notes found for ${currentSubject}</p>
          <p style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">Upload your first note to get started!</p>
        </div>
      `;
      notesGrid.insertBefore(emptyState, notesGrid.lastElementChild);
    }
  };

  const createNoteCard = (note) => {
    const card = document.createElement('div');
    card.className = 'note-card';
    
    const icon = getFileIcon(note.name);
    
    card.innerHTML = `
      <div class="note-icon">${icon}</div>
      <div class="note-title">${note.name}</div>
      <div class="note-meta">
        <span>${note.date}</span>
        <span>${note.size}</span>
      </div>
      <button class="download-btn" onclick="notesModule.downloadNote(${note.id})">
        📥 Download
      </button>
    `;
    
    return card;
  };

  const getFileIcon = (filename) => {
    const extension = filename.split('.').pop().toLowerCase();
    switch (extension) {
      case 'pdf': return '📄';
      case 'doc':
      case 'docx': return '📝';
      case 'ppt':
      case 'pptx': return '📊';
      case 'txt': return '📋';
      default: return '📄';
    }
  };

  const downloadNote = (noteId) => {
    const note = notes.find(n => n.id === noteId);
    if (note) {
      showNotification(`📥 Downloading "${note.name}"...`);
      // Simulate download - in real app, this would trigger actual download
      // window.open(`/api/download-note/${noteId}`, '_blank');
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const showNotification = (message) => {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 90px;
      right: 20px;
      background: var(--color-success);
      color: white;
      padding: var(--space-12) var(--space-16);
      border-radius: var(--radius-base);
      box-shadow: var(--shadow-lg);
      z-index: 1001;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in forwards';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  return { init, downloadNote };
})();

// Quiz Module for Quiz Arena - FIXED
const quizModule = (() => {
  let currentQuiz = [];
  let currentQuestionIndex = 0;
  let userAnswers = [];
  let startTime = null;
  let timer = null;

  const init = () => {
    setupQuizForm();
    setupQuizNavigation();
  };

  const setupQuizForm = () => {
    const subjectSel = document.getElementById('subjectSel');
    const topicSel = document.getElementById('topicSel');
    const numQ = document.getElementById('numQ');
    const numQDisplay = document.getElementById('numQDisplay');
    const startQuiz = document.getElementById('startQuiz');

    // Subject selection - FIXED to prevent dropdown reset
    subjectSel.addEventListener('change', (e) => {
      const subject = e.target.value;
      populateTopics(subject);
      topicSel.disabled = !subject;
      // Clear topic selection when subject changes
      topicSel.value = '';
      updateStartButton();
    });

    // Topic selection - FIXED
    topicSel.addEventListener('change', (e) => {
      updateStartButton();
    });

    // Number of questions slider
    numQ.addEventListener('input', (e) => {
      numQDisplay.textContent = e.target.value;
    });

    // Start quiz button
    startQuiz.addEventListener('click', startQuizSession);
  };

  const populateTopics = (subject) => {
    const topicSel = document.getElementById('topicSel');
    const currentValue = topicSel.value; // Store current value
    
    topicSel.innerHTML = '<option value="">Choose Topic</option>';
    
    if (subject && APP_DATA.subjectsTopics[subject]) {
      APP_DATA.subjectsTopics[subject].forEach(topic => {
        const option = document.createElement('option');
        option.value = topic;
        option.textContent = topic;
        topicSel.appendChild(option);
      });
      
      // Restore value if it was valid for this subject
      if (currentValue && APP_DATA.subjectsTopics[subject].includes(currentValue)) {
        topicSel.value = currentValue;
      }
    }
  };

  const updateStartButton = () => {
    const subject = document.getElementById('subjectSel').value;
    const topic = document.getElementById('topicSel').value;
    const startBtn = document.getElementById('startQuiz');
    
    startBtn.disabled = !subject || !topic;
  };

  const startQuizSession = () => {
    const subject = document.getElementById('subjectSel').value;
    const topic = document.getElementById('topicSel').value;
    const numQuestions = parseInt(document.getElementById('numQ').value);

    // Get questions for the selected subject and topic
    const questionBank = APP_DATA.quizBank[subject]?.[topic] || [];
    
    if (questionBank.length === 0) {
      showQuizError('No questions available for this topic. Please select another topic.');
      return;
    }

    // Shuffle and select questions
    const shuffledQuestions = [...questionBank].sort(() => Math.random() - 0.5);
    currentQuiz = shuffledQuestions.slice(0, Math.min(numQuestions, shuffledQuestions.length));
    
    // Reset quiz state
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuiz.length).fill(null);
    startTime = new Date();

    // Show quiz interface
    document.getElementById('quizSetup').classList.add('hidden');
    document.getElementById('quizBox').classList.remove('hidden');
    
    // Update total questions display
    document.getElementById('totalQ').textContent = currentQuiz.length;
    
    // Start timer
    startTimer();
    
    // Load first question
    loadQuestion();

    // 🔗 Generate quiz questions from LLM backend
  };

  const startTimer = () => {
    timer = setInterval(() => {
      const elapsed = Math.floor((new Date() - startTime) / 1000);
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      document.getElementById('timer').textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);
  };

  const loadQuestion = () => {
    const question = currentQuiz[currentQuestionIndex];
    
    // Update question counter
    document.getElementById('currentQ').textContent = currentQuestionIndex + 1;
    
    // Update question text
    document.getElementById('questionText').textContent = question.q;
    
    // Update options
    const optionsList = document.getElementById('optionsList');
    optionsList.innerHTML = '';
    
    question.options.forEach((option, index) => {
      const li = document.createElement('li');
      li.className = 'option-item';
      
      const isChecked = userAnswers[currentQuestionIndex] === index ? 'checked' : '';
      
      li.innerHTML = `
        <input type="radio" 
               name="option" 
               value="${index}" 
               id="option${index}" 
               class="option-radio" 
               ${isChecked}
               onchange="quizModule.selectAnswer(${index})">
        <label for="option${index}" class="option-label">${option}</label>
      `;
      
      optionsList.appendChild(li);
    });
    
    updateNavigationButtons();
  };

  const selectAnswer = (answerIndex) => {
    userAnswers[currentQuestionIndex] = answerIndex;
  };

  const setupQuizNavigation = () => {
    document.getElementById('prevBtn').addEventListener('click', previousQuestion);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('submitQuiz').addEventListener('click', submitQuiz);
    document.getElementById('tryAgain').addEventListener('click', resetQuiz);
    document.getElementById('newQuiz').addEventListener('click', newQuiz);
  };

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      loadQuestion();
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentQuiz.length - 1) {
      currentQuestionIndex++;
      loadQuestion();
    }
  };

  const updateNavigationButtons = () => {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitQuiz');
    
    prevBtn.style.visibility = currentQuestionIndex === 0 ? 'hidden' : 'visible';
    
    if (currentQuestionIndex === currentQuiz.length - 1) {
      nextBtn.classList.add('hidden');
      submitBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.remove('hidden');
      submitBtn.classList.add('hidden');
    }
  };

  const submitQuiz = () => {
    // Stop timer
    clearInterval(timer);
    
    // Calculate score
    let correctAnswers = 0;
    const results = currentQuiz.map((question, index) => {
      const userAnswer = userAnswers[index];
      const isCorrect = userAnswer === question.ans;
      if (isCorrect) correctAnswers++;
      
      return {
        question: question.q,
        options: question.options,
        userAnswer: userAnswer !== null ? question.options[userAnswer] : 'Not answered',
        correctAnswer: question.options[question.ans],
        isCorrect: isCorrect
      };
    });
    
    const percentage = Math.round((correctAnswers / currentQuiz.length) * 100);
    
    // Show results
    showResults(correctAnswers, currentQuiz.length, percentage, results);
  };

  const showResults = (score, total, percentage, results) => {
    // Hide quiz interface
    document.getElementById('quizBox').classList.add('hidden');
    
    // Update results display
    document.getElementById('finalScore').textContent = score;
    document.getElementById('totalScore').textContent = total;
    document.getElementById('percentage').textContent = percentage;
    
    // Populate answer review
    const reviewContainer = document.getElementById('answerReview');
    reviewContainer.innerHTML = '';
    
    results.forEach((result, index) => {
      const reviewItem = document.createElement('div');
      reviewItem.className = `review-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
      
      reviewItem.innerHTML = `
        <div class="review-question">Q${index + 1}: ${result.question}</div>
        <div class="review-answers">
          <div class="your-answer">Your answer: ${result.userAnswer}</div>
          <div class="correct-answer">Correct answer: ${result.correctAnswer}</div>
        </div>
      `;
      
      reviewContainer.appendChild(reviewItem);
    });
    
    // Show results container
    document.getElementById('resultBox').classList.remove('hidden');
  };

  const resetQuiz = () => {
    // Reset to quiz setup
    document.getElementById('resultBox').classList.add('hidden');
    document.getElementById('quizSetup').classList.remove('hidden');
    
    // Don't clear the form selections - keep them for easy retry
    // Reset quiz data
    currentQuiz = [];
    userAnswers = [];
    currentQuestionIndex = 0;
  };

  const newQuiz = () => {
    // Reset to quiz setup and clear form
    document.getElementById('resultBox').classList.add('hidden');
    document.getElementById('quizSetup').classList.remove('hidden');
    
    // Clear form
    document.getElementById('subjectSel').value = '';
    document.getElementById('topicSel').innerHTML = '<option value="">Choose Topic</option>';
    document.getElementById('topicSel').disabled = true;
    document.getElementById('startQuiz').disabled = true;
    
    // Reset quiz data
    currentQuiz = [];
    userAnswers = [];
    currentQuestionIndex = 0;
  };

  const showQuizError = (message) => {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'quiz-error';
    errorDiv.style.cssText = `
      background: var(--color-error);
      color: white;
      padding: var(--space-12);
      border-radius: var(--radius-base);
      margin: var(--space-16) 0;
      text-align: center;
    `;
    errorDiv.textContent = message;
    
    const setupForm = document.querySelector('.setup-form');
    setupForm.insertBefore(errorDiv, setupForm.firstChild);
    
    setTimeout(() => errorDiv.remove(), 5000);
  };

  return { init, selectAnswer };
})();

// Motivation Module for Motivation Corner
const motivationModule = (() => {
  let videoLoaded = false;

  const init = () => {
    setupRefreshButton();
    loadRandomQuote();
  };

  const setupRefreshButton = () => {
    const refreshBtn = document.getElementById('refreshQuote');
    refreshBtn.addEventListener('click', refreshMotivation);
  };

  const loadRandomQuote = () => {
    const quotes = APP_DATA.quotes;
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    const quoteElement = document.getElementById('quoteText');
    quoteElement.style.opacity = '0';
    
    setTimeout(() => {
      quoteElement.textContent = randomQuote;
      quoteElement.style.opacity = '1';
      quoteElement.classList.add('fade-in');
    }, 200);
  };

  const loadVideo = () => {
    if (videoLoaded) return;
    
    const videos = APP_DATA.videos;
    const randomVideo = videos[Math.floor(Math.random() * videos.length)];
    
    const videoElement = document.getElementById('motivationVid');
    videoElement.src = randomVideo;
    videoLoaded = true;
  };

  const refreshMotivation = () => {
    loadRandomQuote();
    
    // Also refresh video
    const videos = APP_DATA.videos;
    const randomVideo = videos[Math.floor(Math.random() * videos.length)];
    const videoElement = document.getElementById('motivationVid');
    videoElement.src = randomVideo;

    // Show feedback
    const btn = document.getElementById('refreshQuote');
    const originalText = btn.textContent;
    btn.textContent = '✨ Refreshed!';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
    }, 1500);

    // 🔗 Fetch quote and video URL from LLM or external API
  };

  return { init, loadVideo };
})();

// Add CSS animations dynamically
const addAnimationStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
};

// Initialize the application when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  addAnimationStyles();
  App.init();
  
  // Start emotion detection for Class 10 after a delay
  setTimeout(() => {
    if (window.emotionDetection) {
      window.emotionDetection.startEmotionDetection(10);
    }
  }, 2000);
});

// Expose modules to global scope for event handlers
window.chatModule = chatModule;
window.notesModule = notesModule;
window.quizModule = quizModule;
window.motivationModule = motivationModule;