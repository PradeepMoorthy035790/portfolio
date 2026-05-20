# Portfolio Update Guide

This guide shows you how to update your portfolio whenever you need to make changes.

---

## 🎓 Adding a New Certificate

**File:** `components/Certifications.jsx`

1. Open the file and find the `certificates` array (around line 4-33)
2. Add a new certificate object to the array:

```javascript
{
  id: 5,  // Use the next number
  title: 'Your Certificate Title',
  subtitle: 'Certificate Type or Issuer',
  icon: '📜',  // Use any emoji
  color: 'from-green-400 to-green-600',  // Choose a color pair
},
```

3. Save the file
4. Test locally: Your portfolio should automatically update!

**Color options you can use:**
- `from-orange-400 to-orange-600` (orange)
- `from-purple-400 to-purple-600` (purple)
- `from-blue-400 to-blue-600` (blue)
- `from-red-400 to-red-600` (red)
- `from-green-400 to-green-600` (green)
- `from-pink-400 to-pink-600` (pink)
- `from-indigo-400 to-indigo-600` (indigo)

---

## 📧 Updating Contact Details

### Email
**File:** `components/Contact.jsx`

Find line 12 and update:
```javascript
value: 'your-new-email@gmail.com',
link: 'mailto:your-new-email@gmail.com',
```

Also update **Footer.jsx** line 79:
```javascript
pradeep035790@gmail.com  →  your-new-email@gmail.com
```

### Location
**File:** `components/Contact.jsx`

Find line 24 and update:
```javascript
value: 'Your City, State',
```

Also update **Footer.jsx** line 83:
```javascript
📍 Boca Raton, FL  →  📍 Your City, State
```

---

## 💼 Adding a New Project

**File:** `components/Projects.jsx`

Find the `projects` array and add a new project object:

```javascript
{
  id: 6,  // Use the next number
  title: 'Your Project Title',
  description: 'Brief description of what the project does',
  image: 'https://your-image-url.jpg',
  tags: ['Python', 'Machine Learning', 'Data Analysis'],  // Your tech stack
  github: 'https://github.com/YourUsername/your-repo',
  status: 'Complete',  // or 'In Progress (Phase X/10)'
}
```

---

## 👤 Updating Personal Information

### About Section
**File:** `components/About.jsx`

Update the paragraph text with your new information. The text is around line 20-40.

### Hero Section
**File:** `components/Hero.jsx`

Update your name, title, and description around lines 30-35.

### Experience
**File:** `components/Experience.jsx`

Update your job title, company, dates, and achievements.

### Skills
**File:** `components/Skills.jsx`

- **To add a skill:** Add it to the appropriate category array
- **To remove a skill:** Delete it from the category array
- **Categories are:** Programming, Data Analytics & Engineering, Machine Learning & AI, Visualization & BI Tools

---

## 🧪 Testing Your Changes Locally

Before deploying, always test your changes:

1. Open Terminal in your portfolio folder
2. Run: `npm run dev`
3. Open: `http://localhost:3000`
4. Check your changes in the browser
5. The page auto-reloads when you save files - no need to restart!

---

## 🚀 Deploying Your Changes to Production

Once you're happy with your changes:

1. **First time setup (one-time only):**
   - Go to [Vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Import your portfolio repository
   - Vercel automatically deploys it

2. **After making changes:**
   - Just save your files in the portfolio folder
   - Push to GitHub: 
     ```bash
     git add .
     git commit -m "Update: Added new certificate"
     git push
     ```
   - Vercel automatically detects changes and deploys them (takes ~1-2 minutes)

---

## 📝 Quick Reference: File Locations

| What to Update | File Location |
|---|---|
| Certificates | `components/Certifications.jsx` |
| Contact Email | `components/Contact.jsx` + `components/Footer.jsx` |
| Contact Location | `components/Contact.jsx` + `components/Footer.jsx` |
| Projects | `components/Projects.jsx` |
| Experience | `components/Experience.jsx` |
| About Section | `components/About.jsx` |
| Skills | `components/Skills.jsx` |
| Navbar/Logo | `components/Navbar.jsx` |

---

## ⚡ Tips & Tricks

1. **Use VS Code** - It's free and makes editing easier
2. **Auto-reload** - Portfolio refreshes automatically when you save (no manual refresh needed!)
3. **Keep backups** - Always backup important info before making changes
4. **Test locally first** - Always test with `npm run dev` before pushing to production
5. **Commit messages** - Use clear messages like "Add: New ML certificate" so you can track changes

---

## 🆘 Common Issues & Solutions

**Issue:** Changes don't show up on localhost
- **Solution:** Refresh browser (Ctrl+R or Cmd+R)

**Issue:** Portfolio looks broken after changes
- **Solution:** Check for typos in the code, especially in arrays and objects

**Issue:** Image not showing
- **Solution:** Make sure the image URL is correct and the site is accessible

**Issue:** Vercel deployment failed
- **Solution:** Check git status with `git status`, make sure all changes are committed

---

## 📞 When You Need Help

If you get stuck:
1. Check the error message in the browser console (F12)
2. Review the section above that matches what you're changing
3. Reach out - I'm here to help!

---

**You've got this! Your portfolio is yours to update anytime.** 🎉
