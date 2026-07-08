"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MOCK_PROPERTIES = exports.MOCK_COMPANIES = exports.MOCK_CITIES = exports.UserOnboardingSchema = exports.RELOCATION_JOURNEY_STEPS = exports.PaginationQuerySchema = exports.PERMISSIONS = exports.GenderPreferenceEnum = exports.PropertyTypeEnum = exports.UserPersonaEnum = exports.UserRoleEnum = exports.BookingStatusEnum = exports.InvalidStateTransitionError = exports.PermissionDeniedError = exports.JobClosedError = exports.PropertyUnavailableError = exports.ValidationError = exports.NotFoundError = exports.DomainError = exports.Result = void 0;
exports.isValidBookingStateTransition = isValidBookingStateTransition;
exports.createPaginatedResponse = createPaginatedResponse;
const zod_1 = require("zod");
// ==========================================
// 1. Result Pattern & Domain Errors
// ==========================================
class Result {
    isSuccess;
    value;
    error;
    constructor(isSuccess, value, error) {
        this.isSuccess = isSuccess;
        this.value = value;
        this.error = error;
    }
    static ok(value) {
        return new Result(true, value, undefined);
    }
    static fail(error) {
        return new Result(false, undefined, error);
    }
}
exports.Result = Result;
class DomainError extends Error {
    constructor(message) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.DomainError = DomainError;
class NotFoundError extends DomainError {
    errorCode = 'NOT_FOUND';
    statusCode = 404;
}
exports.NotFoundError = NotFoundError;
class ValidationError extends DomainError {
    errorCode = 'VALIDATION_ERROR';
    statusCode = 422;
}
exports.ValidationError = ValidationError;
class PropertyUnavailableError extends DomainError {
    errorCode = 'PROPERTY_UNAVAILABLE';
    statusCode = 409;
}
exports.PropertyUnavailableError = PropertyUnavailableError;
class JobClosedError extends DomainError {
    errorCode = 'JOB_CLOSED';
    statusCode = 410;
}
exports.JobClosedError = JobClosedError;
class PermissionDeniedError extends DomainError {
    errorCode = 'PERMISSION_DENIED';
    statusCode = 403;
}
exports.PermissionDeniedError = PermissionDeniedError;
class InvalidStateTransitionError extends DomainError {
    errorCode = 'INVALID_STATE_TRANSITION';
    statusCode = 422;
}
exports.InvalidStateTransitionError = InvalidStateTransitionError;
// ==========================================
// 2. Booking State Machine Enums & Transitions
// ==========================================
var BookingStatusEnum;
(function (BookingStatusEnum) {
    BookingStatusEnum["DRAFT"] = "DRAFT";
    BookingStatusEnum["RESERVED"] = "RESERVED";
    BookingStatusEnum["PAYMENT_PENDING"] = "PAYMENT_PENDING";
    BookingStatusEnum["CONFIRMED"] = "CONFIRMED";
    BookingStatusEnum["CHECKED_IN"] = "CHECKED_IN";
    BookingStatusEnum["COMPLETED"] = "COMPLETED";
    BookingStatusEnum["CANCELLED"] = "CANCELLED";
    BookingStatusEnum["EXPIRED"] = "EXPIRED";
    BookingStatusEnum["FAILED"] = "FAILED";
})(BookingStatusEnum || (exports.BookingStatusEnum = BookingStatusEnum = {}));
const VALID_BOOKING_TRANSITIONS = {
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
function isValidBookingStateTransition(current, next) {
    if (current === next)
        return true;
    const allowed = VALID_BOOKING_TRANSITIONS[current] || [];
    return allowed.includes(next);
}
// ==========================================
// 3. User Roles & System Permissions
// ==========================================
var UserRoleEnum;
(function (UserRoleEnum) {
    UserRoleEnum["SUPER_ADMIN"] = "SUPER_ADMIN";
    UserRoleEnum["ADMIN"] = "ADMIN";
    UserRoleEnum["MODERATOR"] = "MODERATOR";
    UserRoleEnum["COMPANY_HR"] = "COMPANY_HR";
    UserRoleEnum["PROPERTY_OWNER"] = "PROPERTY_OWNER";
    UserRoleEnum["FOOD_OWNER"] = "FOOD_OWNER";
    UserRoleEnum["SERVICE_PROVIDER"] = "SERVICE_PROVIDER";
    UserRoleEnum["USER"] = "USER";
})(UserRoleEnum || (exports.UserRoleEnum = UserRoleEnum = {}));
var UserPersonaEnum;
(function (UserPersonaEnum) {
    UserPersonaEnum["SOFTWARE_EMPLOYEE"] = "SOFTWARE_EMPLOYEE";
    UserPersonaEnum["FRESHER"] = "FRESHER";
    UserPersonaEnum["STUDENT"] = "STUDENT";
    UserPersonaEnum["WORKING_PROFESSIONAL"] = "WORKING_PROFESSIONAL";
    UserPersonaEnum["INTERN"] = "INTERN";
    UserPersonaEnum["REMOTE_WORKER"] = "REMOTE_WORKER";
    UserPersonaEnum["FAMILY"] = "FAMILY";
    UserPersonaEnum["WOMEN_PROFESSIONAL"] = "WOMEN_PROFESSIONAL";
    UserPersonaEnum["CORPORATE_HR"] = "CORPORATE_HR";
})(UserPersonaEnum || (exports.UserPersonaEnum = UserPersonaEnum = {}));
var PropertyTypeEnum;
(function (PropertyTypeEnum) {
    PropertyTypeEnum["PG"] = "PG";
    PropertyTypeEnum["HOSTEL"] = "HOSTEL";
    PropertyTypeEnum["FLAT"] = "FLAT";
    PropertyTypeEnum["APARTMENT"] = "APARTMENT";
    PropertyTypeEnum["VILLA"] = "VILLA";
    PropertyTypeEnum["SHARED"] = "SHARED";
    PropertyTypeEnum["COLIVING"] = "COLIVING";
})(PropertyTypeEnum || (exports.PropertyTypeEnum = PropertyTypeEnum = {}));
var GenderPreferenceEnum;
(function (GenderPreferenceEnum) {
    GenderPreferenceEnum["BOYS"] = "BOYS";
    GenderPreferenceEnum["GIRLS"] = "GIRLS";
    GenderPreferenceEnum["ANY"] = "ANY";
})(GenderPreferenceEnum || (exports.GenderPreferenceEnum = GenderPreferenceEnum = {}));
exports.PERMISSIONS = {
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
};
function createPaginatedResponse(data, total, page, limit, message = 'Data retrieved successfully') {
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
exports.PaginationQuerySchema = zod_1.z.object({
    page: zod_1.z.coerce.number().int().positive().default(1),
    limit: zod_1.z.coerce.number().int().min(1).max(100).default(20),
    q: zod_1.z.string().optional(),
    city: zod_1.z.string().optional(),
    sortBy: zod_1.z.string().optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).default('desc'),
});
exports.RELOCATION_JOURNEY_STEPS = [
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
// 8. User Onboarding Schema
// ==========================================
exports.UserOnboardingSchema = zod_1.z.object({
    role: zod_1.z.nativeEnum(UserRoleEnum).default(UserRoleEnum.USER),
    persona: zod_1.z.nativeEnum(UserPersonaEnum).default(UserPersonaEnum.SOFTWARE_EMPLOYEE),
    targetCity: zod_1.z.string().min(2, 'City name is required'),
    monthlyBudget: zod_1.z.number().positive('Budget must be positive').optional(),
    officeLocation: zod_1.z.string().optional(),
});
// ==========================================
// 9. Mock Data Constants for Experience Shell
// ==========================================
exports.MOCK_CITIES = [
    { id: 'c1', name: 'Hyderabad', state: 'Telangana', count: '1,240+ stays', bg: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80', popularArea: 'HITEC City' },
    { id: 'c2', name: 'Bengaluru', state: 'Karnataka', count: '2,890+ stays', bg: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80', popularArea: 'Koramangala' },
    { id: 'c3', name: 'Pune', state: 'Maharashtra', count: '980+ stays', bg: 'https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=800&q=80', popularArea: 'Viman Nagar' },
    { id: 'c4', name: 'Gurugram', state: 'Haryana', count: '1,150+ stays', bg: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80', popularArea: 'Cyber City' },
];
exports.MOCK_COMPANIES = [
    { id: 'comp1', name: 'Microsoft', city: 'Hyderabad', locality: 'HITEC City', openJobs: 42, logo: '🏢' },
    { id: 'comp2', name: 'Google', city: 'Bengaluru', locality: 'Outer Ring Road', openJobs: 68, logo: '🌐' },
    { id: 'comp3', name: 'Amazon', city: 'Hyderabad', locality: 'Nanakramguda', openJobs: 55, logo: '📦' },
    { id: 'comp4', name: 'Uber', city: 'Bengaluru', locality: 'Bellandur', openJobs: 19, logo: '🚗' },
];
exports.MOCK_PROPERTIES = [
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
