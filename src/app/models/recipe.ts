export class Recipe {
    id!: number;
    nutrients__calories!: string;
    photo_url!: string;
    name!: string;
    preparation_time!: string;
    cooking_time!: string;
    ingredients!: {
        specified_qty: number;
        specified_measurement_object: {
            measurement_name: string;
        };
        html_name: string;
        instruction: string;
    }[];
    instruction_steps!: string;
}