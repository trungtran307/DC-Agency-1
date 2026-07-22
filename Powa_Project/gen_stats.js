const fs = require('fs');
const path = require('path');

const data = fs.readFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Danh_Sach_Chi_Tiet.md', 'utf8');

const shops = [];
const shopBlocks = data.split(/\*\*(\d+\.\s+.*?)\*\*/g);

for (let i = 1; i < shopBlocks.length; i += 2) {
    const shopName = shopBlocks[i].trim();
    const shopDetails = shopBlocks[i+1];
    
    const domainMatch = shopDetails.match(/- \*\*Lĩnh vực:\*\* (.*)/);
    const domain = domainMatch ? domainMatch[1].trim() : "Chưa xác định";
    
    shops.push({ name: shopName, domain: domain });
}

const categories = {
    "F&B (Ăn uống, Cafe, Trà sữa, Quán Nhậu)": [],
    "Thời trang & Phụ kiện (Quần áo, Giày dép, Mắt kính, Trang sức, Túi xách)": [],
    "Làm đẹp & Chăm sóc cá nhân (Spa, Hair Salon, Nail, Mỹ phẩm)": [],
    "Y tế & Sức khỏe (Nhà thuốc, Phòng khám, Nha khoa, Bệnh viện)": [],
    "Giáo dục (Trung tâm, Luyện thi)": [],
    "Dịch vụ Công nghệ & Kỹ thuật (Điện thoại, Máy tính, Sửa chữa, Điện máy)": [],
    "Tiêu dùng & Bán lẻ (Siêu thị, Tạp hóa, Cửa hàng tiện lợi, Thực phẩm)": [],
    "Nội thất & Gia dụng (Đồ gỗ, Rèm, Chăn ga gối đệm)": [],
    "Dịch vụ Khác (Khách sạn, Du lịch, Pháp lý, Tài chính, Chụp ảnh, Thú cưng...)": []
};

function categorize(domain) {
    let text = domain.toLowerCase();
    
    if (text.match(/ăn uống|f&b|cafe|trà|quán ăn|nhà hàng|bánh mì|lẩu|nướng|bún|phở|cà phê|sữa|đồ uống|sinh tố|nhậu|bia|ốc|kem|đồ ngọt|tráng miệng|đồ chay/i)) return "F&B (Ăn uống, Cafe, Trà sữa, Quán Nhậu)";
    
    if (text.match(/thời trang|quần áo|giày|dép|túi xách|kính|mắt kính|trang sức|vest|áo dài|balo|sneaker/i)) return "Thời trang & Phụ kiện (Quần áo, Giày dép, Mắt kính, Trang sức, Túi xách)";
    
    if (text.match(/làm đẹp|spa|hair|salon|cắt tóc|nail|mỹ phẩm|thẩm mỹ|gội đầu|làm móng|nước hoa|barber/i)) return "Làm đẹp & Chăm sóc cá nhân (Spa, Hair Salon, Nail, Mỹ phẩm)";
    
    if (text.match(/y tế|nhà thuốc|nha khoa|phòng khám|khám chữa bệnh|bệnh viện|dược|thuốc|sức khỏe|massage/i)) return "Y tế & Sức khỏe (Nhà thuốc, Phòng khám, Nha khoa, Bệnh viện)";
    
    if (text.match(/giáo dục|trung tâm|luyện thi|ngoại ngữ|dạy/i)) return "Giáo dục (Trung tâm, Luyện thi)";
    
    if (text.match(/điện thoại|apple|sửa chữa|máy tính|công nghệ|kỹ thuật|điện máy|âm thanh|sim|laptop|phụ kiện điện thoại/i)) return "Dịch vụ Công nghệ & Kỹ thuật (Điện thoại, Máy tính, Sửa chữa, Điện máy)";
    
    if (text.match(/tiêu dùng|siêu thị|tạp hóa|cửa hàng tiện lợi|thực phẩm|circle k|trái cây|đồ dùng|thịt/i)) return "Tiêu dùng & Bán lẻ (Siêu thị, Tạp hóa, Cửa hàng tiện lợi, Thực phẩm)";
    
    if (text.match(/nội thất|gia dụng|rèm|chăn|ga|gối|đệm|đồ gỗ|tủ/i)) return "Nội thất & Gia dụng (Đồ gỗ, Rèm, Chăn ga gối đệm)";
    
    return "Dịch vụ Khác (Khách sạn, Du lịch, Pháp lý, Tài chính, Chụp ảnh, Thú cưng...)";
}

shops.forEach(s => {
    let cat = categorize(s.domain);
    categories[cat].push(s);
});

const sorted = Object.entries(categories).sort((a,b) => b[1].length - a[1].length);

let md = "# 📊 Thống Kê Phân Bổ Ngành Nghề Cửa Hàng Phố Lê Lợi\n\n";
md += `Dựa trên tổng số ${shops.length} cửa hàng và dịch vụ đã khảo sát trên phố Lê Lợi, dưới đây là số liệu thống kê mức độ phân bổ theo các nhóm ngành nghề chính:\n\n`;

md += "| Nhóm ngành nghề | Số lượng | Tỷ lệ |\n";
md += "| --- | :---: | :---: |\n";
sorted.forEach(([cat, list]) => {
    if (list.length > 0) {
        let percent = ((list.length / shops.length) * 100).toFixed(1);
        let shortCat = cat.split(" (")[0];
        md += `| **${shortCat}** | ${list.length} | ${percent}% |\n`;
    }
});
md += `| **Tổng Cộng** | **${shops.length}** | **100%** |\n\n`;

md += "---\n\n## 📋 Danh sách chi tiết theo nhóm ngành\n\n";

sorted.forEach(([cat, list]) => {
    if (list.length > 0) {
        md += `### 🛒 ${cat} (${list.length} cơ sở)\n`;
        list.forEach(s => {
            md += `- ${s.name}\n`;
        });
        md += "\n";
    }
});

fs.writeFileSync('G:/Antigravity/Agent 6.0 By Duy Linh/Powa_Project/Thong_Ke_Nganh_Nghe.md', md);
console.log("Done generating detailed stats!");
