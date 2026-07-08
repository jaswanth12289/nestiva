import { z } from 'zod';
export declare class Result<T, E = Error> {
    readonly isSuccess: boolean;
    readonly value?: T;
    readonly error?: E;
    private constructor();
    static ok<T, E = Error>(value: T): Result<T, E>;
    static fail<T, E = Error>(error: E): Result<T, E>;
}
export declare abstract class DomainError extends Error {
    abstract readonly errorCode: string;
    abstract readonly statusCode: number;
    constructor(message: string);
}
export declare class NotFoundError extends DomainError {
    readonly errorCode = "NOT_FOUND";
    readonly statusCode = 404;
}
export declare class ValidationError extends DomainError {
    readonly errorCode = "VALIDATION_ERROR";
    readonly statusCode = 422;
}
export declare class PropertyUnavailableError extends DomainError {
    readonly errorCode = "PROPERTY_UNAVAILABLE";
    readonly statusCode = 409;
}
export declare class JobClosedError extends DomainError {
    readonly errorCode = "JOB_CLOSED";
    readonly statusCode = 410;
}
export declare class PermissionDeniedError extends DomainError {
    readonly errorCode = "PERMISSION_DENIED";
    readonly statusCode = 403;
}
export declare class InvalidStateTransitionError extends DomainError {
    readonly errorCode = "INVALID_STATE_TRANSITION";
    readonly statusCode = 422;
}
export declare enum BookingStatusEnum {
    DRAFT = "DRAFT",
    RESERVED = "RESERVED",
    PAYMENT_PENDING = "PAYMENT_PENDING",
    CONFIRMED = "CONFIRMED",
    CHECKED_IN = "CHECKED_IN",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED",
    EXPIRED = "EXPIRED",
    FAILED = "FAILED"
}
export declare function isValidBookingStateTransition(current: BookingStatusEnum, next: BookingStatusEnum): boolean;
export declare enum UserRoleEnum {
    SUPER_ADMIN = "SUPER_ADMIN",
    ADMIN = "ADMIN",
    MODERATOR = "MODERATOR",
    COMPANY_HR = "COMPANY_HR",
    PROPERTY_OWNER = "PROPERTY_OWNER",
    FOOD_OWNER = "FOOD_OWNER",
    SERVICE_PROVIDER = "SERVICE_PROVIDER",
    USER = "USER"
}
export declare enum UserPersonaEnum {
    SOFTWARE_EMPLOYEE = "SOFTWARE_EMPLOYEE",
    FRESHER = "FRESHER",
    STUDENT = "STUDENT",
    WORKING_PROFESSIONAL = "WORKING_PROFESSIONAL",
    INTERN = "INTERN",
    REMOTE_WORKER = "REMOTE_WORKER",
    FAMILY = "FAMILY",
    WOMEN_PROFESSIONAL = "WOMEN_PROFESSIONAL",
    CORPORATE_HR = "CORPORATE_HR"
}
export declare enum PropertyTypeEnum {
    PG = "PG",
    HOSTEL = "HOSTEL",
    FLAT = "FLAT",
    APARTMENT = "APARTMENT",
    VILLA = "VILLA",
    SHARED = "SHARED",
    COLIVING = "COLIVING"
}
export declare enum GenderPreferenceEnum {
    BOYS = "BOYS",
    GIRLS = "GIRLS",
    ANY = "ANY"
}
export declare const PERMISSIONS: {
    readonly COMPANY_CREATE: "company:create";
    readonly COMPANY_UPDATE: "company:update";
    readonly COMPANY_DELETE: "company:delete";
    readonly JOB_CREATE: "job:create";
    readonly JOB_UPDATE: "job:update";
    readonly JOB_DELETE: "job:delete";
    readonly PROPERTY_CREATE: "property:create";
    readonly PROPERTY_UPDATE: "property:update";
    readonly PROPERTY_DELETE: "property:delete";
    readonly USERS_MANAGE: "users:manage";
    readonly SYSTEM_ANALYTICS: "system:analytics";
};
export type PermissionKey = typeof PERMISSIONS[keyof typeof PERMISSIONS];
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
export declare function createPaginatedResponse<T>(data: T[], total: number, page: number, limit: number, message?: string): PaginatedResponse<T>;
export declare const PaginationQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
    q: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodDefault<z.ZodEnum<["asc", "desc"]>>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    sortOrder: "asc" | "desc";
    q?: string | undefined;
    city?: string | undefined;
    sortBy?: string | undefined;
}, {
    page?: number | undefined;
    limit?: number | undefined;
    q?: string | undefined;
    city?: string | undefined;
    sortBy?: string | undefined;
    sortOrder?: "asc" | "desc" | undefined;
}>;
export type PaginationQueryDto = z.infer<typeof PaginationQuerySchema>;
export interface JourneyStepDefinition {
    id: string;
    order: number;
    title: string;
    subtitle: string;
    category: 'career' | 'location' | 'stay' | 'social' | 'essentials' | 'mobility' | 'budget';
    route: string;
    isRequired: boolean;
}
export declare const RELOCATION_JOURNEY_STEPS: JourneyStepDefinition[];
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
export interface ApiResponse<T = any> {
    success: boolean;
    data: T | null;
    message: string;
    meta?: PaginatedMeta;
    errors?: Array<{
        field?: string;
        message: string;
    }>;
}
export declare const UserOnboardingSchema: z.ZodObject<{
    role: z.ZodDefault<z.ZodNativeEnum<typeof UserRoleEnum>>;
    persona: z.ZodDefault<z.ZodNativeEnum<typeof UserPersonaEnum>>;
    targetCity: z.ZodString;
    monthlyBudget: z.ZodOptional<z.ZodNumber>;
    officeLocation: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    role: UserRoleEnum;
    persona: UserPersonaEnum;
    targetCity: string;
    monthlyBudget?: number | undefined;
    officeLocation?: string | undefined;
}, {
    targetCity: string;
    role?: UserRoleEnum | undefined;
    persona?: UserPersonaEnum | undefined;
    monthlyBudget?: number | undefined;
    officeLocation?: string | undefined;
}>;
export type UserOnboardingDto = z.infer<typeof UserOnboardingSchema>;
export declare const MOCK_CITIES: {
    id: string;
    name: string;
    state: string;
    count: string;
    bg: string;
    popularArea: string;
}[];
export declare const MOCK_COMPANIES: {
    id: string;
    name: string;
    city: string;
    locality: string;
    openJobs: number;
    logo: string;
}[];
export declare const MOCK_PROPERTIES: {
    id: string;
    title: string;
    type: PropertyTypeEnum;
    gender: GenderPreferenceEnum;
    city: string;
    locality: string;
    price: number;
    deposit: number;
    rating: number;
    reviewsCount: number;
    image: string;
    matchScore: number;
    distance: string;
    amenities: string[];
}[];
