import os
from google.oauth2 import service_account
from googleapiclient.discovery import build

SCOPES = ['https://www.googleapis.com/auth/spreadsheets']
SERVICE_ACCOUNT_FILE = 'credentials.json'

def main():
    if not os.path.exists(SERVICE_ACCOUNT_FILE):
        print("Không tìm thấy file credentials.json")
        return

    print("Đang đọc credentials.json...")
    creds = service_account.Credentials.from_service_account_file(
            SERVICE_ACCOUNT_FILE, scopes=SCOPES)
    
    print("Đang kết nối tới Google Sheets API...")
    try:
        service = build('sheets', 'v4', credentials=creds)
        # Call the Sheets API
        sheet = service.spreadsheets()
        print("✅ Kết nối thành công! Service bot email:", creds.service_account_email)
    except Exception as err:
        print("❌ Lỗi khi kết nối:", err)

if __name__ == '__main__':
    main()
