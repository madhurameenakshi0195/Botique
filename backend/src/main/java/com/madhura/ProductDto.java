package com.madhura;

import java.math.BigDecimal;
import java.util.List;

public record ProductDto(
        Long id,
        String name,
        BigDecimal price,
        String category,
        String subcategory,
        String imageUrl,
        String description


) {


    public static ProductDto from(Product p) {
        return new ProductDto(
                p.getId(),
                p.getName(),
                p.getPrice(),
                p.getCategory(),
                p.getSubcategory(),
                p.getImageUrl(),
                p.getDescription()
        );
    }
}