#!/usr/bin/env python3
"""
Comprehensive data extraction and Excel backup creator for FINX Finance
Processes all Lenddoo API data and creates organized Excel workbooks
"""

import json
import pandas as pd
from pathlib import Path
import glob
from datetime import datetime

def create_comprehensive_excel_backup():
    """Create comprehensive Excel backups from all JSON data files"""
    print("="*80)
    print("FINX FINANCE - COMPREHENSIVE DATA BACKUP")
    print("="*80)
    print()
    
    backup_dir = Path("excel_backups_full")
    backup_dir.mkdir(exist_ok=True)
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    # Find all extracted JSON files
    json_files = {
        'leads': glob.glob("user-pre-approved_*.json"),
        'interactions': glob.glob("lead-interaction_*.json"),
        'invoices': glob.glob("invoice_*.json"),
        'documents': glob.glob("leadtopandadoc_*.json"),
        'additional': glob.glob("leadsadditionaldata_*.json")
    }
    
    # Process each category
    all_data = {}
    total_records = 0
    
    for category, files in json_files.items():
        if not files:
            print(f"[!] No {category} files found")
            continue
        
        combined_data = []
        for json_file in files:
            try:
                with open(json_file, 'r') as f:
                    data = json.load(f)
                    combined_data.extend(data if isinstance(data, list) else [data])
            except Exception as e:
                print(f"[!] Error reading {json_file}: {e}")
        
        if combined_data:
            all_data[category] = combined_data
            total_records += len(combined_data)
            print(f"[+] {category.capitalize()}: {len(combined_data)} records")
    
    if not all_data:
        print("[!] No data found to process")
        return
    
    # Create master Excel workbook with all sheets
    master_file = backup_dir / f"FINX_Complete_Database_{timestamp}.xlsx"
    
    print()
    print(f"[*] Creating master workbook: {master_file.name}")
    print()
    
    with pd.ExcelWriter(str(master_file), engine='openpyxl') as writer:
        for category, records in all_data.items():
            try:
                df = pd.json_normalize(records)
                sheet_name = category.capitalize()[:31]  # Excel sheet name limit
                df.to_excel(writer, sheet_name=sheet_name, index=False)
                print(f"    ✓ Sheet '{sheet_name}': {len(records)} records, {len(df.columns)} columns")
            except Exception as e:
                print(f"    ✗ Failed to create {category} sheet: {e}")
    
    #Create individual category Excel files
    print()
    print("[*] Creating individual category backups...")
    print()
    
    for category, records in all_data.items():
        try:
            df = pd.json_normalize(records)
            category_file = backup_dir / f"FINX_{category.capitalize()}_{timestamp}.xlsx"
            df.to_excel(str(category_file), index=False, engine='openpyxl')
            file_size = category_file.stat().st_size / (1024 * 1024)  # MB
            print(f"    ✓ {category.capitalize()}: {category_file.name} ({file_size:.1f} MB)")
        except Exception as e:
            print(f"    ✗ Failed {category}: {e}")
    
    print()
    print("="*80)
    print(f"BACKUP COMPLETE - {total_records} total records processed")
    print(f"All files saved to: {backup_dir}/")
    print("="*80)

if __name__ == "__main__":
    create_comprehensive_excel_backup()
