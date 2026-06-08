# Teacher's Guide: Using This Course

## 📋 Course Overview

This course teaches cybersecurity basics to beginners, focusing on:
- **SQL Injection** - Database attacks
- **XSS (Cross-Site Scripting)** - Client-side attacks
- **Secure coding practices** - Prevention techniques

## 🎓 Module Breakdown

### Module 1: SQL Injection (Week 1-2)
**Objectives:**
- Understand how SQL Injection works
- Identify vulnerable code
- Learn prevention techniques

**Teaching Tips:**
- Use real-world examples from news (data breaches)
- Show the difference between code and data
- Demonstrate with a simple vulnerable app
- Emphasize: "Never concatenate user input into SQL!"

**Activities:**
- Live demo with DVWA SQL Injection room
- Students write vulnerable code first
- Students fix the code
- Quiz on key concepts

### Module 2: XSS (Week 3-4)
**Objectives:**
- Understand three types of XSS
- Identify XSS vulnerabilities
- Learn defense mechanisms

**Teaching Tips:**
- Show how cookies can be stolen
- Demonstrate payload execution
- Explain why `innerHTML` is dangerous
- Show textContent as safe alternative

**Activities:**
- Live demo with WebGoat XSS lessons
- Hands-on payload crafting (in safe environment)
- DOM manipulation practice
- Challenge students to find XSS in code

### Module 3: Defense Strategies (Week 5-6)
**Objectives:**
- Apply security best practices
- Understand defense-in-depth
- Review secure coding guidelines

**Teaching Tips:**
- Show before/after code examples
- Discuss security trade-offs
- Cover HTTP security headers
- Emphasize automation (linters, SCA tools)

**Activities:**
- Code review exercises
- Fix vulnerable code samples
- Set up automated security testing
- Final project: Secure a vulnerable app

### Module 4: Hands-On Challenges (Week 7+)
**Objectives:**
- Apply all learned concepts
- Find real vulnerabilities
- Write secure solutions

**Teaching Tips:**
- Start with guided challenges
- Gradually reduce hints
- Encourage exploration
- Celebrate successes

**Activities:**
- Students complete all challenges
- Peer code reviews
- Present findings
- Discuss real-world impact

---

## 🛠️ How to Set Up a Lab Environment

### Option 1: Docker (Recommended)

**Install Docker:**
```bash
docker --version  # Verify installation
```

**Run DVWA (for SQL Injection & XSS practice):**
```bash
docker run --rm -it -p 80:80 vulnerables/web-dvwa
# Access at http://localhost
# Default: admin / password
```

**Run WebGoat (for guided lessons):**
```bash
docker run --rm -it -p 8080:8080 -p 9090:9090 webgoat/goatandwolf
# Access at http://localhost:8080/WebGoat
```

### Option 2: Online Platforms (No Setup Needed)
- **HackTheBox** - Free tier available
- **TryHackMe** - Free rooms available
- **OWASP Juice Shop** - Free online instance

---

## 📊 Assessment & Grading

### Quizzes
- 5 points per module quiz
- Focus on conceptual understanding
- Include: true/false, multiple choice, short answer

### Challenges
- 10 points per challenge completion
- Rubric:
  - Correctly identifies vulnerability (3 pts)
  - Explains exploitation method (3 pts)
  - Writes secure solution (4 pts)

### Participation
- 5 points for lab participation
- 5 points for peer reviews
- 5 points for asking questions

### Final Project (30 pts)
**Secure a Vulnerable App:**
- Students receive intentionally vulnerable code
- Find and fix all vulnerabilities
- Document findings
- Present results

**Grading Rubric:**
- Vulnerabilities identified: 10 pts
- Solutions implemented: 15 pts
- Code quality & documentation: 5 pts

---

## 🚀 Classroom Activities

### Week 1-2: SQL Injection

**Activity 1: Vulnerable App Demo (45 min)**
```
1. Show login page
2. Try normal login (works)
3. Try SQL injection payload (works!)
4. Explain why it worked
5. Show the code
6. Fix the code together
7. Test the fix
```

**Activity 2: Code Review Challenge (30 min)**
- Provide 5 code snippets
- Students identify vulnerable lines
- Discuss in pairs
- Share findings with class

**Activity 3: Write Your Own Attack (30 min)**
- Provide a vulnerable app
- Challenge students to craft SQL injection payload
- Award points for creative payloads
- Discuss impact

### Week 3-4: XSS

**Activity 1: Payload Crafting (30 min)**
- Show what XSS can do
- Students craft payloads in safe environment
- Test different payload types
- Discuss detection avoidance

**Activity 2: Prevention Techniques (30 min)**
- Show vulnerable JavaScript
- Students fix using textContent
- Demonstrate CSP headers
- Test fixes

**Activity 3: Stealing Cookies Simulation (45 min)**
- Set up a fake login page
- Students craft XSS payload
- See how cookies could be stolen
- Discuss defensive measures

### Week 5-6: Security Review

**Activity 1: Code Review Session (60 min)**
- Provide 10 code snippets
- Students identify SQL Injection + XSS
- Practice fixing
- Discuss best practices

**Activity 2: Secure Coding Checklist (30 min)**
- Walk through the checklist
- Apply to sample code
- Students create their own checklist
- Use in projects

---

## 💻 Sample Vulnerable Code Repository

Create a GitHub repo with samples:

```
project-vulnerable-apps/
├── php-login-app/       # SQL injection example
├── node-blog-app/       # XSS example
├── python-search-app/   # Both vulnerabilities
└── challenges/          # Student exercises
```

Students can fork and fix each one.

---

## 📱 Student Resources Checklist

Provide students with:
- ☐ Module PDFs (for offline reading)
- ☐ Video recordings (if teaching synchronously)
- ☐ Vulnerable code samples
- ☐ Challenge solutions (after deadline)
- ☐ Links to practice platforms
- ☐ Cheat sheets (OWASP)
- ☐ Discussion forum/Slack
- ☐ Office hours schedule

---

## 🎯 Adjusting Difficulty

### For Complete Beginners
- Add more explanations
- Provide code templates
- Use more guided challenges
- Focus on understanding (not exploitation)

### For Experienced Students
- Add advanced SQL injection (blind, time-based)
- Include DOM-based XSS
- Add CSRF, SSRF vulnerabilities
- Challenge them to find 0-days
- Assign CTF participation

---

## ⚠️ Important Ethical Guidelines

**Before Every Lab:**
1. Remind students: **Only test systems you own/authorized**
2. Explain legal consequences of unauthorized testing
3. Link to responsible disclosure policies
4. Have them sign ethics agreement

**Emphasize:**
- "Knowledge is responsibility"
- "Great power requires great ethics"
- "Protect others, not harm them"

---

## 📞 Troubleshooting

### Students Can't Access Lab
- Check Docker is running
- Verify port mappings
- Provide alternative online platforms
- Record video walkthrough

### Students Don't Understand Concepts
- Use more real-world examples
- Show visual diagrams
- Pair struggling students with strong ones
- Slow down and repeat

### Students Get Frustrated
- Celebrate small wins
- Provide hints gradually
- Show that struggle is normal
- Offer extra credit opportunities

---

## 🎓 Next Steps for Advanced Students

- **Bug Bounty Programs:** HackerOne, Bugcrowd
- **CTF Competitions:** TryHackMe, HackTheBox
- **Advanced Topics:** SSRF, CSRF, Authentication attacks
- **Real-World:** Contribute to open-source security projects

---

## 📅 Sample Syllabus (8-Week Course)

```
Week 1: SQL Injection - Basics
Week 2: SQL Injection - Advanced + Challenge 1
Week 3: XSS - Basics
Week 4: XSS - Advanced + Challenge 2
Week 5: Defense Strategies + Challenge 3
Week 6: Code Review & Best Practices + Challenge 4
Week 7: Final Project - Secure a Vulnerable App
Week 8: Presentations & Course Review
```

---

## 📞 Support

For curriculum questions:
- Review OWASP resources
- Check PortSwigger tutorials
- Consult with security professionals
- Join cybersecurity education forums

---

**Good luck teaching! Your students are lucky to have an ethical educator! 🎓🔐**
