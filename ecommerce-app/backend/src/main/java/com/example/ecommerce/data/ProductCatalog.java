package com.example.ecommerce.data;

import com.example.ecommerce.model.Product;

import java.util.List;

public final class ProductCatalog {

    private static final List<Product> PRODUCTS = List.of(
            new Product(1, "Wireless Bluetooth Headphones",
                    "Over-ear noise cancelling headphones with 30hr battery life.",
                    59.99, "Electronics", "https://placehold.co/300x300?text=Headphones", 4.5, 25),
            new Product(2, "Smartphone Stand & Holder",
                    "Adjustable aluminum stand compatible with all phones and tablets.",
                    12.99, "Electronics", "https://placehold.co/300x300?text=Phone+Stand", 4.2, 100),
            new Product(3, "Stainless Steel Water Bottle",
                    "Insulated 32oz bottle keeps drinks cold for 24 hours.",
                    18.49, "Home & Kitchen", "https://placehold.co/300x300?text=Water+Bottle", 4.7, 60),
            new Product(4, "Men's Running Shoes",
                    "Lightweight breathable running shoes with cushioned sole.",
                    45.00, "Clothing", "https://placehold.co/300x300?text=Running+Shoes", 4.3, 40),
            new Product(5, "Mechanical Gaming Keyboard",
                    "RGB backlit keyboard with tactile switches.",
                    79.99, "Electronics", "https://placehold.co/300x300?text=Keyboard", 4.6, 15),
            new Product(6, "Yoga Mat",
                    "Non-slip eco-friendly yoga mat with carrying strap.",
                    22.99, "Sports & Outdoors", "https://placehold.co/300x300?text=Yoga+Mat", 4.4, 80),
            new Product(7, "Cookbook: Easy Weeknight Dinners",
                    "100+ simple recipes for busy families.",
                    14.99, "Books", "https://placehold.co/300x300?text=Cookbook", 4.1, 35),
            new Product(8, "Electric Toothbrush",
                    "Rechargeable toothbrush with 3 cleaning modes.",
                    29.99, "Health & Personal Care", "https://placehold.co/300x300?text=Toothbrush", 4.5, 50),
            new Product(9, "Backpack for Laptops",
                    "Water-resistant backpack fits up to 15.6 inch laptops.",
                    34.99, "Clothing", "https://placehold.co/300x300?text=Backpack", 4.6, 45),
            new Product(10, "LED Desk Lamp",
                    "Adjustable desk lamp with touch control and USB charging port.",
                    24.99, "Home & Kitchen", "https://placehold.co/300x300?text=Desk+Lamp", 4.3, 70),
            new Product(11, "Wireless Mouse",
                    "Ergonomic wireless mouse with adjustable DPI.",
                    15.99, "Electronics", "https://placehold.co/300x300?text=Mouse", 4.4, 90),
            new Product(12, "Board Game: Strategy Quest",
                    "Family board game for 2-6 players, ages 10+.",
                    27.50, "Toys & Games", "https://placehold.co/300x300?text=Board+Game", 4.8, 20)
    );

    private ProductCatalog() {
    }

    public static List<Product> getAll() {
        return PRODUCTS;
    }
}
