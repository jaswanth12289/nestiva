import { z } from 'zod';

// ==========================================
// 1. Result Pattern & Domain Errors
// ==========================================
export class Result<T, E = Error> {
  public readonly isSuccess: boolean;
  public readonly value?: T;
  public readonly error?: E;

  private constructor(isSuccess: boolean, value?: T, error?: E) {
    this.isSuccess = isSuccess;
    this.value = value;
    this.error = error;
  }

  public static ok<T, E = Error>(value: T): Result<T, E> {
    return new Result<T, E>(true, value, undefined);
  }

  public static fail<T, E = Error>(error: E): Result<T, E> {
    return new Result<T, E>(false, undefined, error);
  }
}

export abstract class DomainError extends Error {
  public abstract readonly errorCode: string;
  public abstract readonly statusCode: number;

  constructor(message: string) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends DomainError {
  public readonly errorCode = 'NOT_FOUND';
  public readonly statusCode = 404;
}

export class ValidationError extends DomainError {
  public readonly errorCode = 'VALIDATION_ERROR';
  public readonly statusCode = 422;
}

export class PropertyUnavailableError extends DomainError {
  public readonly errorCode = 'PROPERTY_UNAVAILABLE';
  public readonly statusCode = 409;
}

export class JobClosedError extends DomainError {
  public readonly errorCode = 'JOB_CLOSED';
  public readonly statusCode = 410;
}

export class PermissionDeniedError extends DomainError {
  public readonly errorCode = 'PERMISSION_DENIED';
  public readonly statusCode = 403;
}

export class InvalidStateTransitionError extends DomainError {
  public readonly errorCode = 'INVALID_STATE_TRANSITION';
  public readonly statusCode = 422;
}

// ==========================================
// 2. Booking State Machine Enums & Transitions
// ==========================================
export enum BookingStatusEnum {
  DRAFT = 'DRAFT',
  RESERVED = 'RESERVED',
  PAYMENT_PENDING = 'PAYMENT_PENDING',
  CONFIRMED = 'CONFIRMED',
  CHECKED_IN = 'CHECKED_IN',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED',
}

const VALID_BOOKING_TRANSITIONS: Record<BookingStatusEnum, BookingStatusEnum[]> = {
  [BookingStatusEnum.DRAFT]: [BookingStatusEnum.RESERVED, BookingStatusEnum.CANCELLED],
  [BookingStatusEnum.RESERVED]: [BookingStatusEnum.PAYMENT_PENDING, BookingStatusEnum.EXPIRED, BookingStatusEnum.CANCELLED],
  [BookingStatusEnum.PAYMENT_PENDING]: [BookingStatusEnum.CONFIRMED, BookingStatusEnum.FAILED, BookingStatusEnum.CANCELLED],
  [BookingStatusEnum.CONFIRMED]: [BookingStatusEnum.CHECKED_IN, BookingStatusEnum.CANCELLED],
  [BookingStatusEnum.CHECKED_IN]: [BookingStatusEnum.COMPLETED],
  [BookingStatusEnum.COMPLETED]: [],
  [BookingStatusEnum.CANCELLED]: [],
  [BookingStatusEnum.EXPIRED]: [],
  [BookingStatusEnum.FAILED]: [BookingStatusEnum.PAYMENT_PENDING, BookingStatusEnum.CANCELLED],
};

export function isValidBookingStateTransition(current: BookingStatusEnum, next: BookingStatusEnum): boolean {
  if (current === next) return true;
  const allowed = VALID_BOOKING_TRANSITIONS[current] || [];
  return allowed.includes(next);
}

// ==========================================
// 3. User Roles & System Permissions
// ==========================================
export enum UserRoleEnum {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
  COMPANY_HR = 'COMPANY_HR',
  PROPERTY_OWNER = 'PROPERTY_OWNER',
  FOOD_OWNER = 'FOOD_OWNER',
  SERVICE_PROVIDER = 'SERVICE_PROVIDER',
  USER = 'USER',
}

export enum UserPersonaEnum {
  SOFTWARE_EMPLOYEE = 'SOFTWARE_EMPLOYEE',
  FRESHER = 'FRESHER',
  STUDENT = 'STUDENT',
  WORKING_PROFESSIONAL = 'WORKING_PROFESSIONAL',
  INTERN = 'INTERN',
  REMOTE_WORKER = 'REMOTE_WORKER',
  FAMILY = 'FAMILY',
  WOMEN_PROFESSIONAL = 'WOMEN_PROFESSIONAL',
  CORPORATE_HR = 'CORPORATE_HR',
}

export enum PropertyTypeEnum {
  PG = 'PG',
  HOSTEL = 'HOSTEL',
  FLAT = 'FLAT',
  APARTMENT = 'APARTMENT',
  VILLA = 'VILLA',
  SHARED = 'SHARED',
  COLIVING = 'COLIVING',
}

export enum GenderPreferenceEnum {
  BOYS = 'BOYS',
  GIRLS = 'GIRLS',
  ANY = 'ANY',
}

export const PERMISSIONS = {
  COMPANY_CREATE: 'company:create',
  COMPANY_UPDATE: 'company:update',
  COMPANY_DELETE: 'company:delete',
  JOB_CREATE: 'job:create',
  JOB_UPDATE: 'job:update',
  JOB_DELETE: 'job:delete',
  PROPERTY_CREATE: 'property:create',
  PROPERTY_UPDATE: 'property:update',
  PROPERTY_DELETE: 'property:delete',
  USERS_MANAGE: 'users:manage',
  SYSTEM_ANALYTICS: 'system:analytics',
} as const;

export type PermissionKey = typeof PERMISSIONS[keyof typeof PERMISSIONS];

// ==========================================
// 4. Pagination & Query Standards
// ==========================================
export interface PaginatedMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  message: string;
  meta: PaginatedMeta;
}

export function createPaginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
  message: string = 'Data retrieved successfully',
): PaginatedResponse<T> {
  const totalPages = Math.ceil(total / limit) || 1;
  return {
    success: true,
    data,
    message,
    meta: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  };
}

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().optional(),
  city: z.string().optional(),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type PaginationQueryDto = z.infer<typeof PaginationQuerySchema>;

// ==========================================
// 5. Relocation Journey Types & Steps
// ==========================================
export interface JourneyStepDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  category: 'career' | 'location' | 'stay' | 'social' | 'essentials' | 'mobility' | 'budget';
  route: string;
  isRequired: boolean;
}

export const RELOCATION_JOURNEY_STEPS: JourneyStepDefinition[] = [
  { id: 'job_select', order: 1, title: 'Select Target Job/Company', subtitle: 'Choose your workplace or job offer', category: 'career', route: '/jobs', isRequired: true },
  { id: 'city_select', order: 2, title: 'Choose Target City', subtitle: 'Select destination city & locality', category: 'location', route: '/cities', isRequired: true },
  { id: 'find_stay', order: 3, title: 'Find Accommodation', subtitle: 'Explore PGs, Hostels & Co-living spaces', category: 'stay', route: '/properties', isRequired: true },
  { id: 'find_roommate', order: 4, title: 'Find Compatible Roommates', subtitle: 'Match with like-minded people', category: 'social', route: '/roommates', isRequired: false },
  { id: 'food_essentials', order: 5, title: 'Setup Mess & Essentials', subtitle: 'Locate daily tiffin & mess services', category: 'essentials', route: '/food', isRequired: false },
  { id: 'transport_plan', order: 6, title: 'Plan Daily Commute', subtitle: 'Calculate travel routes & metro connections', category: 'mobility', route: '/transport', isRequired: false },
  { id: 'budget_plan', order: 7, title: 'Budget Allocation', subtitle: 'Structure your monthly relocation budget', category: 'budget', route: '/budget', isRequired: true },
  { id: 'booking_confirm', order: 8, title: 'Confirm & Move In', subtitle: 'Finalize booking and lock your move', category: 'stay', route: '/bookings', isRequired: true },
];

// ==========================================
// 6. Domain Events Types
// ==========================================
export interface BookingCompletedEvent {
  bookingId: string;
  userId: string;
  propertyId: string;
  amount: number;
  timestamp: Date;
}

export interface JourneyStepUpdatedEvent {
  journeyId: string;
  userId: string;
  stepId: string;
  isCompleted: boolean;
  timestamp: Date;
}

// ==========================================
// 7. API Response Wrapper
// ==========================================
export interface ApiResponse<T = any> {
  success: boolean;
  data: T | null;
  message: string;
  meta?: PaginatedMeta;
  errors?: Array<{ field?: string; message: string }>;
}

// ==========================================
// 8. User Onboarding Schema
// ==========================================
export const UserOnboardingSchema = z.object({
  role: z.nativeEnum(UserRoleEnum).default(UserRoleEnum.USER),
  persona: z.nativeEnum(UserPersonaEnum).default(UserPersonaEnum.SOFTWARE_EMPLOYEE),
  targetCity: z.string().min(2, 'City name is required'),
  monthlyBudget: z.number().positive('Budget must be positive').optional(),
  officeLocation: z.string().optional(),
});

export type UserOnboardingDto = z.infer<typeof UserOnboardingSchema>;

// ==========================================
// 9. Mock Data Constants for Experience Shell
// ==========================================
export const MOCK_CITIES = [
  { id: 'c1', name: 'Hyderabad', state: 'Telangana', count: '1,240+ stays', bg: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80', popularArea: 'HITEC City' },
  { id: 'c2', name: 'Bengaluru', state: 'Karnataka', count: '2,890+ stays', bg: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80', popularArea: 'Koramangala' },
  { id: 'c3', name: 'Pune', state: 'Maharashtra', count: '980+ stays', bg: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=800&q=80', popularArea: 'Viman Nagar' },
  { id: 'c4', name: 'Gurugram', state: 'Haryana', count: '1,150+ stays', bg: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80', popularArea: 'Cyber City' },
];

export const MOCK_COMPANIES = [
  { id: 'comp1', name: 'Microsoft', city: 'Hyderabad', locality: 'HITEC City', openJobs: 42, logo: '🏢' },
  { id: 'comp2', name: 'Google', city: 'Bengaluru', locality: 'Outer Ring Road', openJobs: 68, logo: '🌐' },
  { id: 'comp3', name: 'Amazon', city: 'Hyderabad', locality: 'Nanakramguda', openJobs: 55, logo: '📦' },
  { id: 'comp4', name: 'Uber', city: 'Bengaluru', locality: 'Bellandur', openJobs: 19, logo: '🚗' },
];

export const MOCK_PROPERTIES = [
  {
    id: 'prop1',
    title: 'The Neo Sanctuary Co-Living',
    type: PropertyTypeEnum.COLIVING,
    gender: GenderPreferenceEnum.ANY,
    city: 'Hyderabad',
    locality: 'Gachibowli',
    price: 14500,
    deposit: 29000,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    matchScore: 96,
    distance: '1.2 km to Microsoft',
    amenities: ['High-speed WiFi', 'AC', 'Daily Housekeeping', 'Gym Access'],
  },
  {
    id: 'prop2',
    title: 'Aura Luxury PG for Professionals',
    type: PropertyTypeEnum.PG,
    gender: GenderPreferenceEnum.BOYS,
    city: 'Hyderabad',
    locality: 'HITEC City',
    price: 9800,
    deposit: 19600,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    matchScore: 92,
    distance: '800m to Mindspace',
    amenities: ['3x Meals Included', 'AC', 'Power Backup', 'Washing Machine'],
  },
  {
    id: 'prop3',
    title: 'Minimalist Studio Apartment',
    type: PropertyTypeEnum.FLAT,
    gender: GenderPreferenceEnum.ANY,
    city: 'Bengaluru',
    locality: 'Koramangala',
    price: 24000,
    deposit: 48000,
    rating: 4.95,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
    matchScore: 89,
    distance: '500m to Sony Signal',
    amenities: ['Furnished', 'Private Balcony', 'EV Charger', 'Pet Friendly'],
  },
];
