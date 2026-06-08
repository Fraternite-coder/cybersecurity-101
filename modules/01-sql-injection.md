# Module 1: SQL Injection (SQLi) Basics

## 🎯 What is SQL Injection?

SQL Injection is a code injection attack where an attacker inserts malicious SQL code into an input field, allowing them to:
- Read sensitive data from the database
- Modify or delete data
- Bypass authentication
- Execute arbitrary commands

## 🔴 Real-World Example

### Vulnerable Code (PHP)

```php
<?php
// ❌ VULNERABLE CODE - DO NOT USE IN PRODUCTION
$username = $_GET['username'];
$password = $_GET['password'];

$query = "SELECT * FROM users WHERE username = '" . $username . "' AND password = '" . $password . "'";
$result = mysqli_query($conn, $query);
?>
```

### How Attack Works

**Normal Input:**
```
username: admin
password: password123

Generated Query:
SELECT * FROM users WHERE username = 'admin' AND password = 'password123'
```

**Malicious Input (SQL Injection):**
```
username: admin' --
password: anything

Generated Query:
SELECT * FROM users WHERE username = 'admin' --' AND password = 'anything'

// The -- comments out the password check!
// Result: Attacker logs in as admin WITHOUT the password!
```

## 🔓 Another Attack Example

**Bypassing Login:**
```
username: ' OR '1'='1
password: ' OR '1'='1

Generated Query:
SELECT * FROM users WHERE username = '' OR '1'='1' AND password = '' OR '1'='1'

// '1'='1' is always TRUE, so it returns all users!
```

## 🛡️ How to Prevent SQL Injection

### ✅ Solution 1: Use Prepared Statements (Parameterized Queries)

**Secure PHP Code with MySQLi:**
```php
<?php
// ✅ SECURE CODE
$username = $_GET['username'];
$password = $_GET['password'];

// Prepared statement
$stmt = $conn->prepare("SELECT * FROM users WHERE username = ? AND password = ?");
$stmt->bind_param("ss", $username, $password);
$stmt->execute();
$result = $stmt->get_result();
?>
```

**Why it works:** The `?` placeholders separate SQL code from data. The database engine knows which part is code and which is data.

### ✅ Solution 2: Use ORM (Object-Relational Mapping)

**Secure Python Code with SQLAlchemy:**
```python
from sqlalchemy import text

# ✅ SECURE - Using parameterized query
user = db.session.execute(
    text("SELECT * FROM users WHERE username = :username AND password = :password"),
    {"username": username, "password": password}
)
```

### ✅ Solution 3: Input Validation & Sanitization

```php
<?php
// Validate input
$username = filter_var($_GET['username'], FILTER_SANITIZE_STRING);

// Check length
if (strlen($username) > 50 || strlen($username) < 1) {
    die("Invalid username");
}
?>
```

## 🎓 Key Takeaways

| Concept | Explanation |
|---------|-------------|
| **SQL Injection** | Inserting malicious SQL code into input fields |
| **Prepared Statements** | Separate SQL code from user data (BEST) |
| **Input Validation** | Check format and length of inputs |
| **Escaping** | Remove special characters (NOT RECOMMENDED alone) |

## 🔗 Resources

- [OWASP SQL Injection](https://owasp.org/www-community/attacks/SQL_Injection)
- [PortSwigger SQL Injection](https://portswigger.net/web-security/sql-injection)
- [CWE-89: SQL Injection](https://cwe.mitre.org/data/definitions/89.html)

## ✅ Quiz Time!

**Q1: What does the `--` do in SQL?**
- A) Starts a comment
- B) Deletes data
- C) Ends a statement

**Answer:** A) Starts a comment (lines after `--` are ignored)

**Q2: Which is the MOST secure method?**
- A) Input validation
- B) Prepared statements
- C) Escaping special characters

**Answer:** B) Prepared statements (completely separates code from data)

---

**Next:** [Module 2: XSS (Cross-Site Scripting)](./02-xss.md)
