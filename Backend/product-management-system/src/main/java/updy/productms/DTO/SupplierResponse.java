package updy.productms.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import updy.productms.model.SupplierEntity;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SupplierResponse {
    private Long id;
    private String name;
    private String contactEmail;
    private String phone;

    public static SupplierResponse from(SupplierEntity entity) {
        SupplierResponse response = new SupplierResponse();
        response.setId(entity.getId());
        response.setName(entity.getName());
        response.setContactEmail(entity.getContactEmail());
        response.setPhone(entity.getPhone());
        return response;
    }
}