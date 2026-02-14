#!/usr/bin/env python3
"""
Convert Lenddoo API JSON data to Excel backups and integrate with FINX Finance
"""

import json
import pandas as pd
from pathlib import Path
import glob
from datetime import datetime

def json_to_excel(json_file, excel_file):
    """Convert JSON file to Excel format"""
    try:
        with open(json_file, 'r') as f:
            data = json.load(f)
        
        if not data:
            print(f"[!] No data in {json_file}")
            return False
        
        df = pd.json_normalize(data)
        df.to_excel(excel_file, index=False, engine='openpyxl')
        print(f"[+] Created {excel_file} ({len(data)} records)")
        return True
    except Exception as e:
        print(f"[!] Error converting {json_file}: {e}")
        return False

def main():
    """Main conversion function"""
    print("="*70)
    print("FINX FINANCE - API DATA BACKUP TO EXCEL")
    print("="*70)
    print()
    
    # Find all JSON files
    json_files = glob.glob("*-pre-approved_*.json") + glob.glob("*-interaction_*.json") + glob.glob("invoice_*.json")
    
    if not json_files:
        print("[!] No JSON data files found. Please run api_exploit.py first.")
        return
    
    backup_dir = Path("excel_backups")
    backup_dir.mkdir(exist_ok=True)
    
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    
    converted = 0
    for json_file in json_files:
        base_name = Path(json_file).stem
        excel_file = backup_dir / f"{base_name}_backup.xlsx"
        
        if json_to_excel(json_file, str(excel_file)):
            converted += 1
    
    print()
    print(f"[+] Successfully converted {converted}/{len(json_files)} files")
    print(f"[+] Excel backups saved to: {backup_dir}/")
    
    # Create comprehensive backup with all data
    print()
    print("[*] Creating comprehensive backup...")
    
    all_leads = []
    all_interactions = []
    
    for json_file in json_files:
        with open(json_file, 'r') as f:
            data = json.load(f)
            if 'pre-approved' in json_file:
                all_leads.extend(data)
            elif 'interaction' in json_file:
                all_interactions.extend(data)
    
    # Create master Excel workbook with multiple sheets
    if all_leads or all_interactions:
        master_file = backup_dir / f"FINX_Master_Backup_{timestamp}.xlsx"
        
        with pd.ExcelWriter(str(master_file), engine='openpyxl') as writer:
            if all_leads:
                df_leads = pd.json_normalize(all_leads)
                df_leads.to_excel(writer, sheet_name='Leads', index=False)
                print(f"    ✓ Added {len(all_leads)} leads")
            
            if all_interactions:
                df_interactions = pd.json_normalize(all_interactions)
                df_interactions.to_excel(writer, sheet_name='Interactions', index=False)
                print(f"    ✓ Added {len(all_interactions)} interactions")
        
        print(f"[+] Master backup created: {master_file}")
    
    print()
    print("="*70)
    print("BACKUP COMPLETE")
    print("="*70)

if __name__ == "__main__":
    main()
