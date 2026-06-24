package com.example.ecommerce.service;

import com.example.ecommerce.data.ProductCatalog;
import com.example.ecommerce.model.Product;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class ProductService {

    public List<Product> findAll(String category, String search) {
        List<Product> result = new ArrayList<>(ProductCatalog.getAll());

        if (category != null && !category.isBlank()) {
            String categoryLower = category.toLowerCase();
            result.removeIf(p -> !p.getCategory().toLowerCase().equals(categoryLower));
        }

        if (search != null && !search.isBlank()) {
            String term = search.toLowerCase();
            result.removeIf(p ->
                    !p.getName().toLowerCase().contains(term)
                            && !p.getDescription().toLowerCase().contains(term));
        }

        return result;
    }

    public Optional<Product> findById(int id) {
        return ProductCatalog.getAll().stream()
                .filter(p -> p.getId() == id)
                .findFirst();
    }

    public List<String> getCategories() {
        Set<String> categories = new LinkedHashSet<>();
        for (Product product : ProductCatalog.getAll()) {
            categories.add(product.getCategory());
        }
        return new ArrayList<>(categories);
    }
}
