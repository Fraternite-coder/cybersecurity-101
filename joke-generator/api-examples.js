// API Examples - Different Ways to Fetch Jokes

// ============================================
// Method 1: Official Joke API (RECOMMENDED)
// ============================================
// Free, no key required, simple response

function example1_OfficialJokeAPI() {
    const API_URL = 'https://official-joke-api.appspot.com/random_joke';
    
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            console.log(`${data.setup}\n${data.punchline}`);
        })
        .catch(error => console.error('Error:', error));
}

// ============================================
// Method 2: API Ninjas (Requires Free Key)
// ============================================
// More features, requires registration

function example2_APINinjas() {
    const API_URL = 'https://api.api-ninjas.com/v1/jokes';
    const API_KEY = 'YOUR_API_KEY'; // Get from https://api-ninjas.com
    
    fetch(API_URL, {
        headers: {'X-Api-Key': API_KEY}
    })
        .then(response => response.json())
        .then(data => {
            console.log(data[0].joke); // Single joke in array
        })
        .catch(error => console.error('Error:', error));
}

// ============================================
// Method 3: JokeAPI (More Categories)
// ============================================
// Free, no key, supports filtering

function example3_JokeAPI() {
    // Get random joke (any category)
    const API_URL = 'https://v2.jokeapi.dev/joke/Any';
    
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            if (data.type === 'single') {
                console.log(data.joke);
            } else {
                console.log(`${data.setup}\n${data.delivery}`);
            }
        })
        .catch(error => console.error('Error:', error));
}

// Get specific category
function example3b_JokeAPICategory() {
    const API_URL = 'https://v2.jokeapi.dev/joke/Programming,Knock-Knock';
    
    fetch(API_URL)
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error('Error:', error));
}

// ============================================
// Method 4: Using Async/Await (Modern)
// ============================================

async function example4_AsyncAwait() {
    try {
        const API_URL = 'https://official-joke-api.appspot.com/random_joke';
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(`${data.setup}\n${data.punchline}`);
        
    } catch (error) {
        console.error('Error fetching joke:', error);
    }
}

// ============================================
// Method 5: With Request Headers
// ============================================

async function example5_WithHeaders() {
    try {
        const API_URL = 'https://official-joke-api.appspot.com/random_joke';
        
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'JokeApp/1.0'
            }
        });
        
        const data = await response.json();
        console.log(data);
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// Method 6: With Timeout
// ============================================

async function example6_WithTimeout() {
    const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), 5000)
    );
    
    try {
        const API_URL = 'https://official-joke-api.appspot.com/random_joke';
        const response = await Promise.race([fetch(API_URL), timeoutPromise]);
        const data = await response.json();
        console.log(data);
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// Method 7: Caching Jokes
// ============================================

const jokeCache = [];

async function example7_WithCache() {
    const API_URL = 'https://official-joke-api.appspot.com/random_joke';
    
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        // Store in cache
        jokeCache.push(data);
        console.log(`Cached ${jokeCache.length} jokes`);
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// Get cached joke
function getCachedJoke(index) {
    if (index < jokeCache.length) {
        return jokeCache[index];
    }
    return null;
}

// ============================================
// Method 8: Batch Fetch Multiple Jokes
// ============================================

async function example8_BatchFetch() {
    const API_URL = 'https://official-joke-api.appspot.com/jokes/10'; // Get 10 jokes
    
    try {
        const response = await fetch(API_URL);
        const jokes = await response.json();
        
        console.log(`Fetched ${jokes.length} jokes`);
        jokes.forEach((joke, index) => {
            console.log(`${index + 1}. ${joke.setup} - ${joke.punchline}`);
        });
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// ============================================
// API Comparison Table
// ============================================

/*

| API | Free | Key Required | Response Time | Features |
|----|------|--------------|----------------|----------|
| Official Joke API | ✅ | ❌ | Fast | Simple, reliable |
| API Ninjas | ✅ | ✅ | Fast | Categories, multiple |
| JokeAPI | ✅ | ❌ | Fast | Categories, blacklist |
| RapidAPI | ✅/❌ | ✅ | Medium | Multiple providers |

*/

// ============================================
// Which API to Choose?
// ============================================

/*

🥇 BEST FOR BEGINNERS:
   → Official Joke API
   → Simplest, no key needed
   → Great for learning Fetch API

🥈 BEST FOR FEATURES:
   → JokeAPI (v2)
   → Support for categories
   → Good error handling

🥉 BEST FOR PRODUCTION:
   → API Ninjas
   → Reliable API
   → Good documentation

*/
