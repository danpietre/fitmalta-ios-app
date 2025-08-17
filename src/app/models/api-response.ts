export class ApiResponse {
    success: boolean = false;
    data: any;
    message!: string;
  }
  
  export class ApiResponseWithArray {
    success: boolean = false;
    data: Array<any> = [];
    message!: string;
  }
  