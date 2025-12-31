package com.wearhouse.service;

import com.wearhouse.dto.OrderRequest;
import com.wearhouse.dto.OrderUpdateRequest;
import com.wearhouse.entity.Order;
import com.wearhouse.entity.Product;
import com.wearhouse.entity.User;
import com.wearhouse.repository.OrderRepository;
import com.wearhouse.repository.ProductRepository;
import com.wearhouse.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    public Order createOrder(Long userId, OrderRequest request) {
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        BigDecimal totalPrice = product.getPrice().multiply(BigDecimal.valueOf(request.getQuantity()));

        Order order = new Order();
        
        // Set user if provided, otherwise null for guest orders
        if (userId != null) {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            order.setUser(user);
        }
        
        order.setProduct(product);
        order.setQuantity(request.getQuantity());
        order.setTotalPrice(totalPrice);
        order.setStatus("PENDING");
        order.setPaymentMethod("COD");
        order.setShippingAddress(request.getShippingAddress());
        order.setCustomerName(request.getCustomerName());
        order.setPhoneNumber(request.getPhoneNumber());

        return orderRepository.save(order);
    }

    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public long getUserOrderCount(Long userId) {
        return orderRepository.findByUserId(userId).size();
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public List<Order> getOrdersByStatus(String status) {
        return orderRepository.findByStatus(status);
    }

    public Order updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public Order updateOrder(Long orderId, OrderUpdateRequest request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (request.getProductId() != null) {
            Product product = productRepository.findById(request.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            order.setProduct(product);
        }

        if (request.getQuantity() != null) {
            order.setQuantity(request.getQuantity());
            // Recalculate total price
            BigDecimal totalPrice = order.getProduct().getPrice().multiply(BigDecimal.valueOf(request.getQuantity()));
            order.setTotalPrice(totalPrice);
        }

        if (request.getShippingAddress() != null) {
            order.setShippingAddress(request.getShippingAddress());
        }

        if (request.getStatus() != null) {
            order.setStatus(request.getStatus());
        }

        return orderRepository.save(order);
    }

    public void deleteOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        orderRepository.delete(order);
    }
}

