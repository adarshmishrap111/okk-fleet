# FleetCabs - Uploads Directory

This directory contains uploaded files from the FleetCabs application.

## File Types Supported

### Profile Images
- Driver profile pictures
- Passenger profile pictures
- Company logos and branding images

### Documents
- Driver license documents
- Vehicle registration papers
- Insurance certificates
- Maintenance records
- Trip receipts and invoices

### System Files
- Backup files
- Report exports (PDF, Excel)
- System configuration files

## Security Note

All uploaded files are validated for:
- File type restrictions (images, PDFs, documents only)
- File size limits (maximum 5MB per file)
- Security scanning for malicious content
- Proper file naming conventions

## Directory Structure

```
uploads/
├── profiles/           # User profile images
│   ├── drivers/       # Driver profile pictures
│   ├── passengers/    # Passenger profile pictures
│   └── companies/     # Company logos
├── documents/         # Official documents
│   ├── licenses/      # Driver licenses
│   ├── vehicles/      # Vehicle papers
│   └── insurance/     # Insurance documents
├── reports/           # Generated reports
└── temp/             # Temporary upload processing
```

## File Naming Convention

Files are automatically renamed using the following pattern:
- Profile images: `{userType}_{userId}_{timestamp}.{extension}`
- Documents: `{documentType}_{entityId}_{timestamp}.{extension}`
- Reports: `{reportType}_{companyId}_{date}.{extension}`

## Maintenance

This directory should be regularly cleaned of temporary files and old documents that are no longer needed. The system automatically removes files older than 1 year unless they are marked as permanent records.