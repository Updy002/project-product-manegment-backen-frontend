package updy.productms.model;

import jakarta.persistence.Embeddable;
import lombok.*;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@Embeddable
public class Supplier {
    private String name;
    private String contactEmail;
    private String phone;
}