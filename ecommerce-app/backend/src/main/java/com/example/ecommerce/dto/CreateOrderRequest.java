package com.example.ecommerce.dto;

import com.example.ecommerce.model.Customer;
import com.example.ecommerce.model.OrderItem;

import java.util.List;

public class CreateOrderRequest {
    private List<OrderItem> items;
    private Customer customer;

    public List<OrderItem> getItems() {
        return items;
    }

    public void setItems(List<OrderItem> items) {
        this.items = items;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }
}
