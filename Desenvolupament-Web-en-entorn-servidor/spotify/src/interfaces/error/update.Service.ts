export interface updateService<T> {
    success: boolean;
    code: number;
    index: number;
    data: T;
}