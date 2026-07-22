$ppt = New-Object -ComObject PowerPoint.Application
$ppt.Visible = [Microsoft.Office.Core.MsoTriState]::msoTrue
$pres = $ppt.Presentations.Add()

# Slide 1: Title
$slide1 = $pres.Slides.Add(1, 1) # ppLayoutTitle
$slide1.Shapes.Title.TextFrame.TextRange.Text = "DAT CANG AGENCY - MARKETING PROPOSAL"
$slide1.Shapes(2).TextFrame.TextRange.Text = "KHACH HANG: CHONG SET HAI PHONG (CHI DUNG)`nGiai phap Tang doanh thu ban vat tu & Khang dinh nang luc thi cong"

# Slide 2: Vấn đề
$slide2 = $pres.Slides.Add(2, 2) # ppLayoutText
$slide2.Shapes.Title.TextFrame.TextRange.Text = "TAI SAO CAN MARKETING NGAY?"
$slide2.Shapes(2).TextFrame.TextRange.Text = "1. Khung hoang niem tin B2C: Khach hang so hang gia. Can tro thanh nguoi bao chung niem tin.`n2. Mo vang SEO: Website dang Top 1 nhung thieu danh muc ban le.`n3. Dong tien: Ban le vat tu tao ra dong tien luan chuyen moi ngay."

# Slide 3: Tổng quan 4 Dịch vụ
$slide3 = $pres.Slides.Add(3, 2)
$slide3.Shapes.Title.TextFrame.TextRange.Text = "4 DICH VU COT LOI"
$slide3.Shapes(2).TextFrame.TextRange.Text = "1. QUAN TRI FANPAGE: Dinh vi uy tin`n2. SAN XUAT 15 VIDEO: Vu khi chot sale`n3. QUAN TRI WEBSITE & SEO: Cua hang so B2B`n4. QUANG CAO (ADS): Do traffic hung Data"

# Slide 4: Dịch vụ 1
$slide4 = $pres.Slides.Add(4, 2)
$slide4.Shapes.Title.TextFrame.TextRange.Text = "1. FANPAGE: XAY DUNG NIEM TIN"
$slide4.Shapes(2).TextFrame.TextRange.Text = "- Dang tai noi dung tu van ky thuat, phan biet vat tu that/gia.`n- Hinh anh cong truong thuc te tao do tin cay tuyet doi.`n- Tai thiet lap lai bo mat so chuyen nghiep."

# Slide 5: Dịch vụ 2
$slide5 = $pres.Slides.Add(5, 2)
$slide5.Shapes.Title.TextFrame.TextRange.Text = "2. VIDEO SHORT: DANH MANH THI GIAC"
$slide5.Shapes(2).TextFrame.TextRange.Text = "- San xuat 15 Video (Kich ban chuyen sau, bat trend).`n- Toi uu tan suat hien thi tren Tiktok/Reels.`n- Review truc tiep vat tu tai kho & flycam tai cong truong."

# Slide 6: Dịch vụ 3
$slide6 = $pres.Slides.Add(6, 2)
$slide6.Shapes.Title.TextFrame.TextRange.Text = "3. WEB & SEO: CUA HANG SO B2B"
$slide6.Shapes(2).TextFrame.TextRange.Text = "- Bo sung danh muc vat tu thuong mai vao Web cu.`n- Duy tri Top 1 Google de hung traffic thau tho.`n- Toi uu Form dang ky nhan bao gia ban buon/si."

# Slide 7: Báo giá
$slide7 = $pres.Slides.Add(7, 2)
$slide7.Shapes.Title.TextFrame.TextRange.Text = "BANG BAO GIA DICH VU"
$slide7.Shapes(2).TextFrame.TextRange.Text = "1. Fanpage (Goi Co Ban): 6.499.000 VND`n2. Video Short 1 (Bat Trend): 12.499.000 VND`n3. Quan tri Website (Cap nhat & SEO): 2.939.000 VND`n`nTONG CHI PHI DICH VU: 21.937.000 VND`n`n4. Ads: Tuy chon (De xuat 10.000.000 VND)"

$savePath = "d:\Work\Agent 6.0 By Duy Linh\Khach hang\Chị Dung - Thiết bị chống sét hải phòng\Slide_Proposal_ChongSetHP.pptx"
$pres.SaveAs($savePath)
$pres.Close()
$ppt.Quit()
