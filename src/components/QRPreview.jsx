import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { QRCodeCanvas } from 'qrcode.react';
import { useState } from 'react';
import { svg2pdf } from 'svg2pdf.js';

const SIZE_OPTIONS = [256, 512, 1024, 2048, 3000];
const DPI_OPTIONS = [96, 150, 300, 600, 1000];

function QRPreview({ value, level }) {
  const [format, setFormat] = useState('png');
  const [exportSize, setExportSize] = useState(512);
  const [dpi, setDpi] = useState(300);
  const [error, setError] = useState('');

  const exportQR = async () => {
    if (!value) return;
    setError('');

    if (format === 'svg') {
      exportSVG();
      return;
    }

    if (format === 'pdf') {
      exportPDFVector();
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      canvas.width = exportSize;
      canvas.height = exportSize;

      await QRCode.toCanvas(canvas, value, {
        errorCorrectionLevel: level,
        width: exportSize,
        margin: 4,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      });

      const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';

      const link = document.createElement('a');
      link.download = `qr-${exportSize}px-${dpi}dpi.${format}`;
      link.href = canvas.toDataURL(mime, 1.0);
      link.click();
    } catch {
      setError('Raster export failed. Use SVG or PDF.');
    }
  };

  const exportPDFVector = async () => {
    try {
      const svgText = await QRCode.toString(value, {
        type: 'svg',
        errorCorrectionLevel: level,
        margin: 4,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      });

      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgElement = svgDoc.documentElement;

      const mmPerInch = 25.4;
      const sizeInches = exportSize / dpi;
      const sizeMm = sizeInches * mmPerInch;

      const pdf = new jsPDF({
        unit: 'mm',
        format: [sizeMm, sizeMm],
      });

      await svg2pdf(svgElement, pdf, {
        xOffset: 0,
        yOffset: 0,
        scale: sizeMm / svgElement.viewBox.baseVal.width,
      });

      pdf.save(`qr-${exportSize}px-${dpi}dpi.pdf`);
    } catch (e) {
      console.error(e);
      setError('PDF export failed. SVG rendering error.');
    }
  };

  const exportSVG = async () => {
    try {
      const svg = await QRCode.toString(value, {
        type: 'svg',
        errorCorrectionLevel: level,
        margin: 4,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
      });

      const blob = new Blob([svg], {
        type: 'image/svg+xml;charset=utf-8',
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'qr-code.svg';
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      setError('SVG export failed.');
    }
  };

  return (
    <div className='card shadow-lg rounded-4 h-100'>
      <div className='card-body p-4'>
        <h5 className='fw-semibold mb-4 text-center'>Live Preview</h5>

        {value ? (
          <>
            <div className='d-flex justify-content-center mb-4'>
              <div className='bg-light rounded-3 p-3'>
                <QRCodeCanvas value={value} size={220} level={level} includeMargin />
              </div>
            </div>

            <div className='border-top pt-3'>
              <h6 className='fw-semibold mb-3'>Export Options</h6>

              <div className='row g-3'>
                <div className='col-md-4'>
                  <label className='form-label text-secondary'>Format</label>
                  <select className='form-select' value={format} onChange={(e) => setFormat(e.target.value)}>
                    <option value='png'>PNG</option>
                    <option value='jpg'>JPG</option>
                    <option value='pdf'>PDF</option>
                    <option value='svg'>SVG (Vector)</option>
                  </select>
                </div>

                <div className='col-md-4'>
                  <label className='form-label text-secondary'>Size</label>
                  <select
                    className='form-select'
                    value={exportSize}
                    disabled={format === 'svg'}
                    onChange={(e) => setExportSize(Number(e.target.value))}>
                    {SIZE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}px
                      </option>
                    ))}
                  </select>
                </div>

                <div className='col-md-4'>
                  <label className='form-label text-secondary'>DPI</label>
                  <select
                    className='form-select'
                    value={dpi}
                    disabled={format === 'svg'}
                    onChange={(e) => setDpi(Number(e.target.value))}>
                    {DPI_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d} DPI
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && <div className='alert alert-warning mt-3 py-2 small'>{error}</div>}

              <div className='d-grid mt-3'>
                <button className='btn btn-primary' onClick={exportQR}>
                  Export QR Code
                </button>
              </div>

              <p className='small text-secondary mt-2'>PDF and SVG exports are vector-based and very small in size.</p>
            </div>
          </>
        ) : (
          <p className='text-secondary text-center'>Enter data to generate QR code</p>
        )}
      </div>
    </div>
  );
}

export default QRPreview;
