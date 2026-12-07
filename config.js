// Chỉnh thông tin thiệp tại đây. Ngày dùng định dạng YYYY-MM-DD, giờ dùng HH:mm.
window.WEDDING_CONFIG = {
  groom: "Trọng Dũng",
  bride: "Thu Cúc",
  groomFull: "Nguyễn Trọng Dũng",
  brideFull: "Trần Thị Thu Cúc",
  groomFather: "Nguyễn Trọng Bắc",
  groomMother: "Nguyễn Thị Hương",
  brideFather: "Trần Thanh Sơn",
  brideMother: "Ngô Thị Thu",
  groomAddress: "TDP Ninh Tiến (Quyết Tiến), phường Cảnh Thụy, TP Bắc Ninh",
  brideAddress: "Thôn Quốc Khánh, xã Xuân Hưng, tỉnh Ninh Bình",

  // Ngày cưới (cả hai lễ cùng ngày). Đếm ngược và "Thêm vào lịch" tính tới giờ lễ sớm nhất.
  date: "2026-12-24",
  lunarDate: "Tức ngày 16 tháng 11 năm Bính Ngọ",
  brideCeremonyTime: "07:00", // Lễ Vu Quy - nhà gái
  groomCeremonyTime: "11:15", // Lễ Thành Hôn - nhà trai

  // Mời bữa cơm thân mật của từng bên.
  brideMealTime: "16:00",
  brideMealDate: "2026-12-23",
  brideMealLunar: "Tức ngày 15 tháng 11 năm Bính Ngọ",
  groomMealTime: "16:10",
  groomMealDate: "2026-12-26",
  groomMealLunar: "Tức ngày 18 tháng 11 năm Bính Ngọ",

  // Địa chỉ trong phần "Địa điểm tổ chức" (nút Chỉ đường mở Google Maps theo địa chỉ này).
  groomVenue: "TDP Ninh Tiến (Quyết Tiến), phường Cảnh Thụy, TP Bắc Ninh",
  brideVenue: "Thôn Quốc Khánh, xã Xuân Hưng, tỉnh Ninh Bình",
  // Toạ độ để hiện bản đồ có điểm ghim ngay trong thẻ địa điểm.
  groomVenueCoords: "21.194342105159283,106.28332917302573",
  brideVenueCoords: "20.2706923,106.3657916",
  // Điểm ghim chính xác cho nút "Chỉ đường" (chữ địa chỉ ở trên vẫn giữ nguyên).
  groomVenueMap: "https://www.google.com/maps/search/?api=1&query=21.194342105159283,106.28332917302573",
  brideVenueMap: "https://www.google.com/maps/place/V%E1%BA%ADt+T%C6%B0+N%C3%B4ng+Nghi%E1%BB%87p+S%C6%A1n+Thu/@20.2706923,106.3657916,17z/data=!4m6!3m5!1s0x3135e3f8aee68ac5:0x1f8c47c72b184c6b!8m2!3d20.2706923!4d106.3657916!16s%2Fg%2F11fmpk8t_7",
  // Thêm tài khoản thật khi sử dụng, ví dụ:
  // { label: "Chú rể", bank: "Vietcombank", name: "TEN CHU TAI KHOAN", number: "...", qr: "assets/images/qr-chu-re.png" }
  giftAccounts: [
    { label: "Chú rể", bank: "Vietcombank", name: "NGUYEN TRONG DUNG", number: "1064158629", qr: "assets/images/qr-chu-re.jpg" },
    { label: "Cô dâu", bank: "TPBank", name: "TRAN THI THU CUC", number: "00839446002", qr: "assets/images/qr-co-dau.jpg" },
  ],
};
