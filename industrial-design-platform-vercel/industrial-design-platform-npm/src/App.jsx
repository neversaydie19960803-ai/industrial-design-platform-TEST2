import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Search, Menu, User, Heart, Share2, Eye, ArrowRight, Star } from 'lucide-react'
import './App.css'

// Import sample images
import portfolioImage1 from './assets/vobm1FAvSVew.jpg'
import portfolioImage2 from './assets/rhTnL75Vkab7.jpg'
import designTrends from './assets/WcnTkEaONS2i.jpg'
import productDesign from './assets/WyKNA9JmNYRB.jpg'
import mouseDesign from './assets/L5yS40vnV9wy.png'

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">D</span>
                </div>
                <span className="font-bold text-xl text-foreground">Design Beyond Form</span>
              </div>
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#" className="text-foreground hover:text-primary transition-colors">作品集</a>
                <a href="#" className="text-foreground hover:text-primary transition-colors">設計師</a>
                <a href="#" className="text-foreground hover:text-primary transition-colors">分類</a>
                <a href="#" className="text-foreground hover:text-primary transition-colors">關於</a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 bg-muted rounded-lg px-3 py-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="搜索設計作品..." 
                  className="bg-transparent border-none outline-none text-sm w-48"
                />
              </div>
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4" />
              </Button>
              <Button className="hidden md:inline-flex btn-primary">
                開始建立作品集
              </Button>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Design Beyond Form
          </h1>
          <p className="text-xl text-muted-foreground mb-4">
            工業設計的靈感舞台
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            展示你的作品，分享你的故事，讓世界看見設計的力量
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-primary text-lg px-8 py-3">
              開始建立作品集
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" className="btn-secondary text-lg px-8 py-3">
              探索設計師
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">精選設計，靈感共鳴</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              匯聚全球工業設計師的代表作，從概念草圖到成品落地，感受設計思維的完整脈絡
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <Card className="project-card overflow-hidden">
              <div className="relative overflow-hidden">
                <img 
                  src={designTrends} 
                  alt="Industrial Design Trends 2024" 
                  className="project-image w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Button variant="ghost" size="sm" className="bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="category-tag">產品設計</Badge>
                  <Badge className="category-tag">概念設計</Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  2024工業設計趨勢
                </h3>
                <p className="text-muted-foreground mb-4">
                  探索未來產品設計的新方向，融合永續理念與創新科技
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">設計師 A</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      1.2k
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      89
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Card 2 */}
            <Card className="project-card overflow-hidden">
              <div className="relative overflow-hidden">
                <img 
                  src={productDesign} 
                  alt="Product Design Types" 
                  className="project-image w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Button variant="ghost" size="sm" className="bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="category-tag">家具設計</Badge>
                  <Badge className="category-tag">生活用品</Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  多元產品設計類型
                </h3>
                <p className="text-muted-foreground mb-4">
                  從家具到電子產品，展現工業設計的多樣性與創造力
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-accent rounded-full"></div>
                    <span className="text-sm text-muted-foreground">設計師 B</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      856
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      67
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Card 3 */}
            <Card className="project-card overflow-hidden">
              <div className="relative overflow-hidden">
                <img 
                  src={mouseDesign} 
                  alt="Lounge Mouse Design" 
                  className="project-image w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <Button variant="ghost" size="sm" className="bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge className="category-tag">車用電子</Badge>
                  <Badge className="category-tag">人機介面</Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Lounge Mouse 概念設計
                </h3>
                <p className="text-muted-foreground mb-4">
                  重新定義人機互動體驗，融合舒適性與功能性的創新設計
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">設計師 C</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      2.1k
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      156
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" className="btn-secondary">
              查看更多作品
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">找到你的靈感領域</h2>
            <p className="text-lg text-muted-foreground">
              探索不同設計領域，發現無限創意可能
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="project-card text-center p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🚗</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">車用電子</h3>
              <p className="text-muted-foreground mb-4">
                智能車載系統、人機介面設計、未來移動體驗
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                探索更多 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>

            <Card className="project-card text-center p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🪑</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">家具 & 生活用品</h3>
              <p className="text-muted-foreground mb-4">
                現代家具設計、生活美學、功能與美感的完美結合
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                探索更多 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>

            <Card className="project-card text-center p-8 hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">概念設計 & 原型</h3>
              <p className="text-muted-foreground mb-4">
                前瞻性設計概念、原型開發、創新思維實驗
              </p>
              <Button variant="ghost" className="text-primary hover:text-accent">
                探索更多 <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">設計，不該是孤單的旅程</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              加入我們的設計師社群，與志同道合的創作者交流，共同成長
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
              <div className="text-muted-foreground">活躍設計師</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">5,600+</div>
              <div className="text-muted-foreground">設計作品</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">890+</div>
              <div className="text-muted-foreground">設計挑戰</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">15k+</div>
              <div className="text-muted-foreground">社群互動</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              我們相信，設計是改善世界的力量
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              這個平台專為工業設計師而建，讓你的創作不再只是作品，而是被看見的價值。
              我們提供專業的展示空間、豐富的交流機會，以及持續的靈感來源，
              幫助每一位設計師在創意的道路上走得更遠。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-primary">
                了解更多
              </Button>
              <Button variant="outline" className="btn-secondary">
                聯繫我們
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">D</span>
                </div>
                <span className="font-bold text-xl">Design Beyond Form</span>
              </div>
              <p className="text-gray-400 mb-4">
                工業設計師的專業作品展示與交流平台
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">快速連結</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">作品集</a></li>
                <li><a href="#" className="hover:text-white transition-colors">設計師</a></li>
                <li><a href="#" className="hover:text-white transition-colors">分類</a></li>
                <li><a href="#" className="hover:text-white transition-colors">關於我們</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">社群</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">設計挑戰</a></li>
                <li><a href="#" className="hover:text-white transition-colors">討論區</a></li>
                <li><a href="#" className="hover:text-white transition-colors">活動</a></li>
                <li><a href="#" className="hover:text-white transition-colors">資源</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">支援</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">幫助中心</a></li>
                <li><a href="#" className="hover:text-white transition-colors">聯繫我們</a></li>
                <li><a href="#" className="hover:text-white transition-colors">隱私政策</a></li>
                <li><a href="#" className="hover:text-white transition-colors">服務條款</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Design Beyond Form. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

