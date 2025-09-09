# 🔧 API Setup Guide for Class 10 Chatbot

## 🚨 Current Issue
The chatbot is showing "AI Assistant is having trouble connecting" because the Gemini API key is not properly configured.

## 📋 Steps to Fix

### 1. Get a Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key (starts with "AIza...")

### 2. Configure the API Key
1. Open `geminiAPI.js` in the class10 folder
2. Find line 7: `this.API_KEY = "AIzaSyB8ft4NoqL51t74o2l0R9CE4WMvn81fIFA";`
3. Replace the placeholder with your actual API key:
   ```javascript
   this.API_KEY = "YOUR_ACTUAL_API_KEY_HERE";
   ```

### 3. Test the Configuration
1. Open the chatbot in your browser
2. Open browser console (F12)
3. Run: `window.checkAPIKey()`
4. You should see: "✅ API key appears to be properly configured"

### 4. Verify the Fix
- The chatbot should now show: "🤖 AI Assistant is ready to help with your Class 10 questions!"
- You should be able to ask questions and get responses

## 🔍 Debug Commands
- `window.debugClass10API()` - Shows detailed API status
- `window.checkAPIKey()` - Validates API key configuration

## ⚠️ Important Notes
- Keep your API key secure and don't share it publicly
- The API key should start with "AIza"
- Make sure you have internet connection
- Refresh the page after updating the API key

## 🆘 Still Having Issues?
1. Check browser console for error messages
2. Verify your API key is valid and active
3. Ensure you have a stable internet connection
4. Try refreshing the page after configuration 