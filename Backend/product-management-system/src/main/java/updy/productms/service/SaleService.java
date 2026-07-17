package updy.productms.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import updy.productms.DTO.SaleRequest;
import updy.productms.DTO.SaleResponse;
import updy.productms.model.Product;
import updy.productms.model.Sale;
import updy.productms.model.User;
import updy.productms.repository.ProductRepository;
import updy.productms.repository.SaleRepository;
import updy.productms.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public SaleService(SaleRepository saleRepository, 
                      ProductRepository productRepository,
                      UserRepository userRepository) {
        this.saleRepository = saleRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    public SaleResponse createSale(SaleRequest request, String username) {
        // Get the user making the sale
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        // Get the product
        Product product = productRepository.findById(request.getProductId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));

        // Check if sufficient stock is available
        if (product.getQuantity() < request.getQuantity()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                    "Insufficient stock. Available: " + product.getQuantity() + ", Requested: " + request.getQuantity());
        }

        // Calculate total price
        double totalPrice = product.getPrice() * request.getQuantity();

        // Decrease product stock
        product.setQuantity(product.getQuantity() - request.getQuantity());
        productRepository.save(product);

        // Create and save the sale
        Sale sale = Sale.builder()
                .product(product)
                .user(user)
                .quantity(request.getQuantity())
                .unitPrice(product.getPrice())
                .totalPrice(totalPrice)
                .saleDate(LocalDateTime.now())
                .build();

        Sale savedSale = saleRepository.save(sale);

        // Convert to response DTO
        return convertToResponse(savedSale);
    }

    public List<SaleResponse> getAllSales() {
        List<Sale> sales = saleRepository.findAll();
        return sales.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public SaleResponse getSaleById(Long id) {
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Sale not found"));
        return convertToResponse(sale);
    }

    public List<SaleResponse> getSalesByUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        
        List<Sale> sales = saleRepository.findByUserId(user.getId());
        return sales.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private SaleResponse convertToResponse(Sale sale) {
        return new SaleResponse(
                sale.getId(),
                sale.getProduct().getId(),
                sale.getProduct().getName(),
                sale.getUser().getId(),
                sale.getUser().getUsername(),
                sale.getQuantity(),
                sale.getUnitPrice(),
                sale.getTotalPrice(),
                sale.getSaleDate()
        );
    }
}
