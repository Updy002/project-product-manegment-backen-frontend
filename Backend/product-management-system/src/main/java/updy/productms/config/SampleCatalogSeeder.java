package updy.productms.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import updy.productms.model.Product;
import updy.productms.model.ProductStatus;
import updy.productms.model.SupplierInfo;
import updy.productms.repository.ProductRepository;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
public class SampleCatalogSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(SampleCatalogSeeder.class);

    private final ProductRepository productRepository;
    private final boolean sampleCatalogEnabled;

    public SampleCatalogSeeder(
            ProductRepository productRepository,
            @Value("${app.seed.sample-catalog:false}") boolean sampleCatalogEnabled) {
        this.productRepository = productRepository;
        this.sampleCatalogEnabled = sampleCatalogEnabled;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!sampleCatalogEnabled) {
            return;
        }

        Set<String> existingSkus = new HashSet<>();
        productRepository.findAll().stream()
                .map(Product::getSku)
                .filter(sku -> sku != null && !sku.isBlank())
                .forEach(existingSkus::add);

        List<Product> samples = List.of(
                sample("SAMPLE-ELEC-001", "Sample Wireless Mouse",
                        "Sample inventory item: ergonomic wireless mouse with USB receiver.",
                        24.99, 40, "ELECTRONICS", "Northstar Tech Supply",
                        "orders@northstar-tech.example", "+1-202-555-0101",
                        List.of("sample", "computer", "accessories")),
                sample("SAMPLE-BOOK-001", "Sample Desk Notebook",
                        "Sample inventory item: 160-page ruled notebook for everyday notes.",
                        6.50, 75, "BOOKS", "Paperleaf Office Goods",
                        "orders@paperleaf-office.example", "+1-202-555-0102",
                        List.of("sample", "stationery", "office")),
                sample("SAMPLE-CLOTH-001", "Sample Cotton Tote",
                        "Sample inventory item: reusable cotton tote bag.",
                        9.99, 30, "CLOTHING", "Harbor Textile Works",
                        "sales@harbor-textile.example", "+1-202-555-0103",
                        List.of("sample", "bag", "cotton")),
                sample("SAMPLE-FOOD-001", "Sample Coffee Pack",
                        "Sample inventory item: medium-roast whole-bean coffee, 12 oz.",
                        14.99, 24, "FOOD", "Greenfield Pantry",
                        "orders@greenfield-pantry.example", "+1-202-555-0104",
                        List.of("sample", "coffee", "pantry")),
                sample("SAMPLE-FURN-001", "Sample Desk Lamp",
                        "Sample inventory item: adjustable LED desk lamp.",
                        39.99, 12, "FURNITURE", "Cedarline Office Supply",
                        "sales@cedarline-office.example", "+1-202-555-0105",
                        List.of("sample", "lighting", "office"))
        );

        int added = 0;
        for (Product product : samples) {
            if (existingSkus.add(product.getSku())) {
                productRepository.save(product);
                added++;
            }
        }

        log.info("Sample catalog enabled: added {} sample products; {} sample SKUs are present.",
                added, existingSkus.stream().filter(sku -> sku.startsWith("SAMPLE-")).count());
    }

    private Product sample(String sku, String name, String description, double price, int quantity,
                           String category, String supplierName, String supplierEmail,
                           String supplierPhone, List<String> tags) {
        return new Product(null, name, description, price, quantity, ProductStatus.AVAILABLE,
                category, sku, new SupplierInfo(supplierName, supplierEmail, supplierPhone), tags);
    }
}
