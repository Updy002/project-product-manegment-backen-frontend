package updy.productms.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import updy.productms.DTO.SupplierRequest;
import updy.productms.DTO.SupplierResponse;
import updy.productms.model.SupplierEntity;
import updy.productms.service.SupplierService;

import java.util.List;

@RestController
@RequestMapping("/api/suppliers")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://localhost:5174"})
public class SupplierController {

    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public List<SupplierResponse> getAllSuppliers() {
        return supplierService.getAllSuppliers().stream()
                .map(SupplierResponse::from)
                .toList();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public SupplierResponse createSupplier(@Validated @RequestBody SupplierRequest request) {
        SupplierEntity supplier = supplierService.createSupplier(request);
        return SupplierResponse.from(supplier);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public SupplierResponse updateSupplier(@PathVariable Long id, @Validated @RequestBody SupplierRequest request) {
        SupplierEntity supplier = supplierService.updateSupplier(id, request);
        return SupplierResponse.from(supplier);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteSupplier(@PathVariable Long id) {
        supplierService.deleteSupplier(id);
    }
}