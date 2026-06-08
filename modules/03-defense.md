# Module 3: Defense & Prevention Strategies

## 🛡️ Secure Coding Checklist

### For SQL Injection Prevention

- [ ] **Always use prepared statements/parameterized queries**
- [ ] Validate input (whitelist allowed characters)
- [ ] Use ORM frameworks when possible
- [ ] Apply the principle of least privilege (database user shouldn't have admin rights)
- [ ] Never concatenate user input into SQL queries
- [ ] Enable SQL error messages hiding in production
- [ ] Use Web Application Firewalls (WAF)

### For XSS Prevention

- [ ] **HTML-escape all user-generated output**
- [ ] Use textContent instead of innerHTML
- [ ] Implement Content Security Policy (CSP) headers
- [ ] Use template engines with auto-escaping
- [ ] Validate input on client AND server
- [ ] Keep frameworks/libraries updated
- [ ] Never trust user input

## 🔐 Defense in Depth

```
┌─────────────────────────────────────────┐
│  Layer 1: Input Validation              │
│  (Check what comes IN)                  │
├─────────────────────────────────────────┤
│  Layer 2: Secure Processing             │
│  (Process safely)                       │
├─────────────────────────────────────────┤
│  Layer 3: Output Encoding               │
│  (Check what goes OUT)                  │
├─────────────────────────────────────────┤
│  Layer 4: Browser Protections (CSP)     │
│  (Browser-level defense)                │
└─────────────────────────────────────────┘
```

## 📋 Complete Secure Code Example

### Secure PHP Application

```php
<?php
// ✅ SECURE WEB APPLICATION

// 1. INPUT VALIDATION
function validateUsername($username) {
    // Allow only alphanumeric and underscore, 3-20 characters
    if (!preg_match('/^[a-zA-Z0-9_]{3,20}$/', $username)) {
        throw new Exception('Invalid username format');
    }
    return $username;
}

function validateEmail($email) {
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new Exception('Invalid email format');
    }
    return $email;
}

// 2. SECURE LOGIN (Prevents SQL Injection)
function loginUser($username, $password) {
    $username = validateUsername($username);
    
    // Use prepared statement - PREVENTS SQL INJECTION
    $stmt = $conn->prepare("SELECT id, password_hash FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();
    
    if (!$user || !password_verify($password, $user['password_hash'])) {
        throw new Exception('Invalid credentials');
    }
    
    return $user['id'];
}

// 3. SECURE OUTPUT (Prevents XSS)
function displayUserProfile($username, $bio) {
    $username = htmlspecialchars($username, ENT_QUOTES, 'UTF-8');
    $bio = htmlspecialchars($bio, ENT_QUOTES, 'UTF-8');
    
    echo "<h1>Profile: " . $username . "</h1>";
    echo "<p>Bio: " . $bio . "</p>";
}

// 4. SECURE COMMENTS (Prevents Stored XSS)
function saveComment($user_id, $comment_text) {
    // Input validation
    if (strlen($comment_text) > 500) {
        throw new Exception('Comment too long');
    }
    
    // Prepared statement - prevents SQL injection
    $stmt = $conn->prepare("INSERT INTO comments (user_id, text) VALUES (?, ?)");
    $stmt->bind_param("is", $user_id, $comment_text);
    $stmt->execute();
}

function displayComments($post_id) {
    $stmt = $conn->prepare("SELECT user_id, text FROM comments WHERE post_id = ?");
    $stmt->bind_param("i", $post_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    while ($comment = $result->fetch_assoc()) {
        // HTML escape when displaying - prevents XSS
        echo "<p>" . htmlspecialchars($comment['text'], ENT_QUOTES, 'UTF-8') . "</p>";
    }
}
?>
```

### Secure JavaScript (Frontend)

```javascript
// ✅ SECURE JAVASCRIPT

// 1. Input Validation
function validateInput(input, pattern) {
    if (!pattern.test(input)) {
        alert('Invalid input');
        return false;
    }
    return true;
}

// 2. Safe DOM Manipulation (prevents XSS)
function displayUserComment(comment) {
    // ❌ WRONG: innerHTML = comment;
    // ✅ RIGHT: Use textContent
    document.getElementById('comment-box').textContent = comment;
}

// 3. Sanitize URLs
function isSafeURL(url) {
    const allowedDomains = ['example.com', 'trusted-site.com'];
    try {
        const urlObj = new URL(url);
        return allowedDomains.includes(urlObj.hostname);
    } catch {
        return false;
    }
}

// 4. Safe AJAX Requests
function fetchUserData(userId) {
    // Validate before sending
    if (!/^\d+$/.test(userId)) {
        console.error('Invalid user ID');
        return;
    }
    
    fetch(`/api/user/${userId}`)
        .then(response => response.json())
        .then(data => {
            // Display safely
            document.getElementById('name').textContent = data.name;
            document.getElementById('email').textContent = data.email;
        });
}
```

### HTTP Security Headers

```
# Add these headers to your server responses

Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
Referrer-Policy: strict-origin-when-cross-origin
```

## 🧪 Testing Your Security

### Manual Testing Checklist

```
[ ] SQL Injection Tests:
    [ ] Try: ' OR '1'='1
    [ ] Try: admin' --
    [ ] Try: ' UNION SELECT * FROM users --
    
[ ] XSS Tests:
    [ ] Try: <script>alert('XSS')</script>
    [ ] Try: <img src=x onerror="alert('XSS')">
    [ ] Try: <svg onload="alert('XSS')">
    
[ ] Authentication Tests:
    [ ] Can you login without password?
    [ ] Can you access other users' data?
    [ ] Are passwords hashed?
```

## 🎓 Key Principles

1. **Never Trust User Input** - Always validate and escape
2. **Defense in Depth** - Multiple layers of security
3. **Fail Securely** - If validation fails, deny access
4. **Keep It Simple** - Complex code = more bugs
5. **Stay Updated** - Patch frameworks and libraries
6. **Test Security** - Include security tests in CI/CD

## 🔗 Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [SANS Top 25](https://www.sans.org/top25-software-errors/)

---

**Next:** [Module 4: Hands-on Challenges](./04-challenges.md)
