import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface UserProfile {
    name: string;
}
export interface Photo {
    id: bigint;
    title: string;
    blob: ExternalBlob;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface HeroContent {
    churchName: string;
    subtitle: string;
    welcomeText: string;
    primaryButton: string;
    secondaryButton: string;
}
export interface ServiceTimeItem {
    id: bigint;
    day: string;
    time: string;
    serviceName: string;
    icon: string;
}
export interface EventItem {
    id: bigint;
    month: string;
    day: string;
    title: string;
    timeDesc: string;
}
export interface SermonItem {
    id: bigint;
    title: string;
    pastor: string;
    series: string;
    date: string;
}
export interface ChurchInfo {
    addressLine1: string;
    addressLine2: string;
    phone: string;
    email: string;
    aboutText: string;
}
export interface backendInterface {
    addPhoto(title: string, blob: ExternalBlob): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignRole(user: Principal, role: UserRole): Promise<void>;
    deletePhoto(photoId: bigint): Promise<void>;
    getAllPhotos(): Promise<Array<Photo>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyRole(): Promise<UserRole>;
    getPhoto(photoId: bigint): Promise<Photo | null>;
    getPhotosCount(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initialize(adminToken: string, userProvidedToken: string): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchPhotosByTitle(search: string): Promise<Array<Photo>>;
    getHeroContent(): Promise<HeroContent>;
    updateHeroContent(content: HeroContent): Promise<void>;
    getAllServiceTimes(): Promise<Array<ServiceTimeItem>>;
    addServiceTime(day: string, time: string, serviceName: string, icon: string): Promise<bigint>;
    updateServiceTime(item: ServiceTimeItem): Promise<void>;
    deleteServiceTime(id: bigint): Promise<void>;
    getAllEvents(): Promise<Array<EventItem>>;
    addEvent(month: string, day: string, title: string, timeDesc: string): Promise<bigint>;
    updateEvent(item: EventItem): Promise<void>;
    deleteEvent(id: bigint): Promise<void>;
    getAllSermons(): Promise<Array<SermonItem>>;
    addSermon(title: string, pastor: string, series: string, date: string): Promise<bigint>;
    updateSermon(item: SermonItem): Promise<void>;
    deleteSermon(id: bigint): Promise<void>;
    getChurchInfo(): Promise<ChurchInfo>;
    updateChurchInfo(info: ChurchInfo): Promise<void>;
}
