# Un Nuevo Amanecer Website

A professional, responsive website for Un Nuevo Amanecer, Inc., a community-led climate resilience and social development nonprofit in Playa de Ponce, Puerto Rico.

## Features

- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Modern Aesthetics**: Warm, editorial design inspired by your sunrise and waves logo
- **Comprehensive Content**: 17 pages covering all aspects of your organization
- **Easy Navigation**: Hamburger menus and clear navigation structure
- **GitHub Pages Ready**: Designed specifically for static hosting on GitHub Pages

## Website Structure

### Pages Included

**About Us**
- About Us (about.html)
- Mission & Vision (mission.html)
- Where We Work (where-we-work.html)
- Leadership (leadership.html)
- Board of Directors (board.html)
- Non-profit Status (nonprofit-status.html)

**Our Work**
- Our Work Overview (our-work.html)
- Resilience Hub (resilience-hub.html)
- Social Support (social-support.html)
- Community Activities (community-activities.html)
- Community Plans (community-plans.html)
- Community Research (community-research.html)

**Get Involved**
- Get Involved Overview (get-involved.html)
- Donate (donate.html)
- Volunteer (volunteer.html)
- Partner with Us (partner.html)

**Homepage**
- Home (index.html)

## Deploying to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository (e.g., `una-website` or `un-nuevo-amanecer`)
4. Choose "Public" (required for free GitHub Pages)
5. Click "Create repository"

### Step 2: Upload Your Files

**Option A: Using GitHub Website (Easiest)**
1. On your new repository page, click "uploading an existing file"
2. Drag and drop ALL the files from the `una-website` folder
3. Write a commit message like "Initial website upload"
4. Click "Commit changes"

**Option B: Using Git Command Line**
```bash
cd /path/to/una-website
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Click "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Under "Branch", select "main" and "/ (root)"
6. Click "Save"

### Step 4: Access Your Website

After a few minutes, your website will be live at:
`https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

For example: `https://unnuevoamanecer.github.io/website/`

## Customization

### Updating Content

All content is in the HTML files. To update text, open the relevant `.html` file and edit the content between the tags.

### Changing Colors

Colors are defined in `styles.css` at the top under `:root` CSS variables. Change these values to update the color scheme site-wide:

```css
:root {
  --color-golden: #F4B940;
  --color-teal: #1D6B7F;
  /* etc. */
}
```

### Updating Logo

Replace `logo.jpg` with your own logo image. Keep the same filename or update all references in the HTML files.

## File Structure

```
una-website/
├── index.html              # Homepage
├── about.html              # About Us main page
├── mission.html            # Mission & Vision
├── where-we-work.html      # Where We Work
├── leadership.html         # Leadership team
├── board.html              # Board of Directors
├── nonprofit-status.html   # Non-profit status
├── our-work.html           # Our Work overview
├── resilience-hub.html     # Resilience Hub details
├── social-support.html     # Social Support programs
├── community-activities.html  # Community Activities
├── community-plans.html    # Community Planning initiatives
├── community-research.html # Community Research projects
├── get-involved.html       # Get Involved overview
├── donate.html             # Donation information
├── volunteer.html          # Volunteer opportunities
├── partner.html            # Partnership opportunities
├── styles.css              # All website styles
├── script.js               # Navigation and interactions
├── logo.jpg                # Organization logo
└── README.md               # This file
```

## Browser Support

The website works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Details

- **Framework**: Pure HTML, CSS, and JavaScript (no dependencies)
- **Fonts**: Google Fonts (Libre Baskerville & Nunito Sans)
- **Mobile-First**: Responsive design with mobile navigation
- **Accessibility**: WCAG-compliant structure and navigation

## Support

For questions or technical support, contact your web administrator or refer to the [GitHub Pages documentation](https://docs.github.com/en/pages).

## License

© 2026 Un Nuevo Amanecer, Inc. All rights reserved.
EIN: 38-4103847
