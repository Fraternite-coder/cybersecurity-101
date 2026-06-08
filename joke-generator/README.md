# Random Joke Generator 😂

A fun, interactive joke generator that fetches random jokes from a free API!

## Features

✅ **Get Random Jokes** - Click a button to fetch jokes instantly
✅ **Copy to Clipboard** - Share your favorite jokes easily
✅ **Joke Counter** - Track how many jokes you've loaded
✅ **Loading Indicator** - User-friendly loading animation
✅ **Error Handling** - Graceful error messages
✅ **Responsive Design** - Works on desktop and mobile
✅ **No API Key Required** - Uses free public API

## How to Use

### Option 1: Open in Browser
1. Download the files (index.html, style.css, script.js)
2. Open `index.html` in your web browser
3. Click **"Get Joke"** to fetch a random joke
4. Click **"Copy Joke"** to copy it to clipboard

### Option 2: Host Online
1. Upload files to a web server
2. Access via your domain
3. Share the link with friends!

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **JavaScript (ES6)** - Async/Await, Fetch API
- **External API** - [Official Joke API](https://official-joke-api.appspot.com/)

## API Used

### Free Joke API (No Key Required)
```
Endpoint: https://official-joke-api.appspot.com/random_joke
Method: GET
Response: 
{
  "type": "general",
  "setup": "What do you call a fish without eyes?",
  "punchline": "Fsh!",
  "id": 1
}
```

## Alternative APIs

If you want to use a different API:

### Option A: API Ninjas (Requires Free Key)
```javascript
const API_URL = 'https://api.api-ninjas.com/v1/jokes?category=general';
const API_KEY = 'your-api-key';

const response = await fetch(API_URL, {
    headers: {'X-Api-Key': API_KEY}
});
```

Get free key: https://api-ninjas.com/api/jokes

### Option B: JokeAPI
```javascript
const API_URL = 'https://v2.jokeapi.dev/joke/Any';
// No key required!
```

## Code Explanation

### Fetching Data
```javascript
async function fetchJoke() {
    const response = await fetch(FREE_API_URL);
    const data = await response.json();
    // Process data
}
```

### Error Handling
```javascript
try {
    // Fetch and display
} catch (error) {
    // Show error message
    errorDiv.style.display = 'block';
}
```

### Copy to Clipboard
```javascript
navigator.clipboard.writeText(currentJoke);
```

## Learning Concepts

This project teaches:

1. **Async/Await** - Handling asynchronous operations
2. **Fetch API** - Making HTTP requests
3. **DOM Manipulation** - Updating HTML dynamically
4. **Event Handling** - Click events and listeners
5. **Error Handling** - Try/catch blocks
6. **External APIs** - Integrating third-party services
7. **Responsive Design** - Mobile-friendly CSS
8. **User Experience** - Loading states and feedback

## Customization

### Change Colors
Edit `style.css`:
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Change Font
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### Add Categories
Modify the API URL:
```javascript
const FREE_API_URL = 'https://official-joke-api.appspot.com/jokes/general/random';
```

## Troubleshooting

### "Failed to fetch"
- Check internet connection
- API might be down (unlikely for free joke API)
- Try using a different API

### CORS Error
- Your browser blocks requests to the API
- Solution: Use a different API or set up a proxy

### Copy not working
- Some browsers don't support clipboard API
- Fall back to showing an alert with the joke

## Live Demo

Try it online: (Add your hosted URL here)

## Author

Created by: **Fraternite-coder**
Education: Cybersecurity & Web Development

## License

Free to use for learning purposes!

---

**Happy joke telling! 😂**
