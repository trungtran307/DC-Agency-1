const fs = require('fs');

const mdPath = 'G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Cua_Hang.md';
const mdContent = fs.readFileSync(mdPath, 'utf8');

const lines = mdContent.split('\n');
let currentImageStr = "";
let currentShop = null;
const shops = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  
  if (line.startsWith("## Ảnh tham chiếu:")) {
    currentImageStr = line.replace("## Ảnh tham chiếu:", "").trim();
  }
  else if (line.startsWith("- **Ảnh tham chiếu:**")) { 
    if (currentShop) currentShop.image = line.replace("- **Ảnh tham chiếu:**", "").trim();
  }
  else if (line.startsWith("**") && /^\*\*\d+\./.test(line)) {
    if (currentShop) shops.push(currentShop);
    
    let cleanLine = line.replace(/\*\*/g, ""); 
    let match = cleanLine.match(/^(\d+)\.\s*(.*)/);
    
    if (match) {
      currentShop = {
        name: match[2],
        address: "",
        phone: "",
        image: currentImageStr
      };
    }
  }
  else if (line.startsWith("- **Địa chỉ:**")) {
    if (currentShop) {
      let addr = line.replace("- **Địa chỉ:**", "").trim();
      if (addr.includes("Không ghi rõ") || addr.includes("Bị mờ") || addr.includes("Không có") || addr.includes("Bị cắt")) addr = "";
      addr = addr.replace(/Cơ sở \d+:\s*/gi, "").trim();
      currentShop.address = addr;
    }
  }
  else if (line.startsWith("- **SĐT:**")) {
    if (currentShop) {
      let phone = line.replace("- **SĐT:**", "").trim();
      if (phone.includes("Không ghi rõ") || phone.includes("Bị cắt") || phone.includes("Bị mờ")) phone = "";
      currentShop.phone = phone;
    }
  }
}
if (currentShop) shops.push(currentShop);

function getHouseNum(addr) {
  if (!addr) return 99999; // Empty address at the end
  
  const match = addr.match(/\d+/);
  if (match) {
    return parseInt(match[0], 10);
  }
  // Address without number goes before empty ones but after numbered ones
  return 99998;
}

// Sort by house number
shops.sort((a, b) => getHouseNum(a.address) - getHouseNum(b.address));

let newMd = "# Danh sách cửa hàng thị trường (Khách hàng Powa)\n\n";
shops.forEach((shop, idx) => {
  newMd += `**${idx + 1}. ${shop.name}**\n`;
  newMd += `- **Địa chỉ:** ${shop.address}\n`;
  newMd += `- **SĐT:** ${shop.phone}\n`;
  newMd += `- **Ảnh tham chiếu:** ${shop.image}\n\n`;
});

fs.writeFileSync(mdPath, newMd, 'utf8');
console.log("Sorted MD file successfully.");
