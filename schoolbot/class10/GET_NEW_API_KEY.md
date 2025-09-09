# 🔑 Get New API Key - Fix Expired Key Issue

## 🚨 **Current Problem**
Your API key is **EXPIRED** and has **EXCEEDED QUOTA**. You need a new API key.

## 📋 **Step-by-Step Solution**

### **Step 1: Get a New API Key**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the new API key (starts with "AIza...")

### **Step 2: Update the Code**
1. Open `schoolbot/class10/geminiAPI.js`
2. Find line 7: `this.API_KEY = "YOUR_NEW_API_KEY_HERE";`
3. Replace `YOUR_NEW_API_KEY_HERE` with your new API key
4. Save the file

### **Step 3: Test the Fix**
1. Open `schoolbot/class10/index.html` in your browser
2. You should see: "🤖 AI Assistant is ready to help with your Class 10 questions!"
3. Try asking a question to verify it works

## 🔍 **Alternative: Use Different Model**
If you still have quota issues, the code now uses `gemini-1.0-pro` instead of `gemini-1.5-pro` which might have different limits.

## ⚠️ **Important Notes**
- **Keep your API key secure** - don't share it publicly
- **Free tier limits**: You get 15 requests per minute and 1,500 requests per day
- **Monitor usage**: Check your quota at [Google AI Studio](https://makersuite.google.com/app/apikey)

## 🆘 **Still Having Issues?**
1. Check if the API key starts with "AIza"
2. Verify the key is 39 characters long
3. Make sure you have internet connection
4. Try refreshing the page after updating the key

## 🎯 **Expected Result**
After updating the API key, you should see:
- ✅ "AI Assistant is ready to help with your Class 10 questions!"
- ✅ No more "AI Assistant is having trouble connecting" error
- ✅ Ability to ask questions and get responses 