package updy.productms.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer quantity;

    @Enumerated(EnumType.STRING)
    private ProductStatus status = ProductStatus.AVAILABLE;

    @Column(nullable = false)
    private String category;

    @Column(unique = true, nullable = true)
    private String sku;

    @Embedded
    @AttributeOverrides({
            @AttributeOverride(
                    name = "name",
                    column = @Column(name = "supplier_name")
            ),
            @AttributeOverride(
                    name = "contactEmail",
                    column = @Column(name = "supplier_contact_email")
            ),
            @AttributeOverride(
                    name = "phone",
                    column = @Column(name = "supplier_phone")
            )
    })
    private SupplierInfo supplier;


    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "product_tags",
            joinColumns = @JoinColumn(name = "product_id")
    )
    @Column(name = "tag")
    private List<String> tags;
}