
# Certificate Generator Application

## Overview

This application allows users to mass-generate certificates by combining a certificate template with data from an Excel sheet. Users can upload a certificate design (image or PDF), draw text boxes on it, and style them. The data for the text boxes is populated from an uploaded Excel file, where the column headers match the text box IDs.

## Features

### Core Functionality
- **Upload Certificate Template:** Users can upload a background image or PDF for the certificate.
- **Dynamic Text Boxes:** Users can draw, resize, and move text boxes over the certificate template.
- **Text Box Tagging:** Each text box can be assigned a unique ID.
- **Data Upload:** Users can upload an Excel file with certificate data. The column names in the Excel file should match the text box IDs.
- **Font Upload:** Users can upload custom `.ttf` or `.otf` font files.
- **Independent Styling:** Each text box has its own styling options, including:
    - Font family
    - Font size
    - Font color
- **Certificate Generation:** Generate multiple certificates at once based on the data from the Excel file.
- **Download Certificates:** Download the generated certificates as individual PDF files, bundled in a zip archive.

### Improved User Workflow

1.  **Step 1: Upload Template:** The user is first prompted to upload the certificate background image.
2.  **Step 2: Edit & Style:** Once the template is uploaded, the main editor view appears. Here, the user can:
    - Add new text boxes.
    - Drag, resize, and position text boxes.
    - Select a text box to open the style editor.
    - In the style editor, the user can assign a unique ID (which must match a column header in the data file) and adjust font, size, and color.
    - Upload custom fonts.
3.  **Step 3: Upload Data:** The user then uploads the Excel data sheet.
4.  **Step 4: Generate:** After a valid template and data file are provided, a "Generate & Download" button becomes active. Clicking this will create all certificates and download them as a single `.zip` file.

### Design and Styling
- **Layout:** A clean, intuitive, and mobile-responsive layout.
- **Color Palette:** A modern and visually appealing color scheme.
- **Typography:** Expressive and readable fonts.
- **Iconography:** Clear and meaningful icons to guide the user.
- **Interactivity:** Smooth and responsive user interactions.
