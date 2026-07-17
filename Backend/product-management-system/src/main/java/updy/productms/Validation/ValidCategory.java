package updy.productms.Validation;
//package shuuriye.productms.validation;

//import jakarta.validation.Constraint;
//import jakarta.validation.Payload;
//import com.nimbusds.jose.Payload;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.*;

@Constraint(validatedBy = {ValidCategoryValidator.class})
@Target({ElementType.FIELD})
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidCategory {
    String message() default "Category must be one of: ELECTRONICS, CLOTHING, FOOD, BOOKS, FURNITURE";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}