# Meta Pixel Integration Guide

## 📊 Setup Instructions

### Step 1: Get Your Pixel ID from Meta Business Suite

1. Go to **Meta Business Suite**: https://business.facebook.com
2. Click **Events Manager** (from left menu)
3. Click **"Connect Data Sources"** or **"+"**
4. Select **"Web"** → **"Meta Pixel"**
5. Name it: `TRANEX Website Pixel`
6. Click **"Create Pixel"**
7. **Copy the Pixel ID** (e.g., `123456789012345`)

---

### Step 2: Add Pixel ID to Your Website

1. Open `index.html`
2. Find this line (around line 18):
   ```javascript
   fbq('init', 'YOUR_PIXEL_ID'); // <-- Replace YOUR_PIXEL_ID here!
   ```
3. Replace `YOUR_PIXEL_ID` with your actual Pixel ID:
   ```javascript
   fbq('init', '123456789012345'); // Your actual ID
   ```
4. Also replace it in the `<noscript>` tag (line ~23):
   ```html
   <img ... src="https://www.facebook.com/tr?id=123456789012345&ev=PageView..."/>
   ```

---

### Step 3: Verify Pixel is Working

1. **Install Meta Pixel Helper** Chrome Extension:
   - https://chrome.google.com/webstore (search "Meta Pixel Helper")
   
2. **Test on your website**:
   - Open your website
   - Click the Pixel Helper icon
   - Should show green checkmark ✅
   
3. **Test Events**:
   - Add a product to cart → should fire **"AddToCart"**
   - Open cart → should fire **"InitiateCheckout"**
   - Click "Send to WhatsApp" → should fire **"Contact"** + **"Lead"**

---

## 🎯 Events Being Tracked

### Automatic Events:
- ✅ **PageView** - Every page load
- ✅ **ViewContent** - When user scrolls to products section

### User Action Events:
- ✅ **AddToCart** - When user adds product to cart
  - Tracks: product name, price, ID, currency
  
- ✅ **InitiateCheckout** - When user opens cart modal
  - Tracks: cart items, total value, quantity
  
- ✅ **Contact** - When user sends WhatsApp message
  - Tracks: order details, total value
  
- ✅ **Lead** - Also tracked on WhatsApp send
  - For lead generation campaigns

---

## 📈 View Events in Meta

1. Go to **Events Manager**
2. Click your **Pixel**
3. Click **"Test Events"** tab
4. Perform actions on your website
5. See events appear in real-time!

---

## 🎯 Using Pixel Data

### 1. Create Custom Audiences:
- **People who added to cart** (but didn't purchase)
- **People who viewed products**
- **People who visited website**

### 2. Create Lookalike Audiences:
- Based on people who sent WhatsApp messages
- Based on people who added to cart

### 3. Optimize Ad Campaigns:
- Use **"Conversions"** objective
- Optimize for **"Contact"** or **"Lead"** events
- Track ROAS (Return on Ad Spend)

---

## 🔍 Troubleshooting

**Problem: No events showing**
- Check Pixel ID is correct
- Check browser console for errors
- Make sure you're using Live Server (not file://)

**Problem: Events fire but no data**
- Check `data.json` is loading correctly
- Open browser console, type `siteData` to verify

**Problem: Duplicate events**
- Normal if you have Pixel Helper installed
- Check Events Manager for accurate count

---

## 📱 WhatsApp Integration

When customer clicks **"Send Order via WhatsApp"**:

1. **Meta Pixel fires**:
   - `Contact` event (with order details)
   - `Lead` event (for lead gen)

2. **WhatsApp opens** with pre-filled message

3. **You receive** the order on WhatsApp

4. **Meta tracks** this as a conversion!

---

## 🚀 Advanced: Conversion API (Optional)

For even better tracking, you can set up **Conversions API**:
- Tracks events server-side
- More accurate (bypasses ad blockers)
- Requires backend integration

---

**Need help?** Contact Meta Support or check: https://www.facebook.com/business/help/952192354843755

---

**Created for TRANEX Sports Landing Page** 🏋️
