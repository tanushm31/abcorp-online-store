"use client"

import { useState } from "react"
import { ShoppingCart, Plus, Minus, X, Leaf, Heart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  description: string
  rating: number
  reviews: number
  benefits: string[]
}

interface CartItem extends Product {
  quantity: number
}

const products: Product[] = [
  {
    id: 1,
    name: "Ashwagandha Root Extract",
    price: 24.99,
    originalPrice: 29.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "herbal-supplements",
    description: "Premium organic Ashwagandha root extract for stress relief and vitality",
    rating: 4.8,
    reviews: 156,
    benefits: ["Stress Relief", "Energy Boost", "Sleep Support"],
  },
  {
    id: 2,
    name: "Turmeric Curcumin Complex",
    price: 19.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "herbal-supplements",
    description: "High-potency turmeric with black pepper for maximum absorption",
    rating: 4.7,
    reviews: 203,
    benefits: ["Anti-inflammatory", "Joint Health", "Immunity"],
  },
  {
    id: 3,
    name: "Brahmi Memory Support",
    price: 22.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "herbal-supplements",
    description: "Traditional Brahmi herb for cognitive function and mental clarity",
    rating: 4.6,
    reviews: 89,
    benefits: ["Memory", "Focus", "Mental Clarity"],
  },
  {
    id: 4,
    name: "Lavender Essential Oil",
    price: 16.99,
    originalPrice: 21.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "essential-oils",
    description: "Pure therapeutic grade lavender oil for relaxation and aromatherapy",
    rating: 4.9,
    reviews: 312,
    benefits: ["Relaxation", "Sleep", "Aromatherapy"],
  },
  {
    id: 5,
    name: "Tea Tree Oil",
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "essential-oils",
    description: "Antibacterial tea tree oil for skin care and natural healing",
    rating: 4.5,
    reviews: 178,
    benefits: ["Skin Care", "Antibacterial", "Natural Healing"],
  },
  {
    id: 6,
    name: "Eucalyptus Oil",
    price: 13.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "essential-oils",
    description: "Refreshing eucalyptus oil for respiratory support and mental clarity",
    rating: 4.4,
    reviews: 95,
    benefits: ["Respiratory", "Mental Clarity", "Refreshing"],
  },
  {
    id: 7,
    name: "Complete Wellness Starter Kit",
    price: 89.99,
    originalPrice: 119.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "wellness-kits",
    description: "Everything you need to start your Ayurvedic wellness journey",
    rating: 4.8,
    reviews: 67,
    benefits: ["Complete Package", "Beginner Friendly", "Value Pack"],
  },
  {
    id: 8,
    name: "Stress Relief Bundle",
    price: 64.99,
    originalPrice: 79.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "wellness-kits",
    description: "Curated collection of herbs and oils for natural stress management",
    rating: 4.7,
    reviews: 134,
    benefits: ["Stress Relief", "Natural", "Curated Selection"],
  },
  {
    id: 9,
    name: "Sleep & Relaxation Kit",
    price: 54.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "wellness-kits",
    description: "Promote restful sleep with this carefully selected wellness kit",
    rating: 4.6,
    reviews: 98,
    benefits: ["Better Sleep", "Relaxation", "Night Routine"],
  },
]

const categories = [
  { id: "all", name: "All Products", icon: Leaf },
  { id: "herbal-supplements", name: "Herbal Supplements", icon: Leaf },
  { id: "essential-oils", name: "Essential Oils", icon: Heart },
  { id: "wellness-kits", name: "Wellness Kits", icon: Star },
]

export default function AyurvedicStore() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      if (existingItem) {
        return prevCart.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prevCart, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId)
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) => (item.id === productId ? { ...item, quantity: item.quantity - 1 } : item))
      }
      return prevCart.filter((item) => item.id !== productId)
    })
  }

  const removeItemCompletely = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <h1 className="text-2xl font-bold text-green-800">AyurVeda Wellness</h1>
            </div>
            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="relative border-green-200 hover:bg-green-50 bg-transparent"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {getTotalItems() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-green-600">
                      {getTotalItems()}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-lg">
                <SheetHeader>
                  <SheetTitle className="text-green-800">Shopping Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">Your cart is empty</p>
                  ) : (
                    <>
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 bg-green-50 p-4 rounded-lg">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="h-16 w-16 rounded-md object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-green-800">{item.name}</h4>
                            <p className="text-sm text-green-600">${item.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromCart(item.id)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button size="sm" variant="outline" onClick={() => addToCart(item)} className="h-8 w-8 p-0">
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeItemCompletely(item.id)}
                              className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-semibold text-green-800">Total: ${getTotalPrice().toFixed(2)}</span>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">Proceed to Checkout</Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Natural Wellness, Ancient Wisdom</h2>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Discover the power of Ayurvedic healing with our carefully curated collection of herbs, oils, and wellness
            products
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="bg-white/60 backdrop-blur-sm border-b border-green-100 sticky top-[73px] z-30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`${
                    selectedCategory === category.id
                      ? "bg-green-600 hover:bg-green-700 text-white"
                      : "border-green-200 text-green-700 hover:bg-green-50"
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {category.name}
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-lg transition-shadow duration-300 border-green-100 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.originalPrice && (
                    <Badge className="absolute top-3 left-3 bg-amber-500 hover:bg-amber-600">
                      Save ${(product.originalPrice - product.price).toFixed(2)}
                    </Badge>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating) ? "text-amber-400 fill-current" : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-sm text-gray-600 ml-1">({product.reviews})</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-lg text-green-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {product.benefits.slice(0, 3).map((benefit) => (
                      <Badge key={benefit} variant="secondary" className="text-xs bg-green-100 text-green-700">
                        {benefit}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-green-700">${product.price.toFixed(2)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                    <Button
                      onClick={() => addToCart(product)}
                      className="bg-green-600 hover:bg-green-700 text-white"
                      size="sm"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-6 w-6" />
                <h3 className="text-xl font-bold">AyurVeda Wellness</h3>
              </div>
              <p className="text-green-200">
                Bringing you the finest Ayurvedic products for natural health and wellness.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-200">
                <li>About Us</li>
                <li>Contact</li>
                <li>Shipping Info</li>
                <li>Returns</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-green-200">
                <li>Herbal Supplements</li>
                <li>Essential Oils</li>
                <li>Wellness Kits</li>
                <li>Gift Cards</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-200">
            <p>&copy; 2024 AyurVeda Wellness. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
