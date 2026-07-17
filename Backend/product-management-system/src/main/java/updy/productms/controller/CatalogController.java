package updy.productms.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import updy.productms.DTO.SupplierResponse;
import updy.productms.model.Product;
import updy.productms.repository.ProductRepository;
import updy.productms.repository.SupplierRepository;

import java.util.Collection;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/catalog")
@CrossOrigin(origins = "http://localhost:5173" )
public class CatalogController {

    private final ProductRepository productRepository;
    private final SupplierRepository supplierRepository;

    public CatalogController(ProductRepository productRepository,
                             SupplierRepository supplierRepository) {
        this.productRepository = productRepository;
        this.supplierRepository = supplierRepository;
    }

    // Product Categories (Unique Names)
    @GetMapping("/product-categories")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public Collection<String> getProductCategories() {
        return productRepository.findAll()
                .stream()
                .map(Product::getCategory)
                .filter(category -> category != null)
                .collect(Collectors.toSet());
    }

    // Suppliers
    @GetMapping("/suppliers")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public Collection<SupplierResponse> getSuppliers() {
        return supplierRepository.findAll()
                .stream()
                .map(SupplierResponse::from)
                .collect(Collectors.toList());
    }
}