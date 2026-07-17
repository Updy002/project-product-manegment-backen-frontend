package updy.productms.DTO;


import lombok.*;
import updy.productms.model.Product;
import updy.productms.model.SupplierInfo;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;


@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ProductResponse {
    private Long id;
    private String name;
    private String description;
    private Double price;
    private Integer quantity;
    private String category;
    private String sku;
    private SupplierInfo supplier;
    private List<String> tags;

    // conversion from entity to DTO — same static factory pattern
    public static ProductResponse from(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getQuantity(),
                product.getCategory(),
                product.getSku(),
                product.getSupplier(),
                product.getTags()
        );
    }

    public static Collection<ProductResponse> from(Collection<Product> products) {
        List<ProductResponse> responses = new ArrayList<>();
        for (Product product : products) {
            responses.add(from(product));
        }
        return responses;
    }
}