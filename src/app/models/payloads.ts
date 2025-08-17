export class AuthLoginEmailPasswordPayload {
    email!: string;
    password!: string;
  }
  
  export class AuthRegisterAccountPayload {
    name!: string;
    email!: string;
    password!: string;
  }
  
  export class IngredientsCreateIngredientPayload {
    name!: string;
    image_url!: string;
    barcode!: string;
    manufacturer!: string;
    measurements_data!: MeasurementData[];
    minimum_measurement!: MeasurementData;
    serving_description!: string;
    packaging_description!: string;
    packaging_quantity!: number;
    food_labels!: number[];
    serving_quantity!: number;
  }
  
  
  export class MeasurementData {
    measurement_name!: string;
    multiplier_of_minimum!: number;
  }
  
  export class PhotoUploadPayload {
    b64img!: string;
  }
  
  export class UserUpdatePayload {
    profile!: UserProfile;
  }
  
  export class UserProfile {
    name?: String;
    date_of_birth?: Date;
    goal_weight?: Number;
    preferred_units?: String;
    height?: Number;
    initial_weight?: Number;
    activity_level?: Number;
    agreed_to_terms_and_conditions?: Boolean;
    body_fat_distribution?: Number;
    body_type?: String;
    diet_goal?: String;
    exercise_level?: Number;
    gender?: String;
    is_lactating?: Boolean;
    is_pregnant?: Boolean;
    subscribed_to_newsletter?: Boolean;
    onesignal_id?: String;
    membership_product?: String;
    revenuecat_id?: String;
    membership_ends?: Date;
  }
  
  export class WaterIntakePayload {
    number_of_milliliters!: Number;
    date!: Date;
  }
  