export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  category: string;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export type MenuItem = {
  id: string;
  label: string;
  href: string;
  sort_order: number;
  visible: boolean;
};

export type SiteSettings = {
  company: {
    name: string;
    short_name: string;
    tagline: string;
    hotline: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    tax_code: string;
    facebook: string;
    zalo: string;
  };
  home: {
    hero_eyebrow: string;
    hero_title: string;
    hero_subtitle: string;
    stats: { value: string; label: string }[];
  };
  about: {
    intro: string;
    mission: string;
    points: string[];
  };
  services: {
    items: { title: string; desc: string }[];
  };
  contact: {
    title: string;
    subtitle: string;
    map_embed: string;
  };
};

// Nội dung mặc định — hiển thị khi chưa kết nối Supabase
export const DEFAULT_SETTINGS: SiteSettings = {
  company: {
    name: "TÍN PHÁT LOGISTICS",
    short_name: "Tín Phát",
    tagline: "Khai thuê hải quan & vận chuyển hàng hóa XNK",
    hotline: "1900 0000",
    phone: "0900 000 000",
    email: "info@tinphat-logistics.vn",
    address: "Khu vực cảng Cát Lái, TP. Thủ Đức, TP. Hồ Chí Minh",
    hours: "T2 - T7: 08:00 - 17:30",
    tax_code: "0312XXXXXX",
    facebook: "",
    zalo: "",
  },
  home: {
    hero_eyebrow: "Thông quan nhanh — Giao hàng đúng hẹn",
    hero_title:
      "Khai thuê hải quan & vận chuyển hàng hóa xuất nhập khẩu",
    hero_subtitle:
      "Đối tác logistics tại TP. Hồ Chí Minh và các tỉnh lân cận. Chúng tôi lo trọn gói thủ tục hải quan, vận chuyển container và giao nhận nội địa cho doanh nghiệp của bạn.",
    stats: [
      { value: "5.000+", label: "Tờ khai mỗi năm" },
      { value: "12 giờ", label: "Thông quan trung bình" },
      { value: "99,2%", label: "Giao đúng hẹn" },
      { value: "10+", label: "Năm kinh nghiệm" },
    ],
  },
  about: {
    intro:
      "Chúng tôi là đơn vị chuyên cung cấp dịch vụ khai thuê hải quan và vận chuyển hàng hóa xuất nhập khẩu, trụ sở đặt tại TP. Hồ Chí Minh — đầu mối giao thương lớn nhất cả nước.",
    mission:
      "Giúp doanh nghiệp thông quan nhanh, đúng quy định và tối ưu chi phí, để bạn yên tâm tập trung vào hoạt động kinh doanh cốt lõi.",
    points: [
      "Đội ngũ khai báo am hiểu HS code và chính sách mặt hàng",
      "Mạng lưới xe container, xe tải phủ khắp khu vực phía Nam",
      "Báo giá minh bạch, cập nhật tiến độ theo thời gian thực",
      "Hỗ trợ chứng từ C/O, kiểm tra chuyên ngành, hoàn thuế",
    ],
  },
  services: {
    items: [
      {
        title: "Khai thuê hải quan",
        desc: "Khai báo điện tử, áp mã HS, xử lý luồng vàng/đỏ, làm thủ tục thông quan xuất - nhập khẩu trọn gói.",
      },
      {
        title: "Vận chuyển container",
        desc: "Kéo container từ cảng Cát Lái, Cái Mép, ICD về kho doanh nghiệp tại HCM, Bình Dương, Đồng Nai, Long An.",
      },
      {
        title: "Giao nhận nội địa",
        desc: "Vận chuyển hàng lẻ, hàng nguyên xe nội địa khu vực phía Nam, giao tận nơi đúng tiến độ.",
      },
      {
        title: "Chứng từ & chuyên ngành",
        desc: "Xin C/O, công bố hợp quy, kiểm dịch, kiểm tra chất lượng và các thủ tục chuyên ngành liên quan.",
      },
      {
        title: "Tư vấn thuế XNK",
        desc: "Tư vấn biểu thuế, ưu đãi theo FTA, thủ tục hoàn thuế và tối ưu chi phí cho lô hàng.",
      },
      {
        title: "Cho thuê kho bãi",
        desc: "Lưu kho, gom hàng, đóng rút container tại khu vực gần cảng, an toàn và linh hoạt.",
      },
    ],
  },
  contact: {
    title: "Liên hệ nhận báo giá",
    subtitle:
      "Để lại thông tin lô hàng, chúng tôi sẽ tư vấn và báo giá trong thời gian sớm nhất.",
    map_embed: "",
  },
};

export const DEFAULT_MENU: MenuItem[] = [
  { id: "1", label: "Trang chủ", href: "/", sort_order: 1, visible: true },
  { id: "2", label: "Giới thiệu", href: "/gioi-thieu", sort_order: 2, visible: true },
  { id: "3", label: "Dịch vụ", href: "/dich-vu", sort_order: 3, visible: true },
  { id: "4", label: "Tin tức", href: "/tin-tuc", sort_order: 4, visible: true },
  { id: "5", label: "Liên hệ", href: "/lien-he", sort_order: 5, visible: true },
];
