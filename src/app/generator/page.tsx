/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useState, useEffect } from 'react';
import { PDFDocument, rgb, StandardFonts, PDFFont } from 'pdf-lib';
import * as XLSX from 'xlsx';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import Header from '../../components/Header';
import FileUploader from '../../components/FileUploader';
import StyleEditor, { StyleProps } from '../../components/StyleEditor';
import DraggableTextBox from '../../components/DraggableTextBox';
import {
  PlusCircle,
  UploadCloud,
  FileText,
  Download,
  Wand2,
} from 'lucide-react';

interface TextBox {
  id: string;
  text: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  style: StyleProps;
}

// Helper function to calculate text position correctly
const calculateTextPosition = (
  box: TextBox, 
  font: PDFFont, 
  fontSize: number, 
  pageWidth: number,
  pageHeight: number, 
  rowData: Record<string, string | number>,
  previewWidth: number,
  previewHeight: number
) => {
  const text = String(rowData[box.id] || '');
  
  // Calculate scaling factors from preview to PDF
  const scaleX = pageWidth / previewWidth;
  const scaleY = pageHeight / previewHeight;
  
  // Scale the box position and size to PDF coordinates
  const scaledX = box.position.x * scaleX;
  const scaledY = box.position.y * scaleY;
  const scaledWidth = box.size.width * scaleX;
  const scaledHeight = box.size.height * scaleY;
  
  // Calculate text width
  const textWidth = font.widthOfTextAtSize(text, fontSize);
  
  // Get text height
  const textHeight = font.heightAtSize(fontSize);
  
  // Center text horizontally and vertically within the scaled box
  const centerX = scaledX + (scaledWidth - textWidth) / 2;
  const centerY = scaledY + (scaledHeight - textHeight) / 2;
  
  // Convert from HTML coordinates (0 at top) to PDF coordinates (0 at bottom)
  const pdfY = pageHeight - centerY - textHeight;
  
  return { x: centerX, y: pdfY };
};

export default function Generator() {
  const [certificateTemplate, setCertificateTemplate] = useState<File | null>(null);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number } | null>(null);
  const [previewDimensions, setPreviewDimensions] = useState<{ width: number; height: number } | null>(null);
  const [excelData, setExcelData] = useState<Array<Record<string, string | number>>>([]);
  const [fonts, setFonts] = useState<string[]>(['Helvetica', 'Helvetica-Bold']);
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([]);
  const [selectedTextBox, setSelectedTextBox] = useState<string | null>(null);
  const [isReadyToGenerate, setIsReadyToGenerate] = useState(false);

  useEffect(() => {
    setIsReadyToGenerate(certificateTemplate !== null && excelData.length > 0);
  }, [certificateTemplate, excelData]);

  useEffect(() => {
    if (certificateTemplate && certificateTemplate.type.startsWith('image/')) {
      const img = new Image();
      img.onload = () => {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.src = URL.createObjectURL(certificateTemplate);
    } else if (certificateTemplate && certificateTemplate.type === 'application/pdf') {
      // For PDFs, we'll get dimensions during generation
      setImageDimensions(null);
    } else {
      setImageDimensions(null);
    }
  }, [certificateTemplate]);

  // Track preview container dimensions
  useEffect(() => {
    if (certificateTemplate) {
      const updatePreviewDimensions = () => {
        const img = document.querySelector('.preview-image') as HTMLImageElement;
        if (img) {
          setPreviewDimensions({ 
            width: img.clientWidth, 
            height: img.clientHeight 
          });
        }
      };
      
      // Wait for image to load
      setTimeout(updatePreviewDimensions, 100);
      window.addEventListener('resize', updatePreviewDimensions);
      
      return () => window.removeEventListener('resize', updatePreviewDimensions);
    }
  }, [certificateTemplate]);

  const handleCertificateUpload = (file: File) => {
    setCertificateTemplate(file);
  };

  const handleExcelUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet) as Array<Record<string, string | number>>;
      setExcelData(json);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleFontUpload = async (file: File) => {
    const fontName = file.name.split('.')[0];
    const fontBytes = await file.arrayBuffer();
    const fontFace = new FontFace(fontName, fontBytes);
    await fontFace.load();
    document.fonts.add(fontFace);
    setFonts((prevFonts) => [...prevFonts, fontName]);
  };

  const addTextBox = () => {
    const newId = `textBox${textBoxes.length + 1}`;
    setTextBoxes([
      ...textBoxes,
      {
        id: newId,
        text: 'Double-click to edit',
        position: { x: 150, y: 150 },
        size: { width: 250, height: 50 },
        style: {
          id: newId,
          fontSize: 24,
          color: '#000000',
          fontFamily: 'Helvetica',
        },
      },
    ]);
  };

  const handleDragStop = (id: string, x: number, y: number) => {
    setTextBoxes(
      textBoxes.map((box) => (box.id === id ? { ...box, position: { x, y } } : box))
    );
  };

  const handleResizeStop = (
    id: string,
    x: number,
    y: number,
    width: number,
    height: number
  ) => {
    setTextBoxes(
      textBoxes.map((box) =>
        box.id === id ? { ...box, position: { x, y }, size: { width, height } } : box
      )
    );
  };

  const handleStyleChange = (newStyle: StyleProps) => {
    setTextBoxes(
      textBoxes.map((box) =>
        box.style.id === newStyle.id ? { ...box, style: newStyle } : box
      )
    );
  };

  const handleIdChange = (oldId: string, newId: string) => {
    setTextBoxes(
      textBoxes.map((box) => {
        if (box.id === oldId) {
          return { ...box, id: newId, style: { ...box.style, id: newId } };
        }
        return box;
      })
    );
    if (selectedTextBox === oldId) {
      setSelectedTextBox(newId);
    }
  };

  const handleDeleteTextBox = (id: string) => {
    setTextBoxes(textBoxes.filter((box) => box.id !== id));
    if (selectedTextBox === id) {
      setSelectedTextBox(null);
    }
  };

  const generateCertificates = async () => {
    if (!certificateTemplate || excelData.length === 0) {
      alert('Please upload a certificate template and an Excel file.');
      return;
    }

    if (!previewDimensions) {
      alert('Preview dimensions not ready. Please wait a moment and try again.');
      return;
    }

    const zip = new JSZip();
    const templateBytes = await certificateTemplate.arrayBuffer();
    let index = 0;

    for (const row of excelData) {
      const pdfDoc = await PDFDocument.create();
      const templateBytesCopy = templateBytes.slice(0);

      if (certificateTemplate.type === 'application/pdf') {
        const templatePdf = await PDFDocument.load(templateBytesCopy);
        const [templatePage] = await pdfDoc.copyPages(templatePdf, [0]);
        pdfDoc.addPage(templatePage);
      } else if (certificateTemplate.type.startsWith('image/')) {
        let embeddedImage;
        if (certificateTemplate.type === 'image/png') {
          embeddedImage = await pdfDoc.embedPng(templateBytesCopy);
        } else if (
          certificateTemplate.type === 'image/jpeg' ||
          certificateTemplate.type === 'image/jpg'
        ) {
          embeddedImage = await pdfDoc.embedJpg(templateBytesCopy);
        } else {
          alert('Unsupported image type. Please use PNG or JPEG.');
          continue;
        }

        const { width, height } = embeddedImage.scale(1);
        const page = pdfDoc.addPage([width, height]);
        page.drawImage(embeddedImage, {
          x: 0,
          y: 0,
          width,
          height,
        });
      } else {
        alert('Unsupported template file type.');
        return;
      }

      const page = pdfDoc.getPages()[0];
      const pageWidth = page.getWidth();
      const pageHeight = page.getHeight();

      for (const box of textBoxes) {
        const font = await pdfDoc.embedFont(
          fonts.includes(box.style.fontFamily)
            ? box.style.fontFamily
            : StandardFonts.Helvetica
        );

        const { x, y } = calculateTextPosition(
          box, 
          font, 
          box.style.fontSize, 
          pageWidth,
          pageHeight, 
          row,
          previewDimensions.width,
          previewDimensions.height
        );

        page.drawText(String(row[box.id] || ''), {
          x,
          y,
          font,
          size: box.style.fontSize,
          color: rgb(
            parseInt(box.style.color.slice(1, 3), 16) / 255,
            parseInt(box.style.color.slice(3, 5), 16) / 255,
            parseInt(box.style.color.slice(5, 7), 16) / 255
          ),
        });
      }

      const pdfBytes = await pdfDoc.save();
      const name = row.Name || row.name || 'certificate';
      zip.file(`certificate-${name}-${index}.pdf`, pdfBytes);
      index++;
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    saveAs(zipBlob, `certificates.zip`);
  };

  const generatePreviewCertificate = async () => {
    if (!certificateTemplate || excelData.length === 0) {
      alert('Please upload a certificate template and an Excel file.');
      return;
    }

    if (!previewDimensions) {
      alert('Preview dimensions not ready. Please wait a moment and try again.');
      return;
    }

    const row = excelData[0];
    const pdfDoc = await PDFDocument.create();
    const templateBytes = await certificateTemplate.arrayBuffer();

    if (certificateTemplate.type === 'application/pdf') {
      const templatePdf = await PDFDocument.load(templateBytes);
      const [templatePage] = await pdfDoc.copyPages(templatePdf, [0]);
      pdfDoc.addPage(templatePage);
    } else if (certificateTemplate.type.startsWith('image/')) {
      let embeddedImage;
      if (certificateTemplate.type === 'image/png') {
        embeddedImage = await pdfDoc.embedPng(templateBytes);
      } else if (
        certificateTemplate.type === 'image/jpeg' ||
        certificateTemplate.type === 'image/jpg'
      ) {
        embeddedImage = await pdfDoc.embedJpg(templateBytes);
      } else {
        alert('Unsupported image type. Please use PNG or JPEG.');
        return;
      }

      const { width, height } = embeddedImage.scale(1);
      const page = pdfDoc.addPage([width, height]);
      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width,
        height,
      });
    } else {
      alert('Unsupported template file type.');
      return;
    }

    const page = pdfDoc.getPages()[0];
    const pageWidth = page.getWidth();
    const pageHeight = page.getHeight();

    for (const box of textBoxes) {
      const font = await pdfDoc.embedFont(
        fonts.includes(box.style.fontFamily)
          ? box.style.fontFamily
          : StandardFonts.Helvetica
      );

      const { x, y } = calculateTextPosition(
        box, 
        font, 
        box.style.fontSize, 
        pageWidth,
        pageHeight, 
        row,
        previewDimensions.width,
        previewDimensions.height
      );

      page.drawText(String(row[box.id] || ''), {
        x,
        y,
        font,
        size: box.style.fontSize,
        color: rgb(
          parseInt(box.style.color.slice(1, 3), 16) / 255,
          parseInt(box.style.color.slice(3, 5), 16) / 255,
          parseInt(box.style.color.slice(5, 7), 16) / 255
        ),
      });
    }

    const pdfBytes = await pdfDoc.save();
    const name = row.Name || row.name || 'preview';
    const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
    saveAs(blob, `certificate-${name}-preview.pdf`);
  };

  const selectedBox = textBoxes.find((box) => box.id === selectedTextBox);

  const showPreview = certificateTemplate && excelData.length > 0;
  const previewData = excelData[0] || {};

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="p-8">
        {!certificateTemplate ? (
          <div className="max-w-md mx-auto step-card">
            <FileUploader
              onFileUpload={handleCertificateUpload}
              title="Upload Certificate Template"
              acceptedFileTypes=".pdf,.png,.jpg,.jpeg"
              icon={<UploadCloud className="w-16 h-16 mx-auto" />}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="relative w-full h-[600px] bg-gray-800 rounded-xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={URL.createObjectURL(certificateTemplate)}
                  alt="Certificate Template"
                  className="preview-image w-full h-full object-contain"
                />
                {textBoxes.map((box) => (
                  <DraggableTextBox
                    key={box.id}
                    {...box}
                    text={`{${box.id}}`}
                    onDragStop={handleDragStop}
                    onResizeStop={handleResizeStop}
                    onSelect={setSelectedTextBox}
                    isSelected={selectedTextBox === box.id}
                  />
                ))}
                {showPreview && (
                  <div className="absolute inset-0 pointer-events-none">
                    {textBoxes.map((box) => (
                      <div
                        key={box.id}
                        style={{
                          position: 'absolute',
                          left: box.position.x,
                          top: box.position.y,
                          width: box.size.width,
                          height: box.size.height,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          textAlign: 'center',
                          fontSize: box.style.fontSize,
                          color: box.style.color,
                          fontFamily: box.style.fontFamily,
                          background: 'rgba(255,255,255,0.1)',
                          borderRadius: 8,
                          pointerEvents: 'none',
                        }}
                      >
                        {String(previewData[box.id] || '')}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-6">
              <div className="step-card">
                <button
                  onClick={addTextBox}
                  className="w-full flex items-center justify-center px-4 py-3 bg-green-600 rounded-lg hover:bg-green-500 transition-colors font-semibold"
                >
                  <PlusCircle className="w-6 h-6 mr-2" />
                  Add Text Field
                </button>
              </div>
              {selectedBox && (
                <StyleEditor
                  style={selectedBox.style}
                  onStyleChange={handleStyleChange}
                  onIdChange={handleIdChange}
                  onDelete={handleDeleteTextBox}
                  fonts={fonts}
                />
              )}
              <div className="step-card">
                <FileUploader
                  onFileUpload={handleFontUpload}
                  title="Upload Custom Font"
                  acceptedFileTypes=".ttf,.otf"
                  icon={<Wand2 className="w-12 h-12 mx-auto" />}
                />
              </div>
              <div className="step-card">
                <FileUploader
                  onFileUpload={handleExcelUpload}
                  title="Upload Data Sheet"
                  acceptedFileTypes=".xlsx"
                  icon={<FileText className="w-12 h-12 mx-auto" />}
                />
              </div>
              <button
                onClick={generateCertificates}
                disabled={!isReadyToGenerate}
                className={`w-full flex items-center justify-center px-4 py-4 bg-blue-600 rounded-lg font-bold text-lg transition-all ${!isReadyToGenerate ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-500'}`}
              >
                <Download className="w-6 h-6 mr-3" />
                Generate & Download
              </button>
              <button
                onClick={generatePreviewCertificate}
                disabled={!isReadyToGenerate}
                className={`w-full flex items-center justify-center px-4 py-3 bg-purple-600 rounded-lg font-semibold transition-all ${!isReadyToGenerate ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-500'}`}
              >
                <FileText className="w-5 h-5 mr-2" />
                Download Preview
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
