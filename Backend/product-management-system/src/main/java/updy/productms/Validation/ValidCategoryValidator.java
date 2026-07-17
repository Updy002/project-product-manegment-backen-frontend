package updy.productms.Validation;



import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

import java.util.Set;

public class ValidCategoryValidator
        implements ConstraintValidator<ValidCategory, String> {

    private static final Set<String> ALLOWED = Set.of(
            "ELECTRONICS", "CLOTHING", "FOOD", "BOOKS", "FURNITURE"
    );

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isEmpty()) {
            return true; // @NotBlank already handles this
        }
        return ALLOWED.contains(value.toUpperCase());
    }
}