"use client";

import { useState } from "react";
import Image from "next/image";
import {
	Star,
	Heart,
	Share2,
	ShoppingCart,
	Minus,
	Plus,
	Shield,
	Truck,
	RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AyurvedicProductPage() {
	const [selectedImage, setSelectedImage] = useState(0);
	const [quantity, setQuantity] = useState(1);
	const [selectedSize, setSelectedSize] = useState("250g");

	const productImages = [
		"/placeholder.svg?height=600&width=600&text=Ashwagandha+Powder+Main",
		"/placeholder.svg?height=600&width=600&text=Ashwagandha+Powder+Side",
		"/placeholder.svg?height=600&width=600&text=Ashwagandha+Powder+Back",
		"/placeholder.svg?height=600&width=600&text=Ashwagandha+Powder+Usage",
	];

	const sizes = [
		{ size: "100g", price: 24.99, originalPrice: 29.99 },
		{ size: "250g", price: 49.99, originalPrice: 59.99 },
		{ size: "500g", price: 89.99, originalPrice: 109.99 },
	];

	const currentPrice = sizes.find((s) => s.size === selectedSize);

	return (
		<div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
			{/* Breadcrumb */}
			<div className="container mx-auto px-4 py-4">
				<nav className="text-sm text-muted-foreground">
					<span>Home</span> / <span>Herbs & Supplements</span> /{" "}
					<span>Adaptogens</span> /{" "}
					<span className="text-foreground">Ashwagandha Root Powder</span>
				</nav>
			</div>

			<div className="container mx-auto px-4 pb-12">
				<div className="grid lg:grid-cols-2 gap-12">
					{/* Product Images */}
					<div className="space-y-4">
						<div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
							<Image
								src={productImages[selectedImage] || "/placeholder.svg"}
								alt="Ashwagandha Root Powder"
								width={600}
								height={600}
								className="w-full h-full object-cover"
							/>
						</div>
						<div className="grid grid-cols-4 gap-4">
							{productImages.map((image, index) => (
								<button
									key={index}
									onClick={() => setSelectedImage(index)}
									className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
										selectedImage === index
											? "border-orange-500"
											: "border-gray-200"
									}`}
								>
									<Image
										src={image || "/placeholder.svg"}
										alt={`Product view ${index + 1}`}
										width={150}
										height={150}
										className="w-full h-full object-cover"
									/>
								</button>
							))}
						</div>
					</div>

					{/* Product Details */}
					<div className="space-y-6">
						<div>
							<Badge className="mb-2 bg-green-100 text-green-800 hover:bg-green-100">
								Certified Organic
							</Badge>
							<h1 className="text-3xl font-bold text-gray-900 mb-2">
								Premium Ashwagandha Root Powder
							</h1>
							<p className="text-lg text-gray-600 mb-4">
								Pure Withania Somnifera - Stress Relief & Vitality Support
							</p>

							{/* Rating */}
							<div className="flex items-center gap-2 mb-4">
								<div className="flex">
									{[...Array(5)].map((_, i) => (
										<Star
											key={i}
											className="w-5 h-5 fill-yellow-400 text-yellow-400"
										/>
									))}
								</div>
								<span className="text-sm text-gray-600">(127 reviews)</span>
							</div>
						</div>

						{/* Price */}
						<div className="space-y-4">
							<div className="flex items-baseline gap-3">
								<span className="text-3xl font-bold text-orange-600">
									${currentPrice?.price}
								</span>
								<span className="text-xl text-gray-500 line-through">
									${currentPrice?.originalPrice}
								</span>
								<Badge variant="destructive">Save 17%</Badge>
							</div>

							{/* Size Selection */}
							<div>
								<h3 className="font-semibold mb-3">Size:</h3>
								<div className="grid grid-cols-3 gap-3">
									{sizes.map((option) => (
										<button
											key={option.size}
											onClick={() => setSelectedSize(option.size)}
											className={`p-3 rounded-lg border-2 text-center transition-all ${
												selectedSize === option.size
													? "border-orange-500 bg-orange-50"
													: "border-gray-200 hover:border-gray-300"
											}`}
										>
											<div className="font-semibold">{option.size}</div>
											<div className="text-sm text-gray-600">
												${option.price}
											</div>
										</button>
									))}
								</div>
							</div>

							{/* Quantity */}
							<div>
								<h3 className="font-semibold mb-3">Quantity:</h3>
								<div className="flex items-center gap-3">
									<Button
										variant="outline"
										size="icon"
										onClick={() => setQuantity(Math.max(1, quantity - 1))}
									>
										<Minus className="w-4 h-4" />
									</Button>
									<span className="w-12 text-center font-semibold">
										{quantity}
									</span>
									<Button
										variant="outline"
										size="icon"
										onClick={() => setQuantity(quantity + 1)}
									>
										<Plus className="w-4 h-4" />
									</Button>
								</div>
							</div>
						</div>

						{/* Add to Cart */}
						<div className="space-y-3">
							<Button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-6 text-lg">
								<ShoppingCart className="w-5 h-5 mr-2" />
								Add to Cart - $
								{((currentPrice?.price || 0) * quantity).toFixed(2)}
							</Button>
							<div className="grid grid-cols-2 gap-3">
								<Button variant="outline" className="py-3 bg-transparent">
									<Heart className="w-4 h-4 mr-2" />
									Add to Wishlist
								</Button>
								<Button variant="outline" className="py-3 bg-transparent">
									<Share2 className="w-4 h-4 mr-2" />
									Share
								</Button>
							</div>
						</div>

						{/* Trust Badges */}
						<div className="grid grid-cols-3 gap-4 pt-6 border-t">
							<div className="text-center">
								<Shield className="w-8 h-8 mx-auto mb-2 text-green-600" />
								<div className="text-sm font-semibold">100% Pure</div>
								<div className="text-xs text-gray-600">No Additives</div>
							</div>
							<div className="text-center">
								<Truck className="w-8 h-8 mx-auto mb-2 text-blue-600" />
								<div className="text-sm font-semibold">Free Shipping</div>
								<div className="text-xs text-gray-600">Orders over $50</div>
							</div>
							<div className="text-center">
								<RotateCcw className="w-8 h-8 mx-auto mb-2 text-purple-600" />
								<div className="text-sm font-semibold">30-Day Return</div>
								<div className="text-xs text-gray-600">Money Back</div>
							</div>
						</div>
					</div>
				</div>

				{/* Product Information Tabs */}
				<div className="mt-16">
					<Tabs defaultValue="description" className="w-full">
						<TabsList className="grid w-full grid-cols-4 bg-white rounded-lg p-1">
							<TabsTrigger value="description">Description</TabsTrigger>
							<TabsTrigger value="usage">How to Use</TabsTrigger>
							<TabsTrigger value="ingredients">Ingredients</TabsTrigger>
							<TabsTrigger value="reviews">Reviews</TabsTrigger>
						</TabsList>

						<TabsContent value="description" className="mt-8">
							<Card>
								<CardContent className="p-8">
									<h3 className="text-2xl font-bold mb-4">
										About Ashwagandha Root Powder
									</h3>
									<div className="prose max-w-none">
										<p className="text-gray-700 mb-4">
											Our Premium Ashwagandha Root Powder is sourced from the
											finest Withania Somnifera plants, traditionally grown in
											the pristine regions of India. Known as the &quot;King of
											Herbs&quot; in Ayurveda, Ashwagandha has been revered for
											over 3,000 years for its remarkable adaptogenic
											properties.
										</p>
										<p className="text-gray-700 mb-4">
											This powerful herb helps your body manage stress naturally
											while supporting energy levels, mental clarity, and
											overall vitality. Our powder is carefully processed using
											traditional methods to preserve its potent bioactive
											compounds, including withanolides.
										</p>
										<h4 className="text-lg font-semibold mb-2">
											Key Benefits:
										</h4>
										<ul className="list-disc pl-6 space-y-1 text-gray-700">
											<li>Supports stress management and relaxation</li>
											<li>Promotes restful sleep and recovery</li>
											<li>Enhances energy and stamina</li>
											<li>Supports cognitive function and mental clarity</li>
											<li>Helps maintain healthy cortisol levels</li>
											<li>Supports immune system function</li>
										</ul>
									</div>
								</CardContent>
							</Card>
						</TabsContent>

						<TabsContent value="usage" className="mt-8">
							<Card>
								<CardContent className="p-8">
									<h3 className="text-2xl font-bold mb-4">How to Use</h3>
									<div className="space-y-6">
										<div>
											<h4 className="text-lg font-semibold mb-2">
												Recommended Dosage:
											</h4>
											<p className="text-gray-700 mb-4">
												Take 1/2 to 1 teaspoon (2-4g) daily, preferably with
												warm milk or water. Start with a smaller dose and
												gradually increase as needed.
											</p>
										</div>

										<div>
											<h4 className="text-lg font-semibold mb-2">
												Best Time to Take:
											</h4>
											<ul className="list-disc pl-6 space-y-1 text-gray-700">
												<li>
													<strong>Morning:</strong> Mix with warm milk or
													smoothie for sustained energy
												</li>
												<li>
													<strong>Evening:</strong> Take with warm milk 30
													minutes before bed for better sleep
												</li>
												<li>
													<strong>Post-workout:</strong> Add to protein shake
													for recovery support
												</li>
											</ul>
										</div>

										<div>
											<h4 className="text-lg font-semibold mb-2">
												Preparation Methods:
											</h4>
											<div className="grid md:grid-cols-2 gap-4">
												<div className="bg-amber-50 p-4 rounded-lg">
													<h5 className="font-semibold mb-2">
														Golden Milk Recipe
													</h5>
													<ul className="text-sm text-gray-700 space-y-1">
														<li>• 1 cup warm milk (dairy or plant-based)</li>
														<li>• 1/2 tsp Ashwagandha powder</li>
														<li>• 1/4 tsp turmeric</li>
														<li>• Pinch of black pepper</li>
														<li>• Honey to taste</li>
													</ul>
												</div>
												<div className="bg-green-50 p-4 rounded-lg">
													<h5 className="font-semibold mb-2">Smoothie Blend</h5>
													<ul className="text-sm text-gray-700 space-y-1">
														<li>• 1 banana</li>
														<li>• 1 cup almond milk</li>
														<li>• 1/2 tsp Ashwagandha powder</li>
														<li>• 1 tbsp almond butter</li>
														<li>• 1 tsp honey</li>
													</ul>
												</div>
											</div>
										</div>

										<div className="bg-yellow-50 p-4 rounded-lg">
											<h4 className="text-lg font-semibold mb-2">
												Important Notes:
											</h4>
											<ul className="list-disc pl-6 space-y-1 text-gray-700">
												<li>
													Consult your healthcare provider before use if
													pregnant, nursing, or taking medications
												</li>
												<li>Start with smaller doses to assess tolerance</li>
												<li>
													Best results are achieved with consistent daily use
													over 4-6 weeks
												</li>
												<li>
													Store in a cool, dry place away from direct sunlight
												</li>
											</ul>
										</div>
									</div>
								</CardContent>
							</Card>
						</TabsContent>

						<TabsContent value="ingredients" className="mt-8">
							<Card>
								<CardContent className="p-8">
									<h3 className="text-2xl font-bold mb-4">
										Ingredients & Nutritional Information
									</h3>
									<div className="space-y-6">
										<div>
											<h4 className="text-lg font-semibold mb-2">
												Ingredients:
											</h4>
											<p className="text-gray-700 text-lg">
												100% Pure Ashwagandha Root Powder (Withania Somnifera)
											</p>
											<p className="text-sm text-gray-600 mt-2">
												No fillers, no additives, no artificial colors or
												flavors
											</p>
										</div>

										<Separator />

										<div>
											<h4 className="text-lg font-semibold mb-4">
												Nutritional Facts (per 1 tsp / 4g serving):
											</h4>
											<div className="bg-white border rounded-lg p-4">
												<div className="grid grid-cols-2 gap-4">
													<div>
														<div className="flex justify-between py-1">
															<span>Calories</span>
															<span>12</span>
														</div>
														<div className="flex justify-between py-1">
															<span>Total Carbohydrates</span>
															<span>2.4g</span>
														</div>
														<div className="flex justify-between py-1">
															<span>Dietary Fiber</span>
															<span>1.2g</span>
														</div>
														<div className="flex justify-between py-1">
															<span>Protein</span>
															<span>0.8g</span>
														</div>
													</div>
													<div>
														<div className="flex justify-between py-1">
															<span>Iron</span>
															<span>1.2mg</span>
														</div>
														<div className="flex justify-between py-1">
															<span>Calcium</span>
															<span>8mg</span>
														</div>
														<div className="flex justify-between py-1">
															<span>Withanolides</span>
															<span>≥2.5%</span>
														</div>
													</div>
												</div>
											</div>
										</div>

										<div>
											<h4 className="text-lg font-semibold mb-2">
												Quality Certifications:
											</h4>
											<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
												<Badge
													variant="outline"
													className="justify-center py-2"
												>
													USDA Organic
												</Badge>
												<Badge
													variant="outline"
													className="justify-center py-2"
												>
													Non-GMO
												</Badge>
												<Badge
													variant="outline"
													className="justify-center py-2"
												>
													Gluten-Free
												</Badge>
												<Badge
													variant="outline"
													className="justify-center py-2"
												>
													Vegan
												</Badge>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>
						</TabsContent>

						<TabsContent value="reviews" className="mt-8">
							<Card>
								<CardContent className="p-8">
									<div className="flex items-center justify-between mb-6">
										<h3 className="text-2xl font-bold">Customer Reviews</h3>
										<Button variant="outline">Write a Review</Button>
									</div>

									{/* Review Summary */}
									<div className="grid md:grid-cols-2 gap-8 mb-8">
										<div>
											<div className="flex items-center gap-4 mb-4">
												<span className="text-4xl font-bold">4.8</span>
												<div>
													<div className="flex mb-1">
														{[...Array(5)].map((_, i) => (
															<Star
																key={i}
																className="w-5 h-5 fill-yellow-400 text-yellow-400"
															/>
														))}
													</div>
													<p className="text-sm text-gray-600">
														Based on 127 reviews
													</p>
												</div>
											</div>
										</div>
										<div className="space-y-2">
											{[5, 4, 3, 2, 1].map((stars) => (
												<div key={stars} className="flex items-center gap-2">
													<span className="text-sm w-8">{stars}★</span>
													<div className="flex-1 bg-gray-200 rounded-full h-2">
														<div
															className="bg-yellow-400 h-2 rounded-full"
															style={{
																width: `${
																	stars === 5 ? 75 : stars === 4 ? 20 : 3
																}%`,
															}}
														/>
													</div>
													<span className="text-sm text-gray-600 w-8">
														{stars === 5
															? 95
															: stars === 4
															? 25
															: stars === 3
															? 5
															: 2}
													</span>
												</div>
											))}
										</div>
									</div>

									<Separator className="mb-8" />

									{/* Individual Reviews */}
									<div className="space-y-6">
										<div className="border-b pb-6">
											<div className="flex items-start gap-4">
												<Avatar>
													<AvatarImage src="/placeholder-user.jpg" />
													<AvatarFallback>SJ</AvatarFallback>
												</Avatar>
												<div className="flex-1">
													<div className="flex items-center gap-2 mb-2">
														<h4 className="font-semibold">Sarah Johnson</h4>
														<div className="flex">
															{[...Array(5)].map((_, i) => (
																<Star
																	key={i}
																	className="w-4 h-4 fill-yellow-400 text-yellow-400"
																/>
															))}
														</div>
														<span className="text-sm text-gray-500">
															2 weeks ago
														</span>
													</div>
													<p className="text-gray-700 mb-2">
														&quot;This ashwagandha powder has been a
														game-changer for my stress levels. I&apos;ve been
														taking it for about a month now, and I definitely
														notice improved sleep quality and feeling more
														balanced throughout the day. The taste is earthy but
														not unpleasant when mixed with warm milk.&quot;
													</p>
													<p className="text-sm text-gray-600">
														Verified Purchase
													</p>
												</div>
											</div>
										</div>

										<div className="border-b pb-6">
											<div className="flex items-start gap-4">
												<Avatar>
													<AvatarImage src="/placeholder-user.jpg" />
													<AvatarFallback>MR</AvatarFallback>
												</Avatar>
												<div className="flex-1">
													<div className="flex items-center gap-2 mb-2">
														<h4 className="font-semibold">Michael Rodriguez</h4>
														<div className="flex">
															{[...Array(5)].map((_, i) => (
																<Star
																	key={i}
																	className="w-4 h-4 fill-yellow-400 text-yellow-400"
																/>
															))}
														</div>
														<span className="text-sm text-gray-500">
															1 month ago
														</span>
													</div>
													<p className="text-gray-700 mb-2">
														&quot;High quality product! I&apos;ve tried several
														ashwagandha supplements, and this powder form seems
														to work better for me. I add it to my morning
														smoothie and have noticed increased energy and
														better focus at work. Will definitely reorder.&quot;
													</p>
													<p className="text-sm text-gray-600">
														Verified Purchase
													</p>
												</div>
											</div>
										</div>

										<div>
											<div className="flex items-start gap-4">
												<Avatar>
													<AvatarImage src="/placeholder-user.jpg" />
													<AvatarFallback>EP</AvatarFallback>
												</Avatar>
												<div className="flex-1">
													<div className="flex items-center gap-2 mb-2">
														<h4 className="font-semibold">Emily Parker</h4>
														<div className="flex">
															{[...Array(4)].map((_, i) => (
																<Star
																	key={i}
																	className="w-4 h-4 fill-yellow-400 text-yellow-400"
																/>
															))}
															<Star className="w-4 h-4 text-gray-300" />
														</div>
														<span className="text-sm text-gray-500">
															3 weeks ago
														</span>
													</div>
													<p className="text-gray-700 mb-2">
														&quot;Good quality ashwagandha powder. The packaging
														is excellent and keeps it fresh. I&quot;ve been
														using it for anxiety management and it does help.
														The only reason I&quot;m giving 4 stars instead of 5
														is that the taste takes some getting used to, but
														that&quot;s typical for ashwagandha.&quot;
													</p>
													<p className="text-sm text-gray-600">
														Verified Purchase
													</p>
												</div>
											</div>
										</div>
									</div>
								</CardContent>
							</Card>
						</TabsContent>
					</Tabs>
				</div>
			</div>
		</div>
	);
}
