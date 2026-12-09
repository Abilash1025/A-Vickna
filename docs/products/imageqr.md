# Product — QRPIC (folder: QRPIC · codebase: ImageQR)

**Folder:** `Videos/QRPIC`  
**Package name:** `imageqr`  
**Company-site public name:** **QRPIC** (locked)  
**Codebase UI today:** ImageQR (can rebrand later)  
**Sub:** Image to QR set · Reconstruct with confidence  
**Pitch:** Decompose images into QR modules. Reconstruct originals with verifiable integrity.

## What it is

Browser-only app that:

- Encodes images into **QR code sets**  
- Modes: **Binary Chunk** (exact file + zlib + SHA-256) and **Image Tile**  
- Gallery downloads: individual, ZIP, printable PDF  
- Reconstructs from multi-file upload (random order, missing/dupe detection)  
- **No backend, no uploads**

## Stack

- Angular 19  
- Bootstrap 5 + bootstrap-icons  
- qrcode · jsQR · JSZip · fflate · jsPDF · Web Crypto · Canvas

## Visual system (current)

- Cream + navy utility UI (per README)  
- Workbench layout (source → QR → output)  
- Functional first; less “marketing site,” more tool shell

## Positioning for A-Vickna

**Lane:** Weird-useful utility / protocol toy with real integrity checks  
**Promise:** Turn a picture into a printable QR set and get the original back — privately  
**Trust:** Client-side only; checksum verification

## Naming note

Folder is **QRPIC**; product UI is **ImageQR**. Company site should pick one public name (recommend **ImageQR** unless you want a hard rebrand to QRPIC).

## Marketing copy seeds

- Tagline: *Image to QR set. Reconstruct with confidence.*  
- Alt: *Print the picture as codes. Bring it back with a checksum.*  
- One-liner: *A browser workbench that shards images into QR modules and rebuilds them locally.*
