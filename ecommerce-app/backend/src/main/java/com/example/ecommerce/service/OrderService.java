package com.example.ecommerce.service;

import com.example.ecommerce.dto.CreateOrderRequest;
import com.example.ecommerce.exception.BadRequestException;
import com.example.ecommerce.exception.NotFoundException;
import com.example.ecommerce.model.Order;
import com.example.ecommerce.model.OrderItem;
import com.example.ecommerce.model.Product;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    private final ProductService productService;
    private final List<Order> orders = new ArrayList<>();
    private int orderIdCounter = 1000;

    public OrderService(ProductService productService) {
        this.productService = productService;
    }

    public Order placeOrder(CreateOrderRequest request) {
        List<OrderItem> items = request.getItems();
        if (items == null || items.isEmpty()) {
            throw new BadRequestException("No items in order");
        }

        double total = 0;
        for (OrderItem item : items) {
            Product product = productService.findById(item.getId())
                    .orElseThrow(() -> new BadRequestException("Product " + item.getId() + " not found"));

            if (item.getQuantity() > product.getStock()) {
                throw new BadRequestException("Not enough stock for " + product.getName());
            }

            total += product.getPrice() * item.getQuantity();
        }

        String totalFormatted = String.format("%.2f", total);
        ProcessingResult processing = processOrder(total);

        Order order = new Order();
        order.setId(orderIdCounter++);
        order.setItems(items);
        order.setCustomer(request.getCustomer());
        order.setTotal(totalFormatted);
        order.setStatus(processing.status());
        order.setOrderReference(processing.orderReference());
        order.setCreatedAt(Instant.now());

        orders.add(order);
        return order;
    }

    public List<Order> findAll() {
        return new ArrayList<>(orders);
    }

    public Order findById(int id) {
        return orders.stream()
                .filter(o -> o.getId() == id)
                .findFirst()
                .orElseThrow(() -> new NotFoundException("Order not found"));
    }

    private ProcessingResult processOrder(double total) {
        if (total < 1.0) {
            return new ProcessingResult("REJECTED", null);
        }

        String orderReference = "ORD-" + Instant.now().toEpochMilli() + "-"
                + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        return new ProcessingResult("CONFIRMED", orderReference);
    }

    private record ProcessingResult(String status, String orderReference) {
    }
}
