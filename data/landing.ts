export interface HeroStat {
  value: string;
  label: string;
  sublabel: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  iconName: "Lightbulb" | "Building2" | "Store" | "Palette";
  highlights: readonly string[];
}

export type ProjectCategory =
  | "all"
  | "led-signage"
  | "bank-mall"
  | "interior-event";

export interface ProjectItem {
  id: string;
  title: string;
  scope: string;
  category: Exclude<ProjectCategory, "all">;
  imageSrc: string;
  imageAlt: string;
}

export interface WorkshopAdvantage {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const PARTNER_LOGOS: readonly string[] = [
  "BIDV",
  "GO!",
  "Vincom",
  "Vingroup",
  "Dior",
  "Decathlon",
  "Trung Nguyên Legend",
  "Eximbank",
  "Shinhan Bank",
  "Newgym",
] as const;

export const KEY_STATS: readonly HeroStat[] = [
  { value: "17+ Năm", label: "Từ 2009", sublabel: "Kinh nghiệm thực chiến" },
  { value: "30+ Nhân Sự", label: "4 tổ thi công", sublabel: "Chuyên biệt tại xưởng" },
  { value: "Toàn Quốc", label: "TP.HCM – Nghệ An", sublabel: "Thi công xuyên tỉnh" },
  { value: "100% Trực Tiếp", label: "Xưởng gốc", sublabel: "Không qua trung gian" },
] as const;

export const SERVICE_PILLARS: readonly ServicePillar[] = [
  {
    id: "signage",
    title: "Bảng hiệu & Mặt dựng chiếu sáng",
    iconName: "Lightbulb",
    highlights: [
      "Hộp đèn siêu mỏng, chữ nổi LED hắt sáng",
      "Ốp mặt dựng Alu, kim loại mặt tiền",
      "Thi công chuẩn an toàn kết cấu ngoài trời",
    ],
  },
  {
    id: "bank-mall",
    title: "Chuỗi Ngân hàng & Siêu thị",
    iconName: "Building2",
    highlights: [
      "Đồng bộ nhận diện chi nhánh toàn quốc",
      "Cổng chào, biển chỉ dẫn nội khu TTTM",
      "Đáp ứng nghiêm ngặt quy chuẩn B2B",
    ],
  },
  {
    id: "interior",
    title: "Nội thất & Không gian bán lẻ",
    iconName: "Store",
    highlights: [
      "Quầy kệ showroom, backdrop sảnh lễ tân",
      "Chuỗi phòng tập gym & cửa hàng thời trang",
      "Gia công gỗ, sắt, mica tinh xảo tại xưởng",
    ],
  },
  {
    id: "event-print",
    title: "Tiểu cảnh sự kiện & In ấn – Vẽ tường",
    iconName: "Palette",
    highlights: [
      "Trang trí Tết, lễ hội trung tâm thương mại",
      "Tranh tường mỹ thuật chuyên nghiệp",
      "In ấn kỹ thuật số khổ lớn sắc nét",
    ],
  },
] as const;

export const PROJECT_FILTERS: readonly {
  id: ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "Tất cả" },
  { id: "led-signage", label: "Bảng hiệu đêm" },
  { id: "bank-mall", label: "Ngân hàng & TTTM" },
  { id: "interior-event", label: "Nội thất & Sự kiện" },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "bidv-led",
    title: "Hệ thống bảng hiệu LED BIDV",
    scope: "Mặt dựng Alu & Chữ nổi LED",
    category: "bank-mall",
    imageSrc: "/images/projects/hello-bnb.jpg",
    imageAlt: "Bảng hiệu LED mặt tiền ngân hàng BIDV ban đêm",
  },
  {
    id: "go-mall",
    title: "Cổng chào & Chỉ dẫn GO! Mall",
    scope: "Biển chỉ dẫn & Nhận diện TTTM",
    category: "bank-mall",
    imageSrc: "/images/projects/vincom-nam-long.jpg",
    imageAlt: "Hệ thống biển chỉ dẫn trung tâm thương mại GO!",
  },
  {
    id: "trung-nguyen-led",
    title: "Showroom Trung Nguyên Legend",
    scope: "Chữ nổi LED & Quầy kệ nội thất",
    category: "led-signage",
    imageSrc: "/images/projects/hop-den-california.jpg",
    imageAlt: "Bảng hiệu LED sáng rực của Trung Nguyên Legend",
  },
  {
    id: "newgym-interior",
    title: "Chuỗi phòng tập Newgym",
    scope: "Nội thất sảnh & Đèn neon trang trí",
    category: "interior-event",
    imageSrc: "/images/projects/jackilia.jpg",
    imageAlt: "Không gian nội thất và backdrop phòng tập Newgym",
  },
  {
    id: "vincom-event",
    title: "Tiểu cảnh Lễ hội Vincom",
    scope: "Thi công tiểu cảnh & In ấn khổ lớn",
    category: "interior-event",
    imageSrc: "/images/projects/tbs.jpg",
    imageAlt: "Tiểu cảnh trang trí sự kiện tại trung tâm thương mại Vincom",
  },
  {
    id: "eximbank-signage",
    title: "Mặt dựng chi nhánh Eximbank",
    scope: "Ốp Alu & Hộp đèn nhận diện",
    category: "led-signage",
    imageSrc: "/images/projects/lien-phat.jpg",
    imageAlt: "Mặt dựng bảng hiệu ban đêm chi nhánh Eximbank",
  },
] as const;

export const WORKSHOP_ADVANTAGES: readonly WorkshopAdvantage[] = [
  {
    id: "factory-price",
    title: "Giá gốc tận xưởng Bình Tân",
    description:
      "Trực tiếp sản xuất bởi 4 tổ thợ chuyên biệt (Cơ khí, Quảng cáo, Vẽ tường, In ấn), không qua trung gian.",
  },
  {
    id: "mall-standard",
    title: "Chuẩn kỹ thuật TTTM",
    description:
      "Đội ngũ thiết kế kiến trúc – kết cấu – điện chịu lực đảm bảo an toàn tuyệt đối cho công trình lớn.",
  },
  {
    id: "on-time",
    title: "Cam kết tiến độ",
    description:
      "Điều hành trực tiếp bởi Ban Giám Đốc, chủ động nguồn vật tư và thi công xuyên tỉnh.",
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Khảo sát & Tư vấn",
    description: "Đo đạc mặt bằng thực tế, tư vấn vật liệu tối ưu chi phí.",
  },
  {
    stepNumber: "02",
    title: "Thiết kế 3D & Kết cấu",
    description: "Lên phối cảnh trực quan và bản vẽ kỹ thuật chịu lực, điện.",
  },
  {
    stepNumber: "03",
    title: "Gia công tại xưởng",
    description: "4 tổ thợ trực tiếp sản xuất đồng bộ tại xưởng Bình Tân.",
  },
  {
    stepNumber: "04",
    title: "Lắp đặt & Bảo hành",
    description: "Thi công đúng tiến độ, nghiệm thu và bảo hành dài hạn.",
  },
] as const;
