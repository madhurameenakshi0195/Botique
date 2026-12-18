
package com.madhura.Service;

import com.madhura.ApiException;
import com.madhura.Repository.ProductImageRepository;
import com.madhura.entity.ProductImage;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Set;

@Service
@Profile("local")
public class LocalImageStorageService implements ImageStorageService {

    private final ProductImageRepository imageRepository;

    public LocalImageStorageService(
            ProductImageRepository imageRepository) {
        this.imageRepository = imageRepository;
    }

    @Override
    public String upload(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new ApiException(400, "Please select an image.");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new ApiException(400, "Image must be smaller than 5 MB.");
        }

        Set<String> allowedTypes = Set.of(
                "image/jpeg",
                "image/png",
                "image/webp"
        );

        if (!allowedTypes.contains(file.getContentType())) {
            throw new ApiException(
                    400,
                    "Only JPG, PNG and WEBP images are allowed."
            );
        }

        ProductImage image = new ProductImage();
        image.setContentType(file.getContentType());
        image.setData(file.getBytes());

        ProductImage saved = imageRepository.save(image);

        return "/api/products/images/" + saved.getId();
    }
}
