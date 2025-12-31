package com.wearhouse.controller;

import com.wearhouse.dto.OrderRequest;
import com.wearhouse.entity.Order;
import com.wearhouse.service.OrderService;
import com.wearhouse.util.JwtUtil;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest request, HttpServletRequest httpRequest) {
        try {
            Long userId = null;
            String authHeader = httpRequest.getHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                try {
                    String token = authHeader.substring(7);
                    userId = jwtUtil.extractClaim(token, claims -> claims.get("userId", Long.class));
                } catch (Exception e) {
                    // User not authenticated, continue as guest
                }
            }
            Order order = orderService.createOrder(userId, request);
            return ResponseEntity.ok(order);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/my-orders")
    public ResponseEntity<List<Order>> getMyOrders(HttpServletRequest httpRequest) {
        try {
            String authHeader = httpRequest.getHeader("Authorization");
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return ResponseEntity.status(401).build();
            }
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractClaim(token, claims -> claims.get("userId", Long.class));
            return ResponseEntity.ok(orderService.getUserOrders(userId));
        } catch (Exception e) {
            return ResponseEntity.status(401).build();
        }
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getOrderCount(HttpServletRequest httpRequest) {
        try {
            String authHeader = httpRequest.getHeader("Authorization");
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return ResponseEntity.ok(0L);
            }
            String token = authHeader.substring(7);
            Long userId = jwtUtil.extractClaim(token, claims -> claims.get("userId", Long.class));
            return ResponseEntity.ok(orderService.getUserOrderCount(userId));
        } catch (Exception e) {
            return ResponseEntity.ok(0L);
        }
    }
}

