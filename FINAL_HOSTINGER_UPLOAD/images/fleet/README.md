Place your fleet images (drivers and cars) in this folder before uploading to Hostinger.

Guidelines:

- Name files clearly: `fleet-1.jpg`, `fleet-2.jpg`, ..., `fleet-6.jpg`.
- Replace the placeholder images referenced in `index.html` by copying or renaming your images to `c:/.../FINAL_HOSTINGER_UPLOAD/images/` (or update the `src` in `index.html` to `images/fleet/fleet-1.jpg`).
- For best results, use images with 1200x800 or similar landscape sizes. The slider will crop to fit but keep main subject centered.
- If you want to enable server uploads from the site, add a backend endpoint `/api/upload` that accepts multipart/form-data and stores files in `uploads/` (the existing `server.js` already has an upload handler using `multer` in this repo — wire it to the static site if needed).

How to replace quickly (Windows PowerShell):

# Copy your images into the folder
# Example (run in the repo root):
# Copy-Item "C:\Users\You\Pictures\myfleet\*.jpg" -Destination "FINAL_HOSTINGER_UPLOAD\images\fleet\" -Recurse -Force

After replacing images, open `index.html` in a browser to preview before uploading to Hostinger.
