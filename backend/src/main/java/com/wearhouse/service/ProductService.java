package com.wearhouse.service;

import com.wearhouse.dto.ProductRequest;
import com.wearhouse.entity.Category;
import com.wearhouse.entity.Product;
import com.wearhouse.repository.CategoryRepository;
import com.wearhouse.repository.OrderRepository;
import com.wearhouse.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private OrderRepository orderRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getProductsByType(String type) {
        return productRepository.findByType(type.toUpperCase());
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public List<Product> getLatestProducts(int limit) {
        List<Product> allProducts = productRepository.findLatestProducts();
        return allProducts.stream()
                .limit(limit)
                .collect(Collectors.toList());
    }

    public Product createProduct(ProductRequest request) {
        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setImageUrl(request.getImageUrl());
        product.setType(request.getType().toUpperCase());
        product.setStock(request.getStock() != null ? request.getStock() : 0);

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setCategory(category);
        }

        product = productRepository.save(product);

        // Set suggested products
        if (request.getSuggestedProductIds() != null && !request.getSuggestedProductIds().isEmpty()) {
            Set<Product> suggestedProducts = new HashSet<>();
            for (Long suggestedId : request.getSuggestedProductIds()) {
                if (!suggestedId.equals(product.getId())) { // Don't suggest itself
                    productRepository.findById(suggestedId).ifPresent(suggestedProducts::add);
                }
            }
            product.setSuggestedProducts(suggestedProducts);
            product = productRepository.save(product);
        }

        return product;
    }

    @Transactional
    public Product updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setImageUrl(request.getImageUrl());
        product.setType(request.getType().toUpperCase());
        product.setStock(request.getStock() != null ? request.getStock() : 0);

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));
            product.setCategory(category);
        }

        // Update suggested products
        Set<Product> suggestedProducts = new HashSet<>();
        if (request.getSuggestedProductIds() != null && !request.getSuggestedProductIds().isEmpty()) {
            for (Long suggestedId : request.getSuggestedProductIds()) {
                if (!suggestedId.equals(product.getId())) { // Don't suggest itself
                    productRepository.findById(suggestedId).ifPresent(suggestedProducts::add);
                }
            }
        }
        product.setSuggestedProducts(suggestedProducts);

        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        // Check if there are any orders associated with this product
        List<com.wearhouse.entity.Order> orders = orderRepository.findByProductId(id);
        if (!orders.isEmpty()) {
            throw new RuntimeException("Cannot delete product: There are " + orders.size() + " order(s) associated with this product. Please delete or update the orders first.");
        }
        
        // Remove this product from all suggested products lists
        List<Product> allProducts = productRepository.findAll();
        for (Product p : allProducts) {
            if (p.getSuggestedProducts().contains(product)) {
                p.getSuggestedProducts().remove(product);
                productRepository.save(p);
            }
        }
        
        productRepository.delete(product);
    }
}

