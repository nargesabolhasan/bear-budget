export const isIosStandalonePwa = () => {
  if (typeof window === "undefined") return false;

  const isIos =
    /iPad|iPhone|iPod/.test(window.navigator.userAgent) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1);
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true;

  return isIos && isStandalone;
};

export const createCurrentPagePdf = async () => {
  const content = document.querySelector<HTMLElement>("[data-pdf-content]");
  if (!content) {
    throw new Error("Could not find printable page content.");
  }

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);
  const filename = `${(document.title || "bear-budget").replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")}.pdf`;
  const canvas = await html2canvas(content, {
    backgroundColor: "#ffffff",
    scale: Math.min(window.devicePixelRatio || 1, 2),
    useCORS: true,
    onclone: (clonedDocument, clonedContent) => {
      clonedDocument.documentElement.classList.add("pdf-export-html");
      clonedDocument.body.classList.add("pdf-export-body");
      clonedContent.classList.add("pdf-export-content");

      const styles = clonedDocument.createElement("style");
      styles.textContent = `
            html.pdf-export-html {
              --color-dark: #050505;
              --color-dark_surface: #050505;
              --color-surface: #ffffff;
              --color-placeholder: #616161;
              --color-placeholder_light: #d9d9d9;
              --color-placeholder_light2: #827979;
              --color-olive: #808000;
              --color-brown_secondary: #6d4c41;
            }
            html.pdf-export-html,
            body.pdf-export-body {
              height: auto !important;
              min-height: 0 !important;
              overflow: visible !important;
              background: #ffffff !important;
              color: var(--color-dark) !important;
            }
            body.pdf-export-body {
              display: block !important;
            }
            .pdf-export-content {
              height: auto !important;
              min-height: 0 !important;
              overflow: visible !important;
              flex: none !important;
            }
            .pdf-export-content [class~="print:hidden"],
            .pdf-export-content [class~="print:!hidden"],
            .pdf-export-content [class~="print:hidden!"] {
              display: none !important;
            }
            .pdf-export-content [class~="hidden"][class*="print:block"] {
              display: block !important;
            }
            .pdf-export-content .print-list {
              margin: 0;
              padding: 0;
            }
            .pdf-export-content * {
              background-color: transparent !important;
              background-image: none !important;
              box-shadow: none !important;
            }
            .pdf-export-content .print-transaction-list,
            .pdf-export-content .print-transaction-list > li,
            .pdf-export-content .list-item-block {
              break-inside: avoid;
              page-break-inside: avoid;
              -webkit-column-break-inside: avoid;
            }
            .pdf-export-content .print-transaction-list > li {
              border: 1px solid var(--color-placeholder_light2);
              border-radius: 6px;
            }
          `;
      clonedDocument.head.appendChild(styles);
    },
  });

  const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
  const margin = 10;
  const pageWidth = pdf.internal.pageSize.getWidth() - margin * 2;
  const pageHeight = pdf.internal.pageSize.getHeight() - margin * 2;
  const pageCanvasHeight = Math.floor((canvas.width * pageHeight) / pageWidth);
  const pageCanvas = document.createElement("canvas");
  const pageContext = pageCanvas.getContext("2d");
  if (!pageContext) throw new Error("Could not create the PDF page.");

  pageCanvas.width = canvas.width;
  for (let offsetY = 0; offsetY < canvas.height; offsetY += pageCanvasHeight) {
    pageCanvas.height = Math.min(pageCanvasHeight, canvas.height - offsetY);
    pageContext.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
    pageContext.drawImage(
      canvas,
      0,
      offsetY,
      canvas.width,
      pageCanvas.height,
      0,
      0,
      pageCanvas.width,
      pageCanvas.height,
    );

    if (offsetY > 0) pdf.addPage();
    pdf.addImage(
      pageCanvas.toDataURL("image/jpeg", 0.96),
      "JPEG",
      margin,
      margin,
      pageWidth,
      (pageCanvas.height * pageWidth) / pageCanvas.width,
    );
  }

  return new File([pdf.output("blob")], filename, { type: "application/pdf" });
};

export const savePdfFile = (file: File) => {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
};
