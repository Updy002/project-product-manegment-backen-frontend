package updy.productms.DTO;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import updy.productms.Validation.ValidationGroups;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class SupplierRequest {

    @NotBlank(message = "Supplier name is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String name;

    @NotBlank(message = "Supplier email is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    @Email(message = "Invalid email format",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String contactEmail;

    @NotBlank(message = "Phone number is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
//    @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be exactly 10 digits",
//            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String phone;
}