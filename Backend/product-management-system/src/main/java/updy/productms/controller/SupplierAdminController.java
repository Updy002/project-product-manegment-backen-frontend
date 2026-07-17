package updy.productms.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import updy.productms.DTO.SupplierRequest;
import updy.productms.DTO.SupplierResponse;
import updy.productms.model.SupplierEntity;
import updy.productms.service.SupplierService;

import java.util.List; // Waxaan u beddelay List halkii Collection ka

@RestController
@RequestMapping("/api/supplier-admin")
@CrossOrigin(origins = "*")
public class SupplierAdminController {

    private final SupplierService supplierService;

    public SupplierAdminController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<SupplierResponse> getAllSuppliers() {
        // Halkan ayaan ku saxay mapping-ka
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