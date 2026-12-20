import { jsPDF } from 'jspdf';

export function exportResumeToPdf(resumeContent: string, fileName = 'curriculo-ats-suavaga.pdf') {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const marginLeft = 15;
  const marginTop = 18;
  const maxWidth = 180;
  const lineHeight = 6;
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);

  const paragraphs = resumeContent.split('\n');
  let cursorY = marginTop;

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      cursorY += 3;
      continue;
    }

    const isHeading =
      paragraph === paragraph.toUpperCase() &&
      paragraph.length > 3 &&
      !paragraph.startsWith('-');

    if (isHeading) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
    }

    const wrappedLines = doc.splitTextToSize(paragraph, maxWidth);
    for (const line of wrappedLines) {
      if (cursorY + lineHeight > pageHeight - 15) {
        doc.addPage();
        cursorY = marginTop;
      }
      doc.text(line, marginLeft, cursorY);
      cursorY += lineHeight;
    }
  }

  doc.save(fileName);
}
