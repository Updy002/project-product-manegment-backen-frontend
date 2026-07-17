package updy.productms.DTO;


import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.*;

import updy.productms.Validation.ValidCategory;
import updy.productms.Validation.ValidationGroups;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class ProductRequest {

    // null on create, required on update — same pattern as your student id
    @Null(groups = ValidationGroups.Create.class, message =  "id must not be provided on create")
    @NotNull(groups = ValidationGroups.Update.class, message = "id is required when updating")
    private Long id;

    @NotBlank(message = "Product name is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String name;

    @NotBlank(message = "Description is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String description;

    @NotNull(message = "Price is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    @Positive(message = "Price must be greater than zero",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private Double price;

    @NotNull(message = "Quantity is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    @Min(value = 0, message = "Quantity cannot be negative",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private Integer quantity;

    // custom validator — mirrors your @StudentEmail
    @NotBlank(message = "Category is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    @ValidCategory(groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private String category;

    // nested object — mirrors your AddressRequest with @Valid
    @NotNull(message = "Supplier is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    @Valid
    private SupplierRequest supplier = new SupplierRequest();

    // list validation — mirrors your List<@NotBlank String> courses
    @NotEmpty(message = "At least one tag is required",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class})
    private List<@NotBlank(message = "Invalid tag name",
            groups = {ValidationGroups.Create.class, ValidationGroups.Update.class}) String> tags;
}
