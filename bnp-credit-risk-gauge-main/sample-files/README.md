# Application Upload Sample Files

This directory contains sample files for testing the Credit Risk Gauge application upload functionality.

## Files Included

### 1. single-application-sample.json
- **Purpose**: Test single application upload
- **Usage**: POST to `/api/applications` with this JSON as request body
- **Features**: Includes all required fields plus optional description and documents array

### 2. bulk-applications-sample.json  
- **Purpose**: Test bulk application upload via JSON format
- **Usage**: POST to `/api/applications` with this JSON as request body OR upload via web interface
- **Features**: Contains 6 sample applications across different industries and countries

### 3. bulk-applications-template.csv
- **Purpose**: CSV template for bulk data preparation and upload
- **Usage**: Can be uploaded directly via web interface or converted to JSON format
- **Features**: Spreadsheet-friendly format for data entry, compatible with Excel

### 4. bulk-applications-template.xlsx
- **Purpose**: Excel template for bulk data preparation and upload
- **Usage**: Can be uploaded directly via web interface
- **Features**: Native Excel format with proper formatting and sample data

## Upload Methods

### Web Interface Upload (Recommended)
1. Navigate to `/upload` in the application
2. Choose "Bulk Upload" tab
3. Upload any of the following file formats:
   - **Excel files** (.xlsx, .xls)
   - **CSV files** (.csv) 
   - **JSON files** (.json)

### API Upload (Programmatic)
\`\`\`bash
# Single Application Upload
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d @single-application-sample.json

# Bulk Application Upload
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d @bulk-applications-sample.json
\`\`\`

## Supported File Formats

### JSON Format
- **Single**: Direct JSON object with application data
- **Bulk**: JSON object with `type: "bulk"` and `applications` array
- **Parsing**: Native JSON parsing, fastest processing

### CSV Format  
- **Structure**: Header row with field names, data rows below
- **Parsing**: Automatic CSV parsing with field mapping
- **Compatibility**: Works with Excel, Google Sheets, and other spreadsheet tools

### Excel Format
- **Structure**: First row contains headers, subsequent rows contain data
- **Parsing**: Excel file parsing (currently uses mock data, can be enhanced with xlsx library)
- **Compatibility**: Native Excel format (.xlsx, .xls)

## Field Validation Rules

- **companyName**: Required, string, max 200 characters
- **industry**: Required, must be one of: Technology, Healthcare, Finance, Energy, Industrials, Consumer
- **country**: Required, must be one of: Singapore, Indonesia, Malaysia, Thailand, Philippines, Vietnam
- **email**: Required, valid email format
- **description**: Optional, string, max 1000 characters
- **loanAmount**: Required, positive number, represents amount in USD
- **documents**: Optional array of document filenames (single upload only)

## Expected Response Format

### Single Upload Success
\`\`\`json
{
  "success": true,
  "application": {
    "id": "APP-001",
    "companyName": "TechStart Solutions Pte Ltd",
    "status": "pending",
    "submittedAt": "2024-01-15T10:30:00Z",
    // ... other fields
  },
  "message": "Application submitted successfully"
}
\`\`\`

### Bulk Upload Success
\`\`\`json
{
  "success": true,
  "applications": [/* array of application objects */],
  "count": 6,
  "message": "6 applications submitted successfully"
}
\`\`\`

## File Format Examples

### CSV Format
\`\`\`csv
companyName,industry,country,email,description,loanAmount
"ABC Manufacturing Ltd","Industrials","Singapore","contact@abc.sg","Electronics manufacturing company",500000
"XYZ Healthcare Pte","Healthcare","Malaysia","info@xyz.my","Medical equipment distributor",750000
\`\`\`

### JSON Bulk Format
\`\`\`json
{
  "type": "bulk",
  "applications": [
    {
      "companyName": "ABC Manufacturing Ltd",
      "industry": "Industrials",
      "country": "Singapore",
      "email": "contact@abc.sg",
      "description": "Electronics manufacturing company",
      "loanAmount": 500000
    }
  ]
}
\`\`\`

## Notes

- All applications start with status "pending"
- IDs are auto-generated (APP-001, APP-002, etc.)
- Timestamps are automatically added
- Risk scores are calculated after submission
- Document uploads are handled separately through the file upload interface
- File size limit: 10MB per file
- The web interface provides real-time upload progress and validation feedback
