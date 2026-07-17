package updy.productms.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import updy.productms.DTO.SupplierRequest;
import updy.productms.model.SupplierEntity;
import updy.productms.repository.SupplierRepository;

import java.util.Collection;

@Service
public class SupplierService {

    private final SupplierRepository supplierRepository;

    public SupplierService(SupplierRepository supplierRepository) {
        this.supplierRepository = supplierRepository;
    }

    public Collection<SupplierEntity> getAllSuppliers() {
        return supplierRepository.findAll();
    }

    public SupplierEntity getSupplierById(Long id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Supplier not found"));
    }

    public SupplierEntity createSupplier(SupplierRequest request) {
        if (supplierRepository.findByNameIgnoreCase(request.getName()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Supplier already exists");
        }
        SupplierEntity supplier = new SupplierEntity();
        supplier.setName(request.getName());
        supplier.setContactEmail(request.getContactEmail());
        supplier.setPhone(request.getPhone());
        return supplierRepository.save(supplier);
    }

    public SupplierEntity updateSupplier(Long id, SupplierRequest request) {
        SupplierEntity supplier = supplierRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Supplier not found"));
        supplier.setName(request.getName());
        supplier.setContactEmail(request.getContactEmail());
        supplier.setPhone(request.getPhone());
        return supplierRepository.save(supplier);
    }

    public void deleteSupplier(Long id) {
        if (!supplierRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Supplier not found");
        }
        supplierRepository.deleteById(id);
    }
}
