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
export interface ThoughtPost {
    title: string;
    content: string;
    date: string;
    image: ExternalBlob;
}
export interface Memory {
    title: string;
    date: string;
    description: string;
    image: ExternalBlob;
}
export type Password = string;
export type HobbyId = string;
export interface Hobby {
    person: string;
    name: string;
    description: string;
    emoji: string;
}
export type MemoryId = string;
export type ThoughtPostId = string;
export interface backendInterface {
    createHobby(id: HobbyId, hobby: Hobby): Promise<void>;
    createMemory(id: MemoryId, memory: Memory): Promise<void>;
    createThoughtPost(id: ThoughtPostId, post: ThoughtPost): Promise<void>;
    deleteHobby(id: HobbyId): Promise<void>;
    deleteMemory(id: MemoryId): Promise<void>;
    deleteThoughtPost(id: ThoughtPostId): Promise<void>;
    getAllHobbies(): Promise<Array<Hobby>>;
    getAllMemories(): Promise<Array<Memory>>;
    getAllThoughtPosts(): Promise<Array<ThoughtPost>>;
    getHobbiesByPerson(person: string): Promise<Array<Hobby>>;
    getHobby(id: HobbyId): Promise<Hobby>;
    getMemory(id: MemoryId): Promise<Memory>;
    getThoughtPost(id: ThoughtPostId): Promise<ThoughtPost>;
    updateHobby(id: HobbyId, hobby: Hobby): Promise<void>;
    updateMemory(id: MemoryId, memory: Memory): Promise<void>;
    verifyPassword(input: Password): Promise<boolean>;
}
