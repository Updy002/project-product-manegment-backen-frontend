package updy.productms.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class DashboardDTO {

    private Long totalProducts;
    private Long totalSales;
    private Double totalRevenue;
    private Long lowStockProducts;
    private Long totalCategories;
    private Long totalSuppliers;
    private Long totalUsers;
    private List<SaleResponse> recentSales;

}