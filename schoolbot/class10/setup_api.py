#!/usr/bin/env python3
"""
API Key Setup Script for Class 10 Chatbot
This script helps you configure the Gemini API key properly.
"""

import os
import re

def update_api_key():
    """Update the API key in geminiAPI.js"""
    
    print("🔧 Class 10 Chatbot API Setup")
    print("=" * 40)
    
    # Get API key from user
    print("\n📋 Step 1: Get your Gemini API Key")
    print("1. Go to: https://makersuite.google.com/app/apikey")
    print("2. Sign in with your Google account")
    print("3. Click 'Create API Key'")
    print("4. Copy the generated API key")
    
    api_key = input("\n🔑 Enter your Gemini API key (starts with 'AIza'): ").strip()
    
    # Validate API key format
    if not api_key.startswith('AIza'):
        print("❌ Error: API key should start with 'AIza'")
        print("Please check your API key and try again.")
        return False
    
    if len(api_key) < 30:
        print("❌ Error: API key seems too short")
        print("Please check your API key and try again.")
        return False
    
    # Read the current file
    try:
        with open('geminiAPI.js', 'r', encoding='utf-8') as f:
            content = f.read()
    except FileNotFoundError:
        print("❌ Error: geminiAPI.js not found in current directory")
        return False
    
    # Update the API key
    old_pattern = r'this\.API_KEY\s*=\s*"[^"]*"'
    new_line = f'this.API_KEY = "{api_key}";'
    
    if re.search(old_pattern, content):
        new_content = re.sub(old_pattern, new_line, content)
        
        # Write the updated content
        try:
            with open('geminiAPI.js', 'w', encoding='utf-8') as f:
                f.write(new_content)
            print("\n✅ API key updated successfully!")
            print(f"Key: {api_key[:10]}...{api_key[-4:]}")
            return True
        except Exception as e:
            print(f"❌ Error writing file: {e}")
            return False
    else:
        print("❌ Error: Could not find API_KEY line in geminiAPI.js")
        return False

def test_configuration():
    """Test if the configuration is correct"""
    print("\n🧪 Testing Configuration...")
    
    try:
        with open('geminiAPI.js', 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if API key is properly set
        api_key_match = re.search(r'this\.API_KEY\s*=\s*"([^"]*)"', content)
        if api_key_match:
            api_key = api_key_match.group(1)
            if api_key.startswith('AIza') and len(api_key) > 30:
                print("✅ API key format looks correct")
                print(f"Key: {api_key[:10]}...{api_key[-4:]}")
                return True
            else:
                print("❌ API key format is incorrect")
                return False
        else:
            print("❌ Could not find API key in file")
            return False
    except Exception as e:
        print(f"❌ Error reading file: {e}")
        return False

def main():
    """Main function"""
    print("🚀 Welcome to Class 10 Chatbot API Setup!")
    
    # Check current configuration
    print("\n📊 Current Configuration:")
    if test_configuration():
        print("✅ API key is already configured")
        choice = input("\nDo you want to update it? (y/n): ").lower()
        if choice != 'y':
            print("👋 Setup cancelled. Your existing configuration will be used.")
            return
    else:
        print("❌ API key needs to be configured")
    
    # Update API key
    if update_api_key():
        print("\n🎉 Setup completed successfully!")
        print("\n📝 Next Steps:")
        print("1. Open index.html in your browser")
        print("2. Refresh the page")
        print("3. You should see: '🤖 AI Assistant is ready to help with your Class 10 questions!'")
        print("4. Try asking a question to test the chatbot")
        
        # Test the new configuration
        print("\n🧪 Testing new configuration...")
        if test_configuration():
            print("✅ Configuration test passed!")
        else:
            print("❌ Configuration test failed. Please check the file manually.")
    else:
        print("\n❌ Setup failed. Please try again or configure manually.")

if __name__ == "__main__":
    main() 