"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ChevronRight,
  Shield,
  AlertTriangle,
  Eye,
  Zap,
  Video,
  Users,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react"

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    vehicleType: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", phone: "", email: "", vehicleType: "" })
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SafeVision</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#features" className="text-foreground hover:text-primary transition">
              Tính năng
            </a>
            <a href="#pricing" className="text-foreground hover:text-primary transition">
              Giá
            </a>
            <a href="#faq" className="text-foreground hover:text-primary transition">
              FAQ
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Liên hệ
            </a>
          </nav>
          <Button className="bg-primary hover:bg-secondary text-primary-foreground rounded-full">Đăng ký</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                ✨ Công nghệ AI tiên tiến
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground leading-tight">
                Tránh Va Chạm Tức Thì Với Công Nghệ AI SafeVision
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Giảm rủi ro giao thông, giám sát thông minh và cảnh báo thời gian thực. Bảo vệ hành trình của bạn với độ
                chính xác 98%.
              </p>
              <div className="flex gap-4 pt-6">
                <Button
                  className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-6 rounded-full text-base font-semibold gap-2"
                  size="lg"
                >
                  Đăng ký trải nghiệm miễn phí
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 rounded-full text-base font-semibold border-primary text-primary hover:bg-blue-50 gap-2 bg-transparent"
                  size="lg"
                >
                  <Video className="w-4 h-4" />
                  Xem demo thực tế
                </Button>
              </div>
            </div>
            <img src="Distance-Keeping-Alert.png"  alt="" />
            
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Những Rủi Ro Trên Đường</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hàng triệu tai nạn xảy ra mỗi năm do thiếu quan sát và cảnh báo
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: AlertTriangle, title: "Thiếu quan sát", desc: "Điểm mù khó phát hiện" },
              { icon: Zap, title: "Phản ứng chậm", desc: "Không đủ thời gian xử lý" },
              { icon: Users, title: "Chạy xe dài", desc: "Mệt mỏi, giảm tập trung" },
            ].map((item, idx) => (
              <Card key={idx} className="p-8 border-blue-100 hover:shadow-lg transition">
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Giải Pháp SafeVision</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            AI phân tích tình huống giao thông theo thời gian thực
          </p>
          <div className="space-y-6">
            {[
              { num: "1", title: "Phân tích tình huống", desc: "AI nhận diện người, xe, vật cản trong 0.2 giây" },
              { num: "2", title: "Cảnh báo trước", desc: "Cảnh báo va chạm phía trước, sau, và điểm mù" },
              { num: "3", title: "Xử lý thời gian thực", desc: "Thu thập & xử lý dữ liệu ngay lập tức" },
              { num: "4", title: "Ghi lại sự cố", desc: "Tự động ghi video khi phát hiện nguy hiểm" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {item.num}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Tính Năng Nổi Bật</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            Công nghệ tiên tiến cho an toàn tối đa
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Cảm biến AI chính xác", desc: "Phát hiện chính xác 98%, phản ứng < 0.2s" },
              { icon: Eye, title: "Nhận diện toàn diện", desc: "Người, xe, vật cản, biển báo giao thông" },
              { icon: AlertTriangle, title: "Cảnh báo đa phương", desc: "Âm thanh + hình ảnh trên màn hình" },
              { icon: Video, title: "Ghi lại tự động", desc: "Video sự cố với timestamp chính xác" },
              { icon: Zap, title: "Tích hợp thông minh", desc: "Kết nối điện thoại & hệ thống doanh nghiệp" },
              { icon: Shield, title: "Bảo mật cao", desc: "Dữ liệu được mã hóa và bảo vệ tuyệt đối" },
            ].map((item, idx) => (
              <Card key={idx} className="p-8 border-blue-100 hover:shadow-lg transition">
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Tình Huống Thực Tế</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            SafeVision xử lý các tình huống nguy hiểm
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Quẹo trái", desc: "Cảnh báo xe từ hướng đối diện" },
              { title: "Vào cua", desc: "Phát hiện người đi bộ trên cua" },
              { title: "Tốc độ cao", desc: "Cảnh báo giảm tốc độ khi cần" },
              { title: "Điểm mù", desc: "Nhận diện xe ở điểm mù" },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-blue-100 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-lg mx-auto mb-4 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">Tại Sao Chọn SafeVision</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {[
                "Công nghệ AI thế hệ mới nhất",
                "Phát hiện nhanh < 0.2 giây",
                "Độ chính xác 98%",
                "Sử dụng cho xe máy, ô tô, xe tải",
                "Hỗ trợ 24/7",
                "Quản lý dữ liệu qua App Mobile xem lưu trữ video, thống kê, báo cáo sự kiện.",
                "Bảo hành 1 năm",
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                  <span className="text-lg text-foreground font-medium">{item}</span>
                </div>
              ))}
            </div>
            <img src="\ridevision-australia.webp" alt="Demo SafeVision" />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Bảng Giá</h2>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            Chọn gói phù hợp với nhu cầu của bạn
          </p>
          <div className="text-center gap-8">
            {[
              {
                name: "Gói Cá Nhân",
                price: "3,190,000 VNĐ",
                desc: "Cho người lái xe cá nhân",
                features: ["1 thiết bị", "Cảnh báo toàn phương", "Ghi video 24/7", "Bảo hành 2 năm"],
                 featured: true,
              }
             
            ].map((plan, idx) => (
              <Card
                key={idx}
                className={`p-8 border-2 transition ${plan.featured ? "border-primary bg-gradient-to-br from-blue-50 to-white" : "border-blue-100"}`}
              >
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6">{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  {plan.price !== "Liên hệ" && <span className="text-sm text-muted-foreground"> VND</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex gap-2 items-center text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${plan.featured ? "bg-primary hover:bg-secondary text-primary-foreground" : "border-primary text-primary hover:bg-blue-50"}`}
                  variant={plan.featured ? "default" : "outline"}
                >
                  {plan.price === "Liên hệ" ? "Nhận báo giá" : "Mua ngay"}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">Khách Hàng Nói Gì</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Nguyễn Văn A",
                role: "Tài xế Grab",
                text: "SafeVision đã giúp tôi tránh được 3 tai nạn trong 2 tháng. Tôi cảm thấy an toàn hơn khi lái xe.",
                rating: 5,
              },
              {
                name: "Công ty Logistics XYZ",
                role: "Quản lý đội xe",
                text: "Hệ thống giám sát của SafeVision giúp chúng tôi giảm tai nạn 40% và tiết kiệm chi phí bảo hiểm.",
                rating: 5,
              },
              {
                name: "Trần Thị B",
                role: "Lái xe chở hàng",
                text: "Cảnh báo thời gian thực rất hữu ích cho các chuyến đường dài. Tôi không còn lo lắng về điểm mù nữa.",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-8 border-blue-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16 text-center">Câu Hỏi Thường Gặp</h2>
          <div className="space-y-6">
            {[
              {
                q: "Lắp đặt bao lâu?",
                a: "Lắp đặt SafeVision mất khoảng 30-45 phút. Đội kỹ thuật của chúng tôi hỗ trợ lắp đặt tại chỗ hoặc bạn có thể tự lắp theo hướng dẫn.",
              },
              {
                q: "Hệ thống hoạt động khi mất mạng không?",
                a: "Có, SafeVision hoạt động độc lập. Nó chỉ cần kết nối mạng để gửi dữ liệu và nhận cập nhật. Cảnh báo luôn hoạt động ngay cả khi offline.",
              },
              {
                q: "Bảo hành thế nào?",
                a: "Tất cả sản phẩm SafeVision đều có bảo hành từ 2-3 năm tùy gói. Chúng tôi cung cấp sửa chữa miễn phí và thay thế các bộ phận lỗi.",
              },
              {
                q: "Tương thích với loại xe nào?",
                a: "SafeVision tương thích với xe máy, ô tô, xe tải và các phương tiện giao thông khác. Chúng tôi có bộ lắp đặt riêng cho mỗi loại.",
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-8 border-blue-100">
                <h3 className="text-lg font-bold text-foreground mb-3">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Bảo vệ hành trình của bạn từ hôm nay</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Không còn lo lắng về va chạm. SafeVision là người bảo vệ của bạn trên mọi chuyến đi.
          </p>
          <div className="flex gap-4 justify-center pt-6">
            <Button className="bg-white text-primary hover:bg-blue-50 px-8 py-6 rounded-full font-semibold" size="lg">
              Đăng ký ngay
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/20 px-8 py-6 rounded-full font-semibold bg-transparent"
              size="lg"
            >
              Liên hệ sales
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-2 text-center">Nhận tư vấn miễn phí</h2>
          <p className="text-muted-foreground text-center mb-12">
            Điền thông tin để đội tư vấn SafeVision liên hệ bạn trong vòng 24 giờ
          </p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Họ tên"
                className="w-full px-6 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Số điện thoại"
                className="w-full px-6 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-6 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <select
              className="w-full px-6 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              value={formData.vehicleType}
              onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
            >
              <option value="">Chọn loại xe</option>
              <option value="motorbike">Xe máy</option>
              <option value="car">Ô tô</option>
              <option value="truck">Xe tải</option>
              <option value="other">Khác</option>
            </select>
            <Button
              className="w-full bg-primary hover:bg-secondary text-primary-foreground py-6 font-semibold text-base rounded-lg"
              type="submit"
            >
              Gửi thông tin
            </Button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-6 h-6" />
                <span className="font-bold text-lg">SafeVision</span>
              </div>
              <p className="text-sm opacity-80">Công nghệ AI cho an toàn giao thông</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Sản phẩm</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100">
                    Tính năng
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Giá
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100">
                    Demo
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liên hệ</h4>
              <ul className="space-y-3 text-sm opacity-80">
                <li className="flex gap-2 items-center">
                  <Phone className="w-4 h-4" />
                  <span>1800 1234</span>
                </li>
                <li className="flex gap-2 items-center">
                  <Mail className="w-4 h-4" />
                  <span>info@safevision.vn</span>
                </li>
                <li className="flex gap-2 items-start">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span>Hà Nội, Việt Nam</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Mạng xã hội</h4>
              <div className="flex gap-4">
                <Facebook className="w-5 h-5 hover:opacity-100 opacity-80 cursor-pointer" />
                <Twitter className="w-5 h-5 hover:opacity-100 opacity-80 cursor-pointer" />
                <Linkedin className="w-5 h-5 hover:opacity-100 opacity-80 cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-75">
            <p>&copy; 2025 SafeVision. Tất cả quyền được bảo lưu.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:opacity-100">
                Chính sách bảo mật
              </a>
              <a href="#" className="hover:opacity-100">
                Điều khoản dịch vụ
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
