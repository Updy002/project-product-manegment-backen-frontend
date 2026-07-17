package updy.productms.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import updy.productms.model.Sale;

import java.util.List;

@Repository
public interface SaleRepository extends JpaRepository<Sale, Long> {

    List<Sale> findByUserId(Long userId);

    List<Sale> findByProductId(Long productId);


    // Dashboard - wadarta lacagta sales-ka
    @Query("SELECT SUM(s.totalPrice) FROM Sale s")
    Double getTotalRevenue();

}