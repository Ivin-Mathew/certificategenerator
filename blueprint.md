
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

### Design and Styling
- **Layout:** A clean, intuitive, and mobile-responsive layout.
- **Color Palette:** A modern and visually appealing color scheme.
- **Typography:** Expressive and readable fonts.
- **Iconography:** Clear and meaningful icons to guide the user.
- **Interactivity:** Smooth and responsive user interactions.

## Development Plan

### Current Task: Initial Setup and UI

1.  **Install Dependencies:**
    - `pdf-lib`: For creating and modifying PDF documents.
    - `xlsx`: For parsing Excel files.
    - `jszip`: For creating zip archives of the generated certificates.
    - `react-color`: For providing a color picker for font colors.
    - `react-rnd`: For creating draggable and resizable text boxes.
2.  **Create UI Components:**
    - **FileUploader:** A reusable component for file uploads.
    - **CertificateEditor:** The main component that will house the certificate template and the draggable text boxes.
    - **StyleEditor:** A sidebar or modal component for editing the style of the selected text box.
    - **Header:** A header component with the application title and navigation.
3.  **Implement Core UI:**
    - Set up the main page layout with areas for uploading the certificate, data, and fonts.
    - Display the uploaded certificate template in the `CertificateEditor`.
    - Implement the functionality to add new text boxes to the `CertificateEditor`.
