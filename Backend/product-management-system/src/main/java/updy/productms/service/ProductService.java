package updy.productms.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import updy.productms.DTO.ProductRequest;
import updy.productms.DTO.ProductResponse;
import updy.productms.model.Product;
import updy.productms.model.SupplierInfo;
import updy.productms.repository.ProductRepository;

import java.util.Collection;
import java.util.List;
import java.util.Objects;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public Collection<ProductResponse> getAllProducts() {
        return ProductResponse.from(productRepository.findAll());
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found with id: " + id));
        return ProductResponse.from(product);
    }

    public ProductResponse createProduct(ProductRequest request) {
        // map SupplierRequest → SupplierInfo
        SupplierInfo supplier = new SupplierInfo();
        supplier.setName(request.getSupplier().getName());
        supplier.setContactEmail(request.getSupplier().getContactEmail());
        supplier.setPhone(request.getSupplier().getPhone());

        Product product = new Product();
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setCategory(request.getCategory().toUpperCase());
        product.setSupplier(supplier);
        product.setTags(request.getTags());

        // Save first to generate ID
        Product savedProduct = productRepository.save(product);
        
        // Generate SKU after ID is assigned
        savedProduct.setSku("PROD-" + String.format("%03d", savedProduct.getId()));
        
        // Save again to persist SKU
        savedProduct = productRepository.save(savedProduct);
        
        return ProductResponse.from(savedProduct);
    }

    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found with id: " + id);
        }
        productRepository.deleteById(id);
    }

    public ProductResponse updateProduct(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found with id: " + id));

        // Update supplier
        SupplierInfo supplier = product.getSupplier();
        if (supplier == null) {
            supplier = new SupplierInfo();
            product.setSupplier(supplier);
        }
        supplier.setName(request.getSupplier().getName());
        supplier.setContactEmail(request.getSupplier().getContactEmail());
        supplier.setPhone(request.getSupplier().getPhone());

        // Update product fields
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setQuantity(request.getQuantity());
        product.setCategory(request.getCategory().toUpperCase());
        product.setTags(request.getTags());

        // Save updated product
        Product updatedProduct = productRepository.save(product);
        return ProductResponse.from(updatedProduct);
    }

    public Collection<ProductResponse> searchProducts(String keyword, String category) {
        List<Product> products;
        if (keyword != null && !keyword.isEmpty() && category != null && !category.isEmpty()) {
            products = productRepository.searchProducts(keyword, category);
        } else if (keyword != null && !keyword.isEmpty()) {
            products = productRepository.findByNameContainingIgnoreCase(keyword);
            products.addAll(productRepository.findByDescriptionContainingIgnoreCase(keyword));
        } else if (category != null && !category.isEmpty()) {
            products = productRepository.findByCategoryIgnoreCase(category);
        } else {
            products = productRepository.findAll();
        }
        return ProductResponse.from(products);
    }

    public Collection<String> getAllCategories() {
        return productRepository.findAll().stream()
                .map(Product::getCategory)
                .filter(Objects::nonNull)
                .distinct()
                .sorted()
                .toList();
    }

    public Collection<SupplierInfo> getAllSuppliers() {
        return productRepository.findAll().stream()
                .map(Product::getSupplier)
                .filter(Objects::nonNull)
                .toList();
    }
}