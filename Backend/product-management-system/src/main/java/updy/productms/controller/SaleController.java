package updy.productms.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import updy.productms.DTO.SaleRequest;
import updy.productms.DTO.SaleResponse;
import updy.productms.service.SaleService;

import java.util.List;

@RestController
@RequestMapping("/api/sales")
@CrossOrigin(origins = "http://localhost:5173")
public class SaleController {

    private final SaleService saleService;

    public SaleController(SaleService saleService) {
        this.saleService = saleService;
    }

    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public SaleResponse createSale(@RequestBody SaleRequest request, Authentication authentication) {
        String username = authentication.getName();
        return saleService.createSale(request, username);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public List<SaleResponse> getAllSales(Authentication authentication) {
        // ADMIN can see all sales, USER can only see their own sales
        if (authentication.getAuthorities().stream()
                .anyMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            return saleService.getAllSales();
        } else {
            return saleService.getSalesByUser(authentication.getName());
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'USER')")
    public SaleResponse getSaleById(@PathVariable Long id, Authentication authentication) {
        SaleResponse sale = saleService.getSaleById(id);
        
        // USER can only view their own sales
        if (authentication.getAuthorities().stream()
                .noneMatch(auth -> auth.getAuthority().equals("ROLE_ADMIN"))) {
            if (!sale.getUsername().equals(authentication.getName())) {
                throw new org.springframework.web.server.ResponseStatusException(
                        org.springframework.http.HttpStatus.FORBIDDEN, 
                        "You can only view your own sales");
            }
        }
        
        return sale;
    }
}
