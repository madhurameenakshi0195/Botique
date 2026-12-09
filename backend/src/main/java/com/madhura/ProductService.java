package com.madhura;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {

    private static ProductRepository productRepository = null;

    public ProductService(ProductRepository productRepository) {
        ProductService.productRepository = productRepository;
    }



    @Transactional(readOnly = true)
    public static ProductDto findById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ProductNotFoundException(id));
        return ProductDto.from(product);
    }
}