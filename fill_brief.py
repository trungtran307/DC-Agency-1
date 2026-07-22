import os
import re
from google.oauth2 import service_account
from googleapiclient.discovery import build

SCOPES = ['https://www.googleapis.com/auth/spreadsheets']
SERVICE_ACCOUNT_FILE = 'credentials.json'
SPREADSHEET_ID = '1ZPe2-lx5e_-sYmSTZ4icJJUCwWoAZOrCaD8lKrWM5AA'

# --- Colors (Theme) ---
OBSIDIAN = {"red": 15/255.0, "green": 23/255.0, "blue": 42/255.0}
AMBER_GOLD = {"red": 245/255.0, "green": 158/255.0, "blue": 11/255.0}
SLATE = {"red": 51/255.0, "green": 65/255.0, "blue": 85/255.0}
WHITE = {"red": 1.0, "green": 1.0, "blue": 1.0}
LIGHT_GRAY = {"red": 248/255.0, "green": 250/255.0, "blue": 252/255.0}
LIGHT_BLUE = {"red": 14/255.0, "green": 165/255.0, "blue": 233/255.0}

def parse_rich_text(text):
    runs = []
    pattern = re.compile(r'\[([^\]]+)\]\((https?:\/\/[^\s\)]+)\)')
    clean_text = ""
    last_idx = 0
    for match in pattern.finditer(text):
        clean_text += text[last_idx:match.start()]
        start_run = len(clean_text)
        clean_text += match.group(1)
        runs.append({
            "startIndex": start_run,
            "format": {
                "link": {"uri": match.group(2)}, 
                "foregroundColor": LIGHT_BLUE, 
                "underline": True
            }
        })
        last_idx = match.end()
    clean_text += text[last_idx:]
    if not runs:
        return {"userEnteredValue": {"stringValue": text}}
    return {"userEnteredValue": {"stringValue": clean_text}, "textFormatRuns": runs}

def main():
    creds = service_account.Credentials.from_service_account_file(SERVICE_ACCOUNT_FILE, scopes=SCOPES)
    service = build('sheets', 'v4', credentials=creds)
    
    # 1. Clear old data and format
    sheet_id = 0 # Default sheet ID
    
    # Dữ liệu brief mẫu
    title = "BRIEF YÊU CẦU DỰ ÁN"
    headers = ["STT", "Hạng Mục", "Nội Dung"]
    data = [
        ["1", "Tên dự án", "Thiết kế Website Corporate"],
        ["2", "Mục tiêu", "Tạo trang web hiện đại, chuyên nghiệp thể hiện năng lực doanh nghiệp."],
        ["3", "Đối tượng khách hàng", "B2B, các đối tác chiến lược."],
        ["4", "Tài liệu đính kèm", "▶ Nhấn vào đây để xem... [Brand Guidelines](https://example.com/brand-guidelines)"],
        ["5", "Thời gian mong đợi", "4 tuần kể từ ngày chốt brief."]
    ]
    
    requests = []
    
    # Setup columns size
    requests.append({
        "updateDimensionProperties": {
            "range": {"sheetId": sheet_id, "dimension": "COLUMNS", "startIndex": 0, "endIndex": 1},
            "properties": {"pixelSize": 60},
            "fields": "pixelSize"
        }
    })
    requests.append({
        "updateDimensionProperties": {
            "range": {"sheetId": sheet_id, "dimension": "COLUMNS", "startIndex": 1, "endIndex": 2},
            "properties": {"pixelSize": 250},
            "fields": "pixelSize"
        }
    })
    requests.append({
        "updateDimensionProperties": {
            "range": {"sheetId": sheet_id, "dimension": "COLUMNS", "startIndex": 2, "endIndex": 3},
            "properties": {"pixelSize": 500},
            "fields": "pixelSize"
        }
    })
    
    # Create Title Row
    title_cell = {
        "userEnteredValue": {"stringValue": title},
        "userEnteredFormat": {
            "backgroundColor": OBSIDIAN,
            "textFormat": {"foregroundColor": AMBER_GOLD, "bold": True, "fontSize": 14},
            "horizontalAlignment": "CENTER",
            "verticalAlignment": "MIDDLE"
        }
    }
    
    rows = []
    # Row 1: Title (Merge 3 columns later)
    rows.append({"values": [title_cell, {"userEnteredValue": {"stringValue": ""}}, {"userEnteredValue": {"stringValue": ""}}]})
    
    # Row 2: Headers
    header_cells = []
    for h in headers:
        header_cells.append({
            "userEnteredValue": {"stringValue": h},
            "userEnteredFormat": {
                "backgroundColor": SLATE,
                "textFormat": {"foregroundColor": WHITE, "bold": True},
                "horizontalAlignment": "CENTER",
                "verticalAlignment": "MIDDLE"
            }
        })
    rows.append({"values": header_cells})
    
    # Rows 3+: Data
    for idx, row_data in enumerate(data):
        bg_color = WHITE if idx % 2 == 0 else LIGHT_GRAY
        
        stt_cell = {
            "userEnteredValue": {"stringValue": row_data[0]},
            "userEnteredFormat": {
                "backgroundColor": bg_color,
                "horizontalAlignment": "CENTER",
                "verticalAlignment": "MIDDLE"
            }
        }
        
        hangmuc_cell = {
            "userEnteredValue": {"stringValue": row_data[1]},
            "userEnteredFormat": {
                "backgroundColor": bg_color,
                "horizontalAlignment": "LEFT",
                "verticalAlignment": "TOP",
                "wrapStrategy": "WRAP"
            }
        }
        
        noidung_cell = parse_rich_text(row_data[2])
        noidung_cell["userEnteredFormat"] = {
            "backgroundColor": bg_color,
            "horizontalAlignment": "LEFT",
            "verticalAlignment": "TOP",
            "wrapStrategy": "WRAP"
        }
        
        rows.append({"values": [stt_cell, hangmuc_cell, noidung_cell]})

    # Add data to requests
    requests.append({
        "updateCells": {
            "start": {"sheetId": sheet_id, "rowIndex": 0, "columnIndex": 0},
            "rows": rows,
            "fields": "userEnteredValue,userEnteredFormat,textFormatRuns"
        }
    })
    
    # Merge Title
    requests.append({
        "mergeCells": {
            "range": {"sheetId": sheet_id, "startRowIndex": 0, "endRowIndex": 1, "startColumnIndex": 0, "endColumnIndex": 3},
            "mergeType": "MERGE_ALL"
        }
    })
    
    try:
        print("Đang xóa dữ liệu cũ...")
        service.spreadsheets().values().clear(spreadsheetId=SPREADSHEET_ID, range="A1:Z1000").execute()
        
        print("Đang cập nhật format và dữ liệu mới...")
        body = {"requests": requests}
        response = service.spreadsheets().batchUpdate(spreadsheetId=SPREADSHEET_ID, body=body).execute()
        print("✅ Đã điền Brief mẫu thành công vào Google Sheets!")
    except Exception as e:
        print(f"❌ Lỗi: {e}")
        if "403" in str(e):
            print("\n*** CHÚ Ý: Tài khoản Service Account chưa được cấp quyền truy cập file này.")
            print("Vui lòng SHARE (Chia sẻ) file Google Sheets cho email sau với quyền 'Editor':")
            print(creds.service_account_email)

if __name__ == '__main__':
    main()
