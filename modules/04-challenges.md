# Module 4: Hands-On Challenges

## 🎯 Challenge Overview

Test your knowledge with these real-world scenarios. Try to identify vulnerabilities and propose fixes!

---

## Challenge 1: Find the SQL Injection Vulnerability

### 🔴 Vulnerable Code

```python
# Python Flask Application
from flask import Flask, request
import sqlite3

app = Flask(__name__)

@app.route('/search')
def search_products():
    search_term = request.args.get('q')
    
    # ❌ VULNERABLE - SQL Injection
    query = f"SELECT * FROM products WHERE name LIKE '%{search_term}%'"
    
    conn = sqlite3.connect('store.db')
    cursor = conn.cursor()
    cursor.execute(query)
    results = cursor.fetchall()
    
    return {'results': results}
```

### 🎓 Questions

1. **Identify the vulnerability:**
   - What line is vulnerable?
   - How could an attacker exploit it?

2. **Write a malicious query:**
   - What would you enter in the search box to dump the entire users table?
   - What would you enter to delete all products?

3. **Fix the code:**
   - Rewrite the code using parameterized queries
   - What library should you use?

### ✅ Solution

```python
@app.route('/search')
def search_products():
    search_term = request.args.get('q')
    
    # ✅ SECURE - Parameterized Query
    query = "SELECT * FROM products WHERE name LIKE ?"
    
    conn = sqlite3.connect('store.db')
    cursor = conn.cursor()
    cursor.execute(query, (f'%{search_term}%',))
    results = cursor.fetchall()
    
    return {'results': results}
```

---

## Challenge 2: Find the XSS Vulnerability

### 🔴 Vulnerable Code

```html
<!-- HTML Comment System -->
<form id="commentForm">
    <textarea id="commentText" placeholder="Write a comment..."></textarea>
    <button type="submit">Post Comment</button>
</form>

<div id="comments"></div>

<script>
document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const comment = document.getElementById('commentText').value;
    
    // ❌ VULNERABLE - XSS Attack
    document.getElementById('comments').innerHTML += 
        '<p><strong>User:</strong> ' + comment + '</p>';
    
    // Send to server
    fetch('/api/comments', {
        method: 'POST',
        body: JSON.stringify({text: comment})
    });
});
</script>
```

### 🎓 Questions

1. **Identify the vulnerability:**
   - What line is vulnerable?
   - Why is `innerHTML` dangerous?

2. **Write an XSS payload:**
   - What would you type in the comment box to steal user cookies?
   - What would you type to redirect users to a malicious site?

3. **Fix the code:**
   - Rewrite using safe DOM methods
   - What should you use instead of `innerHTML`?

### ✅ Solution

```javascript
document.getElementById('commentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const comment = document.getElementById('commentText').value;
    
    // ✅ SECURE - Use textContent
    const commentElement = document.createElement('p');
    const userLabel = document.createElement('strong');
    userLabel.textContent = 'User: ';
    commentElement.appendChild(userLabel);
    
    const commentText = document.createElement('span');
    commentText.textContent = comment; // textContent treats as plain text
    commentElement.appendChild(commentText);
    
    document.getElementById('comments').appendChild(commentElement);
    
    // Send to server
    fetch('/api/comments', {
        method: 'POST',
        body: JSON.stringify({text: comment})
    });
});
```

---

## Challenge 3: Spot Both Vulnerabilities

### 🔴 Vulnerable Code

```php
<?php
// User Profile Edit Page

if ($_POST['action'] == 'update_profile') {
    $user_id = $_POST['user_id'];
    $bio = $_POST['bio'];
    
    // ❌ VULNERABILITY 1: SQL Injection
    $query = "UPDATE users SET bio = '" . $bio . "' WHERE id = " . $user_id;
    mysqli_query($conn, $query);
    
    // ❌ VULNERABILITY 2: XSS
    echo "<p>Profile updated! Your bio: " . $bio . "</p>";
}

// Display user profile
if ($_GET['user_id']) {
    $user_id = $_GET['user_id'];
    
    // ❌ VULNERABILITY 3: SQL Injection (again!)
    $query = "SELECT * FROM users WHERE id = " . $user_id;
    $result = mysqli_query($conn, $query);
    $user = mysqli_fetch_assoc($result);
    
    // ❌ VULNERABILITY 4: XSS (again!)
    echo "<h1>" . $user['name'] . "</h1>";
    echo "<p>" . $user['bio'] . "</p>";
}
?>
```

### 🎓 Questions

1. **How many vulnerabilities can you find?**
   - List each line that has a vulnerability
   - Classify each as SQL Injection or XSS

2. **Exploitation scenarios:**
   - How would you modify another user's bio?
   - How would you steal user sessions?

3. **Complete rewrite:**
   - Rewrite the entire code securely
   - Add input validation

### ✅ Solution

```php
<?php
// ✅ SECURE VERSION

// Input Validation
function validateUserId($id) {
    if (!filter_var($id, FILTER_VALIDATE_INT) || $id < 1) {
        throw new Exception('Invalid user ID');
    }
    return $id;
}

function validateBio($bio) {
    $bio = trim($bio);
    if (strlen($bio) > 500) {
        throw new Exception('Bio too long');
    }
    return $bio;
}

// Update Profile
if ($_POST['action'] == 'update_profile') {
    try {
        $user_id = validateUserId($_POST['user_id']);
        $bio = validateBio($_POST['bio']);
        
        // ✅ SECURE: Prepared statement
        $stmt = $conn->prepare("UPDATE users SET bio = ? WHERE id = ?");
        $stmt->bind_param("si", $bio, $user_id);
        $stmt->execute();
        
        // ✅ SECURE: HTML escape output
        echo "<p>Profile updated! Your bio: " . htmlspecialchars($bio, ENT_QUOTES, 'UTF-8') . "</p>";
    } catch (Exception $e) {
        echo "<p>Error: " . htmlspecialchars($e->getMessage()) . "</p>";
    }
}

// Display Profile
if (isset($_GET['user_id'])) {
    try {
        $user_id = validateUserId($_GET['user_id']);
        
        // ✅ SECURE: Prepared statement
        $stmt = $conn->prepare("SELECT name, bio FROM users WHERE id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows == 0) {
            echo "<p>User not found</p>";
        } else {
            $user = $result->fetch_assoc();
            // ✅ SECURE: HTML escape
            echo "<h1>" . htmlspecialchars($user['name'], ENT_QUOTES, 'UTF-8') . "</h1>";
            echo "<p>" . htmlspecialchars($user['bio'], ENT_QUOTES, 'UTF-8') . "</p>";
        }
    } catch (Exception $e) {
        echo "<p>Error: " . htmlspecialchars($e->getMessage()) . "</p>";
    }
}
?>
```

---

## Challenge 4: Secure Code Review

### 📋 Your Task

You're a security reviewer. Check this code and find ALL vulnerabilities:

```javascript
// Login API
app.post('/login', async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;
    
    // Query database
    const query = `SELECT * FROM users WHERE email = '${email}'`;
    const user = await db.execute(query);
    
    if (user && user.password === password) {
        // ✅ Create session
        res.cookie('sessionId', user.id);
        res.json({success: true, name: email});
    } else {
        res.json({success: false, error: 'Invalid email or password'});
    }
});

// Display user profile
app.get('/profile/:username', (req, res) => {
    const username = req.params.username;
    const html = `
        <h1>Welcome ${username}!</h1>
        <p>Email: ${req.query.email}</p>
    `;
    res.send(html);
});
```

### 🎓 Questions

1. **List all vulnerabilities** (hint: there are more than 5!)
2. **For each vulnerability, explain the risk**
3. **Write a secure version**

### ✅ Answer Hints

| Issue | Type | Risk |
|-------|------|------|
| `email = '${email}'` in query | SQL Injection | Database breach |
| `password === password` | Weak Auth | Plain text comparison |
| `user.password` returned | Data Leakage | Passwords exposed |
| `email` in response | XSS | Cookie stealing |
| `username` in HTML | XSS | Session hijacking |
| `req.query.email` in HTML | XSS | Defacement |

---

## 🧪 Real-World Practice Platforms

### Beginner-Friendly

1. **[DVWA](http://dvwa.co.uk/)** - Damn Vulnerable Web Application
   - Practice SQL Injection & XSS in a controlled environment
   - Free and open-source

2. **[WebGoat](https://owasp.org/www-project-webgoat/)** - OWASP
   - Interactive lessons on web security
   - Progressive difficulty

3. **[OWASP Juice Shop](https://owasp-juice.shop/)** - Modern vulnerable app
   - Learn about modern security issues
   - Gamified with a scoreboard

### Intermediate

4. **[HackTheBox](https://hackthebox.com)** - Real penetration testing
   - Web exploitation challenges
   - Realistic scenarios
   - Free tier available

5. **[TryHackMe](https://tryhackme.com)** - Guided learning
   - Step-by-step web security paths
   - Very beginner-friendly
   - Free rooms available

### Advanced

6. **[PortSwigger Web Security Academy](https://portswigger.net/web-security)** - Industry standard
   - Advanced XSS and SQLi labs
   - Free training
   - Burp Suite integration

---

## 📊 Challenge Submission

For each challenge:
1. Identify the vulnerability
2. Explain how to exploit it
3. Write secure code
4. Test your fix

**Good luck! 🚀**
