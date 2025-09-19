'use client';

import { useState, useEffect } from "react";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import * as XLSX from "xlsx";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import Header from "../components/Header";
import FileUploader from "../components/FileUploader";
import StyleEditor, { StyleProps } from "../components/StyleEditor";
import DraggableTextBox from "../components/DraggableTextBox";
import { PlusCircle } from "lucide-react";

interface TextBox {
  id: string;
  text: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  style: StyleProps;
}

export default function Home() {
  const [certificateTemplate, setCertificateTemplate] = useState<File | null>(
    null
  );
  const [excelData, setExcelData] = useState<any[]>([]);
  const [fonts, setFonts] = useState<string[]>(["Helvetica"]);
  const [textBoxes, setTextBoxes] = useState<TextBox[]>([]);
  const [selectedTextBox, setSelectedTextBox] = useState<string | null>(null);

  const handleCertificateUpload = (file: File) => {
    setCertificateTemplate(file);
  };

  const handleExcelUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet);
      setExcelData(json);

      if (json.length > 0) {
        const headers = Object.keys(json[0]);
        const newTextBoxes = headers.map((header, index) => ({
          id: header,
          text: `{${header}}`,
          position: { x: 100, y: 100 + index * 50 },
          size: { width: 200, height: 40 },
          style: {
            id: header,
            fontSize: 24,
            color: "#000000",
            fontFamily: "Helvetica",
          },
        }));
        setTextBoxes(newTextBoxes);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleFontUpload = async (file: File) => {
    const fontName = file.name.split(".")[0];
    const fontBytes = await file.arrayBuffer();
    const fontFace = new FontFace(fontName, fontBytes);
    await fontFace.load();
    document.fonts.add(fontFace);
    setFonts([...fonts, fontName]);
  };

  const addTextBox = () => {
    const newId = `textBox${textBoxes.length + 1}`;
    setTextBoxes([
      ...textBoxes,
      {
        id: newId,
        text: "New Text Box",
        position: { x: 150, y: 150 },
        size: { width: 200, height: 40 },
        style: {
          id: newId,
          fontSize: 24,
          color: "#000000",
          fontFamily: "Helvetica",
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

  const handleDeleteTextBox = (id: string) => {
    setTextBoxes(textBoxes.filter((box) => box.id !== id));
    if (selectedTextBox === id) {
      setSelectedTextBox(null);
    }
  };

  const generateCertificates = async () => {
    if (!certificateTemplate || excelData.length === 0) {
      alert("Please upload a certificate template and an Excel file.");
      return;
    }

    const zip = new JSZip();
    const templateBytes = await certificateTemplate.arrayBuffer();

    for (const row of excelData) {
      const pdfDoc = await PDFDocument.create();
      const [templatePage] = await pdfDoc.copyPages(
        await PDFDocument.load(templateBytes),
        [0]
      );
      const page = pdfDoc.addPage(templatePage);

      for (const box of textBoxes) {
        const font = await pdfDoc.embedFont(
          fonts.includes(box.style.fontFamily) ? box.style.fontFamily : StandardFonts.Helvetica
        );

        page.drawText(String(row[box.id] || ""), {
          x: box.position.x,
          y: page.getHeight() - box.position.y - box.size.height, // Y is from bottom in pdf-lib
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
      zip.file(`certificate-${row.Name}.pdf`, pdfBytes);
    }

    const zipBlob = await zip.generateAsync({ type: "blob" });
    saveAs(zipBlob, "certificates.zip");
  };

  const selectedBox = textBoxes.find((box) => box.id === selectedTextBox);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header />
      <main className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FileUploader
              onFileUpload={handleCertificateUpload}
              title="Upload Certificate Template"
              acceptedFileTypes=".pdf,.png,.jpg"
            />
            <FileUploader
              onFileUpload={handleExcelUpload}
              title="Upload Excel Data"
              acceptedFileTypes=".xlsx"
            />
            <FileUploader
              onFileUpload={handleFontUpload}
              title="Upload Font"
              acceptedFileTypes=".ttf,.otf"
            />
          </div>
          <div className="relative w-full h-[600px] bg-gray-700 rounded-lg overflow-hidden">
            {certificateTemplate && (
              <img
                src={URL.createObjectURL(certificateTemplate)}
                alt="Certificate Template"
                className="w-full h-full object-contain"
              />
            )}
            {textBoxes.map((box) => (
              <DraggableTextBox
                key={box.id}
                {...box}
                onDragStop={handleDragStop}
                onResizeStop={handleResizeStop}
                onSelect={setSelectedTextBox}
                isSelected={selectedTextBox === box.id}
              />
            ))}
          </div>
        </div>
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Text Box Properties</h2>
            <button
              onClick={addTextBox}
              className="flex items-center px-4 py-2 bg-green-600 rounded-md hover:bg-green-500"
            >
              <PlusCircle className="w-5 h-5 mr-2" />
              Add Text Box
            </button>
          </div>
          {selectedBox && (
            <StyleEditor
              style={selectedBox.style}
              onStyleChange={handleStyleChange}
              onDelete={handleDeleteTextBox}
              fonts={fonts}
            />
          )}
          <button
            onClick={generateCertificates}
            className="w-full py-3 bg-blue-600 rounded-md hover:bg-blue-500 text-lg font-semibold"
          >
            Generate Certificates
          </button>
        </div>
      </main>
    </div>
  );
}
