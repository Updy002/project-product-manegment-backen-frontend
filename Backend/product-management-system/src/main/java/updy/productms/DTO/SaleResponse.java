package updy.productms.DTO;

import lombok.*;

import java.time.LocalDateTime;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class SaleResponse {
    private Long id;
    private Long productId;
    private String productName;
    private Long userId;
    private String username;
    private Integer quantity;
    private Double unitPrice;
    private Double totalPrice;
    private LocalDateTime saleDate;
}
