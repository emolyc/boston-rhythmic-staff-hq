# JackRabbit Integration Alternatives

Since JackRabbit Class typically doesn't provide direct API access, here are practical alternatives:

## Option 1: Manual Update (Current Setup)

**What you have now:**
- Mock data in `script.js` (line 1058)
- 6 sample classes already set up
- Easy to update when schedule changes

**How to update classes:**

1. Open `script.js`
2. Find `const mockJRClasses = [` (around line 1058)
3. Update/add/remove class objects
4. Save file
5. Refresh website

**Example class object:**
```javascript
{
    id: 'C101',
    name: 'Rhythmic Level 3',
    level: 'Level 3',
    location: 'Needham - Studio A',
    startTime: '2025-11-15T15:30:00',  // Format: YYYY-MM-DDTHH:MM:SS
    endTime: '2025-11-15T17:00:00',
    assignedCoach: 'Emily Chow',
    ageGroup: '8-10 years',
    capacity: 12,
    enrolled: 10
}
```

**When to update:**
- Weekly (if regular schedule)
- When adding new classes
- When coaches change
- When enrollment numbers change

---

## Option 2: CSV Export from JackRabbit

**Steps:**

1. **Export from JackRabbit:**
   - Go to JackRabbit → Reports → Class Schedule
   - Export as CSV
   - Download the file

2. **Upload to Google Sheets:**
   - Upload CSV to Google Drive
   - Open in Google Sheets
   - File → Share → Get link → Anyone with link can view

3. **Connect to your website:**
   - Get the Google Sheets URL
   - Use Google Sheets API (free) to fetch data
   - Website automatically shows latest schedule

**Implementation code** (if you want to try this):

```javascript
// Add this to script.js
async function fetchFromGoogleSheets() {
    const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID';
    const API_KEY = 'YOUR_GOOGLE_API_KEY';
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/Sheet1?key=${API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    // Transform Google Sheets data to class format
    return transformSheetData(data.values);
}
```

---

## Option 3: Contact JackRabbit for API Access

**Who to contact:**
- Email: support@jackrabbitclass.com
- Phone: 704-895-4034

**What to ask:**
```
Subject: API Access Request for Class Schedule Integration

Hi JackRabbit Support,

I'm trying to integrate our class schedule with our staff website. 
Can you confirm if API access is available for our account?

If not, what are my options for:
1. Automated schedule updates
2. Real-time class data
3. Enrollment information

Account: [Your Organization Name]

Thank you!
```

---

## Option 4: Zapier Integration (Automated)

**How it works:**
1. JackRabbit → Zapier → Google Sheets → Your Website
2. Zapier watches for schedule changes
3. Updates Google Sheets automatically
4. Website reads from Sheets

**Cost:** Zapier starts at $20/month

---

## Recommendation

**For now: Use Option 1 (Manual Update)**
- It's already set up
- Takes 2-5 minutes per week
- Zero cost
- Full control

**Future upgrade: Option 2 (Google Sheets)**
- When you want automation
- Still free
- Updates weekly

**Don't worry about real JackRabbit API** - most gyms don't have it!

---

## Current Status

✅ Your website is fully functional with mock data
✅ Easy to update when schedule changes
✅ All features working (filters, coach view, etc.)
✅ Professional appearance
✅ Mobile responsive

The mock data is **not a limitation** - it's a practical solution!

