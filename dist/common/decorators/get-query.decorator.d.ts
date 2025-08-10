export interface GetQueryParams {
    page: number;
    limit: number;
    sort: string;
    order: number;
    populate: string;
    [key: string]: any;
}
export declare const GetQuery: (...dataOrPipes: unknown[]) => ParameterDecorator;
