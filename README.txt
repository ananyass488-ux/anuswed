BCSL504 WEB TECHNOLOGY LAB – ASSIGNMENT 1
Resume & Bio-data Website – Ananya S

FILES
- index.html       Home page
- about.html       About page
- education.html   Education page
- skills.html      Skills and academic project page
- biodata.html     Personal bio-data page
- contact.html     Contact page
- style.css        Common responsive styling
- script.js        jQuery interactions

HOW TO RUN ON WINDOWS
1. Extract this ZIP file.
2. Open Visual Studio Code.
3. Select File > Open Folder and choose the extracted folder.
4. Open index.html.
5. Right-click inside index.html and choose "Open with Live Server" (if Live Server extension is installed).
   Alternatively, double-click index.html to open it in a browser.
6. Use the navigation menu to open all six pages.

IMPORTANT PERSONALISATION
- Replace the AS profile placeholder with your own photo named profile.jpg.
  Put profile.jpg in this same folder. To use it, replace the div with class="profile-photo"
  in index.html with:
  <img class="profile-photo" src="profile.jpg" alt="Ananya S profile photo">
  Add object-fit: cover; to .profile-photo in style.css if using the image.
- Add your actual email address and phone number in contact.html.
- Review the bio-data details and languages in biodata.html; edit anything that is not correct.
- Do not publish private contact details unless you want them public.

HOSTING ON GITHUB PAGES
1. Sign in to GitHub and create a new public repository, e.g. ananya-resume.
2. Upload all files from this folder (not the ZIP itself) to the repository root.
3. Open repository Settings > Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for deployment and open the URL shown in Settings > Pages.
7. Test Home, About, Education, Skills, Bio-data and Contact links on the live website.

NOTE
This is a static website. GitHub Pages supports it. The contact form is a front-end demonstration only;
it displays a confirmation message and does not send or store messages on a server.
