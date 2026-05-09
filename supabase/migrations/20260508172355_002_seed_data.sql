/*
  # Shopai - Seed Data

  1. Categories
    - Electronics, Clothing, Home & Living, Sports, Books, Beauty

  2. Products (20 demo products)
    - Realistic product data with Pexels image URLs
    - Various categories, prices, ratings, and stock levels
    - Some featured products

  3. Important Notes
    - Uses gen_random_uuid() for IDs
    - Slugs are auto-generated from names
    - Images use Pexels stock photo URLs
*/

-- Categories
INSERT INTO categories (id, name, slug, description, image_url) VALUES
  (gen_random_uuid(), 'Electronics', 'electronics', 'Latest gadgets and tech', 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400'),
  (gen_random_uuid(), 'Clothing', 'clothing', 'Fashion and apparel', 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400'),
  (gen_random_uuid(), 'Home & Living', 'home-living', 'Furniture and home decor', 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400'),
  (gen_random_uuid(), 'Sports', 'sports', 'Sports equipment and gear', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=400'),
  (gen_random_uuid(), 'Books', 'books', 'Books and literature', 'https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&cs=tinysrgb&w=400'),
  (gen_random_uuid(), 'Beauty', 'beauty', 'Skincare and cosmetics', 'https://images.pexels.com/photos/3641056/pexels-photo-3641056.jpeg?auto=compress&cs=tinysrgb&w=400')
ON CONFLICT (slug) DO NOTHING;

-- Get category IDs
DO $$
DECLARE
  cat_electronics uuid; cat_clothing uuid; cat_home uuid; cat_sports uuid; cat_books uuid; cat_beauty uuid;
BEGIN
  SELECT id INTO cat_electronics FROM categories WHERE slug = 'electronics';
  SELECT id INTO cat_clothing FROM categories WHERE slug = 'clothing';
  SELECT id INTO cat_home FROM categories WHERE slug = 'home-living';
  SELECT id INTO cat_sports FROM categories WHERE slug = 'sports';
  SELECT id INTO cat_books FROM categories WHERE slug = 'books';
  SELECT id INTO cat_beauty FROM categories WHERE slug = 'beauty';

  -- Electronics
  INSERT INTO products (name, slug, description, price, compare_price, category_id, images, stock, rating, num_reviews, featured, tags) VALUES
    ('Wireless Noise-Cancelling Headphones', 'wireless-noise-cancelling-headphones', 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality.', 299.99, 399.99, cat_electronics, ARRAY['https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/3394655/pexels-photo-3394655.jpeg?auto=compress&cs=tinysrgb&w=600'], 45, 4.8, 124, true, ARRAY['headphones', 'wireless', 'audio']),
    ('Smart Watch Pro', 'smart-watch-pro', 'Advanced fitness tracking, heart rate monitoring, GPS, and seamless smartphone integration in a sleek design.', 249.99, 299.99, cat_electronics, ARRAY['https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600', 'https://images.pexels.com/photos/2669687/pexels-photo-2669687.jpeg?auto=compress&cs=tinysrgb&w=600'], 30, 4.6, 89, true, ARRAY['watch', 'smart', 'fitness']),
    ('4K Ultra HD Camera', '4k-ultra-hd-camera', 'Professional-grade mirrorless camera with 4K video, 45MP sensor, and advanced autofocus system.', 1299.99, 1499.99, cat_electronics, ARRAY['https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=600'], 15, 4.9, 67, true, ARRAY['camera', '4k', 'photography']),
    ('Portable Bluetooth Speaker', 'portable-bluetooth-speaker', 'Waterproof portable speaker with 360-degree sound, 20-hour battery, and rugged design.', 79.99, 99.99, cat_electronics, ARRAY['https://images.pexels.com/photos/1279365/pexels-photo-1279365.jpeg?auto=compress&cs=tinysrgb&w=600'], 100, 4.5, 203, false, ARRAY['speaker', 'bluetooth', 'portable']),
    ('Laptop Stand Aluminum', 'laptop-stand-aluminum', 'Ergonomic aluminum laptop stand with adjustable height, cooling ventilation, and cable management.', 49.99, 69.99, cat_electronics, ARRAY['https://images.pexels.com/photos/6444/desk-laptop-notebook-pen.jpg?auto=compress&cs=tinysrgb&w=600'], 200, 4.3, 56, false, ARRAY['laptop', 'stand', 'ergonomic']),

    -- Clothing
    ('Classic Denim Jacket', 'classic-denim-jacket', 'Timeless denim jacket with a modern fit, premium cotton blend, and versatile styling.', 89.99, 120.00, cat_clothing, ARRAY['https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600'], 75, 4.7, 91, true, ARRAY['denim', 'jacket', 'casual']),
    ('Premium Cotton T-Shirt', 'premium-cotton-t-shirt', 'Ultra-soft 100% organic cotton t-shirt with a relaxed fit and sustainable production.', 29.99, 0, cat_clothing, ARRAY['https://images.pexels.com/photos/569885/pexels-photo-569885.jpeg?auto=compress&cs=tinysrgb&w=600'], 250, 4.4, 312, false, ARRAY['tshirt', 'cotton', 'organic']),
    ('Running Sneakers', 'running-sneakers', 'Lightweight running shoes with responsive cushioning, breathable mesh, and durable outsole.', 129.99, 159.99, cat_clothing, ARRAY['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600'], 60, 4.6, 178, true, ARRAY['sneakers', 'running', 'shoes']),

    -- Home & Living
    ('Minimalist Desk Lamp', 'minimalist-desk-lamp', 'Modern LED desk lamp with adjustable brightness, color temperature control, and USB charging port.', 59.99, 79.99, cat_home, ARRAY['https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=600'], 80, 4.5, 45, false, ARRAY['lamp', 'desk', 'led']),
    ('Ceramic Plant Pot Set', 'ceramic-plant-pot-set', 'Set of 3 handcrafted ceramic plant pots in modern earth tones with drainage holes.', 34.99, 49.99, cat_home, ARRAY['https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=600'], 120, 4.8, 67, true, ARRAY['plant', 'ceramic', 'decor']),
    ('Scented Candle Collection', 'scented-candle-collection', 'Premium soy wax candles in 6 signature scots: lavender, vanilla, cedar, citrus, jasmine, and sage.', 44.99, 0, cat_home, ARRAY['https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=600'], 90, 4.7, 134, false, ARRAY['candle', 'scented', 'soy']),

    -- Sports
    ('Yoga Mat Premium', 'yoga-mat-premium', 'Extra-thick non-slip yoga mat with alignment markers, carrying strap, and eco-friendly materials.', 39.99, 54.99, cat_sports, ARRAY['https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=600'], 150, 4.6, 89, false, ARRAY['yoga', 'mat', 'fitness']),
    ('Resistance Band Set', 'resistance-band-set', 'Complete set of 5 resistance bands with handles, door anchor, and ankle straps for full-body workouts.', 24.99, 34.99, cat_sports, ARRAY['https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=600'], 300, 4.4, 256, false, ARRAY['resistance', 'bands', 'workout']),

    -- Books
    ('The Art of Focus', 'the-art-of-focus', 'A practical guide to mastering concentration and achieving deep work in a distracted world.', 18.99, 24.99, cat_books, ARRAY['https://images.pexels.com/photos/1741230/pexels-photo-1741230.jpeg?auto=compress&cs=tinysrgb&w=600'], 200, 4.5, 78, false, ARRAY['book', 'focus', 'productivity']),
    ('Creative Coding Handbook', 'creative-coding-handbook', 'Learn to create stunning visual art and interactive experiences through code with this comprehensive guide.', 34.99, 44.99, cat_books, ARRAY['https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=600'], 85, 4.7, 45, true, ARRAY['book', 'coding', 'creative']),

    -- Beauty
    ('Vitamin C Serum', 'vitamin-c-serum', 'Brightening vitamin C serum with hyaluronic acid for radiant, hydrated skin. Dermatologist tested.', 32.99, 44.99, cat_beauty, ARRAY['https://images.pexels.com/photos/3641056/pexels-photo-3641056.jpeg?auto=compress&cs=tinysrgb&w=600'], 180, 4.8, 234, true, ARRAY['serum', 'vitamin-c', 'skincare']),
    ('Natural Lip Balm Set', 'natural-lip-balm-set', 'Set of 4 organic lip balms in refreshing flavors: mint, berry, coconut, and honey.', 12.99, 0, cat_beauty, ARRAY['https://images.pexels.com/photos/3373716/pexels-photo-3373716.jpeg?auto=compress&cs=tinysrgb&w=600'], 400, 4.3, 189, false, ARRAY['lip-balm', 'organic', 'natural']),
    ('Hair Care Bundle', 'hair-care-bundle', 'Complete hair care set with shampoo, conditioner, and treatment mask for all hair types.', 49.99, 64.99, cat_beauty, ARRAY['https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=600'], 95, 4.6, 112, false, ARRAY['hair', 'care', 'bundle'])
  ON CONFLICT (slug) DO NOTHING;
END $$;
