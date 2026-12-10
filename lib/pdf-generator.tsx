import html2canvas from "html2canvas"
import jsPDF from "jspdf"

const isNativeApp = () =>
  typeof window !== "undefined" && !!(window as any).Capacitor?.isNativePlatform?.()

/** Snapshot an element (at A4-ish width) into a one-page PDF. */
async function elementToPdf(element: HTMLElement): Promise<jsPDF> {
  // Render a copy at a fixed width so the PDF looks the same on any phone.
  const holder = document.createElement("div")
  holder.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;background:#fff;padding:24px;"
  const copy = element.cloneNode(true) as HTMLElement
  copy.style.boxShadow = "none"
  holder.appendChild(copy)
  document.body.appendChild(holder)
  try {
    const canvas = await html2canvas(holder, { scale: 2, useCORS: true, backgroundColor: "#ffffff" })
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
    const w = 210
    const h = (canvas.height * w) / canvas.width
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, w, Math.min(h, 297))
    return pdf
  } finally {
    document.body.removeChild(holder)
  }
}

/**
 * Download the invoice as a PDF.
 * - Website: normal browser download.
 * - Android app: WebViews can't download files, so save it to the app's
 *   cache and open the share sheet (Save to Files / Drive / WhatsApp...).
 *   Needs @capacitor/filesystem + @capacitor/share in the installed app.
 */
export async function downloadInvoicePdf(element: HTMLElement, fileName: string) {
  const pdf = await elementToPdf(element)

  if (!isNativeApp()) {
    pdf.save(fileName)
    return "downloaded" as const
  }

  const { Filesystem, Directory } = await import("@capacitor/filesystem")
  const { Share } = await import("@capacitor/share")
  const base64 = pdf.output("datauristring").split(",")[1]
  const saved = await Filesystem.writeFile({ path: fileName, data: base64, directory: Directory.Cache })
  await Share.share({ title: fileName, url: saved.uri, dialogTitle: "Save or share invoice" })
  return "shared" as const
}

/** True when this app build can save files (has the native plugins). */
export const canSaveFilesInApp = () => {
  if (!isNativeApp()) return true
  const caps = (window as any).Capacitor
  return !!(caps?.isPluginAvailable?.("Filesystem") && caps?.isPluginAvailable?.("Share"))
}
