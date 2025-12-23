# QR Utility Pro

A clean, professional, and responsive **QR Code Generator** built with
**React**, **Vite**, and **Bootstrap**.\
The project focuses on enterprise-grade export capabilities, precise
output control, and a polished, Material-inspired user experience across
desktop and large-screen devices.

QR Utility Pro combines robust QR generation logic with thoughtful UX
design, including multiple QR data types, high-quality raster and vector
exports, DPI-aware sizing, dark/light theme support, and production-safe
performance limits.

## Features

-   Multiple QR content types (Text / URL, Email, Phone, SMS)\
-   Live QR preview with accurate error-correction visualization\
-   Error correction level control (L, M, Q, H)\
-   Professional export formats:
    -   **PNG** and **JPG** (pixel-accurate raster output)
    -   **SVG** (true vector, infinite scalability)
    -   **PDF (vector-based)** with extremely small file size\
-   Controlled export presets for:
    -   Pixel size (up to 3000px)
    -   DPI (up to 1000 DPI, metadata-safe for raster, physical sizing
        for PDF)
-   Guaranteed sharp output with no blur or scaling artifacts\
-   Memory-safe export logic with graceful handling of large sizes\
-   Google-Material-style **Dark Pro UI** using Bootstrap only\
-   Animated theme toggle with sun/moon icons (Bootstrap Icons)\
-   Automatic system theme detection on first load\
-   Smooth background and surface color transitions on theme change\
-   Accessible, keyboard-friendly, and responsive layout\
-   Zero external CSS frameworks (Bootstrap utilities only)

## Technology Stack

-   **React** (Vite + JSX)\
-   **Bootstrap** (layout, utilities, theming)\
-   **Bootstrap Icons** (theme toggle icons)\
-   **JavaScript (ES Modules)**\
-   **qrcode** (core QR generation engine)\
-   **qrcode.react** (preview rendering)\
-   **jsPDF + svg2pdf.js** (true vector PDF export)

## Getting Started

### 1. Install dependencies

``` bash
npm install
```

### 2. Start the development server

``` bash
npm run dev
```

The app will be available at:

    http://localhost:5173/

## Project Structure

    src/
      components/
        Header.jsx
        Footer.jsx
        ThemeToggle.jsx
        QRForm.jsx
        QRPreview.jsx
      utils/
        qrPayloadBuilder.js
      App.jsx
      main.jsx

This structure keeps **QR generation logic**, **export workflows**, **UI
components**, and **theme management** clearly separated, making the
project easy to maintain, debug, and extend.

## Build for Production

``` bash
npm run build
```

The optimized output will be located in the `dist` directory.

## Future Enhancements

-   QR logo embedding with contrast validation\
-   Quiet-zone enforcement toggle for compliance use cases\
-   Export presets (Web, Business Card, Poster, Sticker)\
-   Batch QR generation and ZIP export\
-   QR scan validation preview\
-   Cross-tab theme synchronization

## License

This project is open for personal and educational use.\
Feel free to modify, extend, and adapt it as needed.
