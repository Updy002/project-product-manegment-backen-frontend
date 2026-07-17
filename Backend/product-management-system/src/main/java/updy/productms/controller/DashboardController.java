package updy.productms.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import updy.productms.DTO.DashboardDTO;
import updy.productms.DTO.SaleResponse;
import updy.productms.repository.ProductRepository;
import updy.productms.repository.SaleRepository;
import updy.productms.repository.CategoryRepository;
import updy.productms.repository.SupplierRepository;
import updy.productms.repository.UserRepository;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final ProductRepository productRepository;
    private final SaleRepository saleRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final UserRepository userRepository;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public DashboardDTO getDashboard() {

        Long totalProducts = productRepository.count();

        Long totalSales = saleRepository.count();

        Double totalRevenue = saleRepository.getTotalRevenue();

        Long lowStockProducts =
                productRepository.countByQuantityLessThan(5);

        Long totalCategories = categoryRepository.count();
        Long totalSuppliers = supplierRepository.count();
        Long totalUsers = userRepository.count();

        // Get 5 most recent sales
        List<SaleResponse> recentSales = saleRepository.findAll().stream()
                .sorted((s1, s2) -> s2.getSaleDate().compareTo(s1.getSaleDate()))
                .limit(5)
                .map(sale -> new SaleResponse(
                        sale.getId(),
                        sale.getProduct().getId(),
                        sale.getProduct().getName(),
                        sale.getUser().getId(),
                        sale.getUser().getUsername(),
                        sale.getQuantity(),
                        sale.getUnitPrice(),
                        sale.getTotalPrice(),
                        sale.getSaleDate()
                ))
                .collect(Collectors.toList());

        return new DashboardDTO(
                totalProducts,
                totalSales,
                totalRevenue == null ? 0.0 : totalRevenue,
                lowStockProducts,
                totalCategories,
                totalSuppliers,
                totalUsers,
                recentSales
        );
    }
}