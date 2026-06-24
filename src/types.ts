export interface FormData {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  countryCode: string;
  phoneNo: string;
  country: string;
  city: string;
  pan: string;
  aadhaar: string;
}

export interface FormErrors {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  password?: string;
  phoneNo?: string;
  country?: string;
  city?: string;
  pan?: string;
  aadhaar?: string;
}
