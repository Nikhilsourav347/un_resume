import { toBlob, toJpeg, getFontEmbedCSS } from "html-to-image";
import { jsPDF } from "jspdf";
import JSZip from "jszip";

let fontCSS;
async function ready(node) {
  await document.fonts.ready;
  await Promise.all(
    [...node.querySelectorAll("img")].map(async (img) => {
      if (!img.complete)
        await new Promise((resolve, reject) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener(
            "error",
            () => reject(new Error("An artwork image could not load.")),
            { once: true },
          );
        });
      if (!img.naturalWidth)
        throw new Error("An artwork image could not load.");
      if (img.decode) await img.decode();
    }),
  );
  if (!fontCSS)
    fontCSS = await getFontEmbedCSS(document.getElementById("portfolio"));
}
function save(blob, filename) {
  if (!blob || blob.size < 100)
    throw new Error("The browser could not render this edition.");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
async function capture(node, { ratio = 1, jpeg = false } = {}) {
  await ready(node);
  const options = {
    pixelRatio: ratio,
    cacheBust: false,
    fontEmbedCSS: fontCSS,
    backgroundColor: getComputedStyle(node).backgroundColor,
    skipAutoScale: false,
    filter: (n) =>
      !(
        n.classList?.contains("download-quote") ||
        n.classList?.contains("film-hover")
      ),
    style: { transform: "none" },
    quality: 0.96,
  };
  if (jpeg) return toJpeg(node, options);
  const blob = await toBlob(node, options);
  if (!blob) throw new Error("This image exceeds the browser canvas limit.");
  return blob;
}
export async function downloadEdition(type, onProgress = () => {}) {
  document.documentElement.classList.add("exporting");
  try {
    if (type === "magazine") {
      const pages = [...document.querySelectorAll("[data-magazine-page]")];
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [900, 1200],
        compress: true,
        hotfixes: ["px_scaling"],
      });
      pdf.setProperties({
        title: "Beyond the Resume — The Human Edition",
        author: "G Nikhil Sourav",
        subject: "A personal identity magazine, Vol. 01 / 2026",
      });
      for (let i = 0; i < pages.length; i++) {
        onProgress(`Printing the magazine: page ${i + 1} of ${pages.length}…`);
        const image = await capture(pages[i], { ratio: 1.5, jpeg: true });
        if (i) pdf.addPage([900, 1200], "portrait");
        pdf.addImage(image, "JPEG", 0, 0, 900, 1200, undefined, "FAST");
        // Image-based editorial pages retain exact custom typography and composition.
        // Add useful clickable music/film references to their magazine pages.
        if (i === 2)
          pdf.link(48, 1080, 804, 30, {
            url: location.origin + location.pathname + "#cinema",
          });
        if (i === 3)
          pdf.link(48, 1080, 804, 30, {
            url: location.origin + location.pathname + "#music",
          });
      }
      save(pdf.output("blob"), "beyond-the-resume-magazine.pdf");
      return;
    }
    if (type === "full") {
      const node = document.getElementById("portfolio");
      const ratio = 2;
      const width = node.offsetWidth * ratio,
        height = node.offsetHeight * ratio;
      // Conservative limits keep exports reliable on Safari and memory-limited devices.
      if (height > 16000 || width * height > 40_000_000) {
        const sections = [
          ...document.querySelectorAll("[data-export-section]"),
        ];
        const zip = new JSZip();
        for (let i = 0; i < sections.length; i++) {
          onProgress(
            `Saving high-resolution chapters: ${i + 1} of ${sections.length}…`,
          );
          const blob = await capture(sections[i], { ratio });
          zip.file(
            `${String(i + 1).padStart(2, "0")}-${sections[i].id}.png`,
            blob,
          );
        }
        zip.file(
          "READ-ME.txt",
          "BEYOND THE RESUME / THE HUMAN EDITION\nG NIKHIL SOURAV\n\nYour full story is preserved as ordered high-resolution chapter images.\nThe complete page exceeds safe browser canvas limits.\nEach chapter is exported at 2x the current reading width.\nFor a compact print edition, download the digital magazine PDF.\n",
        );
        onProgress("Packing your complete story…");
        save(
          await zip.generateAsync({ type: "blob", compression: "STORE" }),
          "beyond-the-resume-complete-story.zip",
        );
        return;
      }
      onProgress("Rendering the complete story at double resolution…");
      save(
        await capture(node, { ratio }),
        "beyond-the-resume-complete-story.png",
      );
      return;
    }
    const node = document.getElementById(`edition-${type}`);
    if (!node) throw new Error("That edition is unavailable.");
    onProgress("Rendering typography and original artwork…");
    save(await capture(node), "beyond-the-resume-" + type + ".png");
  } finally {
    document.documentElement.classList.remove("exporting");
  }
}
