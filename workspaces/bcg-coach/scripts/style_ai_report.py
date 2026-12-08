from __future__ import annotations

import shutil
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PR = "http://schemas.openxmlformats.org/package/2006/relationships"
NS = {"w": W, "r": R, "pr": PR}
ET.register_namespace("w", W)
ET.register_namespace("r", R)


def q(ns: str, name: str) -> str:
    return f"{{{ns}}}{name}"


def set_run_style(style: ET.Element, *, font: str = "Arial", size: str | None = None, colour: str | None = None, bold: bool | None = None) -> None:
    rpr = style.find(q(W, "rPr"))
    if rpr is None:
        rpr = ET.Element(q(W, "rPr"))
        style.insert(0, rpr)
    rfonts = rpr.find(q(W, "rFonts"))
    if rfonts is None:
        rfonts = ET.SubElement(rpr, q(W, "rFonts"))
    for attr in ("ascii", "hAnsi", "cs", "eastAsia"):
        rfonts.set(q(W, attr), font)
    if size:
        for name in ("sz", "szCs"):
            el = rpr.find(q(W, name))
            if el is None:
                el = ET.SubElement(rpr, q(W, name))
            el.set(q(W, "val"), size)
    if colour:
        colour_el = rpr.find(q(W, "color"))
        if colour_el is None:
            colour_el = ET.SubElement(rpr, q(W, "color"))
        colour_el.set(q(W, "val"), colour)
    if bold is not None:
        bold_el = rpr.find(q(W, "b"))
        if bold and bold_el is None:
            ET.SubElement(rpr, q(W, "b"))
        elif not bold and bold_el is not None:
            rpr.remove(bold_el)


def style_document(src: Path, dst: Path) -> None:
    with zipfile.ZipFile(src) as zin:
        files = {name: zin.read(name) for name in zin.namelist()}

    styles = ET.fromstring(files["word/styles.xml"])
    for style in styles.findall(q(W, "style")):
        sid = style.get(q(W, "styleId"))
        if sid == "Normal":
            set_run_style(style, size="20", colour="222222")
        elif sid == "Title":
            set_run_style(style, size="34", colour="17365D", bold=True)
        elif sid == "Subtitle":
            set_run_style(style, size="22", colour="666666")
        elif sid == "Heading1":
            set_run_style(style, size="28", colour="17365D", bold=True)
        elif sid == "Heading2":
            set_run_style(style, size="23", colour="1F4E79", bold=True)
        elif sid == "Heading3":
            set_run_style(style, size="21", colour="404040", bold=True)
    files["word/styles.xml"] = ET.tostring(styles, encoding="utf-8", xml_declaration=True)

    document = ET.fromstring(files["word/document.xml"])
    body = document.find(q(W, "body"))
    sect = body.find(q(W, "sectPr"))
    if sect is None:
        sect = ET.SubElement(body, q(W, "sectPr"))
    pgmar = sect.find(q(W, "pgMar"))
    if pgmar is None:
        pgmar = ET.SubElement(sect, q(W, "pgMar"))
    for attr, value in (("top", "1080"), ("bottom", "900"), ("left", "1080"), ("right", "1080"), ("header", "540"), ("footer", "540")):
        pgmar.set(q(W, attr), value)

    rels = ET.fromstring(files["word/_rels/document.xml.rels"])
    footer_id = "rIdAIReportFooter"
    if not any(rel.get("Id") == footer_id for rel in rels.findall(q(PR, "Relationship"))):
        ET.SubElement(rels, q(PR, "Relationship"), {
            "Id": footer_id,
            "Type": "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer",
            "Target": "footer1.xml",
        })
    files["word/_rels/document.xml.rels"] = ET.tostring(rels, encoding="utf-8", xml_declaration=True)

    footer_ref = sect.find(q(W, "footerReference"))
    if footer_ref is None:
        footer_ref = ET.Element(q(W, "footerReference"))
        sect.insert(0, footer_ref)
    footer_ref.set(q(W, "type"), "default")
    footer_ref.set(q(R, "id"), footer_id)
    files["word/document.xml"] = ET.tostring(document, encoding="utf-8", xml_declaration=True)

    footer = ET.Element(q(W, "ftr"))
    p = ET.SubElement(footer, q(W, "p"))
    ppr = ET.SubElement(p, q(W, "pPr"))
    jc = ET.SubElement(ppr, q(W, "jc"))
    jc.set(q(W, "val"), "center")
    r = ET.SubElement(p, q(W, "r"))
    rpr = ET.SubElement(r, q(W, "rPr"))
    fonts = ET.SubElement(rpr, q(W, "rFonts"))
    fonts.set(q(W, "ascii"), "Arial")
    fonts.set(q(W, "hAnsi"), "Arial")
    size = ET.SubElement(rpr, q(W, "sz"))
    size.set(q(W, "val"), "16")
    colour = ET.SubElement(rpr, q(W, "color"))
    colour.set(q(W, "val"), "666666")
    text = ET.SubElement(r, q(W, "t"))
    text.text = "AI R&D and Operating Models | 2026-12-06 | Page "
    field = ET.SubElement(p, q(W, "fldSimple"))
    field.set(q(W, "instr"), "PAGE")
    fr = ET.SubElement(field, q(W, "r"))
    frpr = ET.SubElement(fr, q(W, "rPr"))
    ffonts = ET.SubElement(frpr, q(W, "rFonts"))
    ffonts.set(q(W, "ascii"), "Arial")
    ffonts.set(q(W, "hAnsi"), "Arial")
    fsz = ET.SubElement(frpr, q(W, "sz"))
    fsz.set(q(W, "val"), "16")
    ft = ET.SubElement(fr, q(W, "t"))
    ft.text = "1"
    files["word/footer1.xml"] = ET.tostring(footer, encoding="utf-8", xml_declaration=True)

    dst.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zout:
        for name, content in files.items():
            zout.writestr(name, content)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("Usage: style_ai_report.py input.docx output.docx")
    style_document(Path(sys.argv[1]), Path(sys.argv[2]))
