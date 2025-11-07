# Empire Locs & Cut Website

A professional, responsive website for Empire Locs & Cut barbershop.

## Setup Instructions

1. **File Structure**
   ```
   your-project/
   ├── index.html
   ├── index.css
   ├── script.js
   └── assets/
       ├── shop-banner.jpg
       ├── customer1.jpg
       ├── customer2.jpg
       ├── customer3.jpg
       ├── customer4.jpg
       └── customer5.jpg
   ```

2. **Add Your Images**
   - Place your images in the `assets` folder
   - Update the image filenames in `index.html` if needed

3. **Update Contact Information**
   - In `index.html`, replace `YOUR_PHONE_NUMBER` with your WhatsApp number (format: 447123456789)
   - Update social media links in the contact section
   - Replace `YOUR_GOOGLE_PLACE_ID` with your actual Google Place ID

## Google Reviews Integration

To display real Google reviews on your website:

### Step 1: Get Your Google Place ID
1. Go to https://developers.google.com/maps/documentation/places/web-service/place-id
2. Search for your business
3. Copy your Place ID

### Step 2: Get Google API Key
1. Go to https://console.cloud.google.com/
2. Create a new project (or use existing)
3. Enable "Places API"
4. Create credentials (API Key)
5. Restrict the API key to your website domain for security

### Step 3: Update the Code
In `script.js`, replace:
- `YOUR_PLACE_ID` with your actual Place ID
- `YOUR_API_KEY` with your API key

### Step 4: Enable the Reviews
Uncomment this line in `script.js`:
```javascript
// loadGoogleReviews();
```
Change it to:
```javascript
loadGoogleReviews();
```

### Important Security Note
For production websites, it's recommended to use a backend proxy to make API calls instead of exposing your API key in the frontend. This prevents unauthorized use of your API key.

## Mobile Responsiveness

The website is fully responsive:
- On mobile devices, the navigation menu collapses to a hamburger menu on the left
- All sections stack vertically on smaller screens
- Touch-friendly buttons and links

## Customization

### Colors
The main brand color is `#f4d03f` (gold/yellow). You can change this in `index.css` by searching and replacing this color code.

### Content
Update text content directly in `index.html`:
- Services lists
- Contact information
- Hours of operation
- Social media links

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Questions?

For any issues or questions, refer to the Google Places API documentation:
https://developers.google.com/maps/documentation/places/web-service/overview