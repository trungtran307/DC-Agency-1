import os
import time
import shutil
from datetime import datetime

TARGET_DIR = r"G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien"
BACKUP_DIR = r"G:\Antigravity\Agent 6.0 By Duy Linh\Khach hang\Thep Nhat Tien\Backup"

# Ignored directories
IGNORE_DIRS = ['Backup', '.git', 'node_modules', '.gemini', '__pycache__']
RETENTION_SECONDS = 3 * 24 * 3600 # 3 days

def scan_files():
    file_mtimes = {}
    for root, dirs, files in os.walk(TARGET_DIR):
        dirs[:] = [d for d in dirs if d not in IGNORE_DIRS]
        for file in files:
            if file.endswith('.py') and "auto_backup" in file:
                continue
            if file.endswith('.bat'):
                continue
            filepath = os.path.join(root, file)
            try:
                file_mtimes[filepath] = os.path.getmtime(filepath)
            except OSError:
                pass
    return file_mtimes

def cleanup_old_backups():
    now = time.time()
    for file in os.listdir(BACKUP_DIR):
        filepath = os.path.join(BACKUP_DIR, file)
        if os.path.isfile(filepath):
            try:
                # Check modification time
                file_age = now - os.path.getmtime(filepath)
                if file_age > RETENTION_SECONDS:
                    os.remove(filepath)
                    print(f"Deleted old backup: {file}")
            except OSError:
                pass

def main():
    print("========================================")
    print(" AUTO BACKUP WATCHER STARTED")
    print(f" Target: {TARGET_DIR}")
    print(f" Backup Folder: {BACKUP_DIR}")
    print("========================================")
    
    if not os.path.exists(BACKUP_DIR):
        os.makedirs(BACKUP_DIR)
        
    last_state = scan_files()
    
    while True:
        time.sleep(5) # Quét mỗi 5 giây
        current_state = scan_files()
        
        for filepath, mtime in current_state.items():
            # Nếu file mới được tạo hoặc bị chỉnh sửa
            if filepath not in last_state or mtime > last_state[filepath]:
                try:
                    rel_path = os.path.relpath(filepath, TARGET_DIR)
                    safe_rel_name = rel_path.replace(os.sep, "__")
                    name, ext = os.path.splitext(safe_rel_name)
                    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
                    
                    new_filename = f"{name}_{timestamp}{ext}"
                    backup_path = os.path.join(BACKUP_DIR, new_filename)
                    
                    shutil.copy2(filepath, backup_path)
                    print(f"[{datetime.now().strftime('%H:%M:%S')}] Backed up: {rel_path} -> {new_filename}")
                except Exception as e:
                    print(f"Error backing up {filepath}: {e}")
                    
        last_state = current_state
        cleanup_old_backups()

if __name__ == "__main__":
    main()
