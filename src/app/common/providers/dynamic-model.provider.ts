import { DynamicModelService } from "../services/dynamic_model";
export const SCHEMA = 'SCHEMA';

export const DynamicModelProvider = {
    provide: DynamicModelService,
    useFactory: (schema: string) => new DynamicModelService(schema),
    inject: [SCHEMA],
};